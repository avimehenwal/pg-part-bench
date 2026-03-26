#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
CSV_FILE="$SCRIPT_DIR/data/time_series_seed_1m.csv"

if [ ! -s "$CSV_FILE" ]; then
  echo "[seed] Missing CSV file: $CSV_FILE"
  echo "[seed] Run: pnpm --filter setup db:seed:file"
  exit 1
fi

echo "[seed] Truncating tables..."
docker exec -i pg-typed-demo-postgres psql -v ON_ERROR_STOP=1 -U demo -d demo -c "
TRUNCATE public.time_series_data;
TRUNCATE public.time_series_data_partman;
TRUNCATE public.time_series_seed_stage;
"

echo "[seed] Loading unpartitioned table from CSV via COPY FROM STDIN..."
cat "$CSV_FILE" | docker exec -i pg-typed-demo-postgres psql -v ON_ERROR_STOP=1 -U demo -d demo -c "COPY public.time_series_data (device_id, time, cpu_usage, temperature, status) FROM STDIN WITH (FORMAT csv)"

echo "[seed] Loading partitioned table from CSV via COPY FROM STDIN..."
cat "$CSV_FILE" | docker exec -i pg-typed-demo-postgres psql -v ON_ERROR_STOP=1 -U demo -d demo -c "COPY public.time_series_data_partman (device_id, time, cpu_usage, temperature, status) FROM STDIN WITH (FORMAT csv)"

echo "[seed] Done. Both tables seeded with 1M rows from CSV."
