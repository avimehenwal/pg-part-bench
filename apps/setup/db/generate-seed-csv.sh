#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
OUT_FILE="$SCRIPT_DIR/data/time_series_seed_1m.csv"

mkdir -p "$(dirname "$OUT_FILE")"

if [ -s "$OUT_FILE" ]; then
  echo "[seed:file] Seed CSV already exists at $OUT_FILE. Skipping generation."
  exit 0
fi

# Generates 1M rows (1000 devices × 1000 readings) spread across 90 days
# (2026-01-01 → 2026-04-01).  Each device has one reading every ~130 minutes
# so readings are evenly distributed across ~90 daily pg_partman partitions.
# This makes partition pruning measurable: a 1-day window scans ~11 k rows
# instead of the full 1 M, giving partitioned tables a real speed advantage
# on narrow queries while showing planning overhead on wide full-range scans.
echo "[seed:file] Generating 1M-row CSV (90-day spread) at $OUT_FILE ..."
docker exec -i pg-typed-demo-postgres psql -v ON_ERROR_STOP=1 -U demo -d demo -c "COPY (
  SELECT
    d.device_id,
    -- 1000 readings per device, one every 130 minutes → spans ~89.6 days
    timestamptz '2026-01-01 00:00:00+00' + (s.reading_offset * interval '130 minutes') AS time,
    -- CPU usage drifts with time to simulate realistic load patterns
    round((20 + 40 * sin(s.reading_offset::float / 200) + random() * 20)::numeric, 3) AS cpu_usage,
    round((35 + 10 * cos(s.reading_offset::float / 300) + random() * 15)::numeric, 3) AS temperature,
    CASE
      WHEN random() < 0.03 THEN 'critical'
      WHEN random() < 0.16 THEN 'warning'
      ELSE 'healthy'
    END AS status
  FROM generate_series(1, 1000) AS d(device_id)
  CROSS JOIN generate_series(0, 999) AS s(reading_offset)
  ORDER BY 2, 1
) TO STDOUT WITH (FORMAT csv)" > "$OUT_FILE"

echo "[seed:file] Done. Created $OUT_FILE"
