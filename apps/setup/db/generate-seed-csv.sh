#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
OUT_FILE="$SCRIPT_DIR/data/time_series_seed_1m.csv"

mkdir -p "$(dirname "$OUT_FILE")"

if [ -s "$OUT_FILE" ]; then
  echo "[seed:file] Seed CSV already exists at $OUT_FILE. Skipping generation."
  exit 0
fi

echo "[seed:file] Generating 1M-row CSV at $OUT_FILE ..."
docker exec -i pg-typed-demo-postgres psql -v ON_ERROR_STOP=1 -U demo -d demo -c "COPY (
  SELECT
    d.device_id,
    timestamptz '2026-01-01 00:00:00+00' + (s.reading_offset * interval '1 minute') AS time,
    round((20 + random() * 80)::numeric, 3) AS cpu_usage,
    round((30 + random() * 50)::numeric, 3) AS temperature,
    CASE
      WHEN random() < 0.03 THEN 'critical'
      WHEN random() < 0.16 THEN 'warning'
      ELSE 'healthy'
    END AS status
  FROM generate_series(1, 1000) AS d(device_id)
  CROSS JOIN generate_series(0, 999) AS s(reading_offset)
) TO STDOUT WITH (FORMAT csv)" > "$OUT_FILE"

echo "[seed:file] Done. Created $OUT_FILE"
