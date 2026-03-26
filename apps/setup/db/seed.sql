\set ON_ERROR_STOP on
\set seed_csv '/workspace/db/data/time_series_seed_1m.csv'

\echo '[seed] Truncating tables...'
TRUNCATE public.time_series_data;
TRUNCATE public.time_series_data_partman;
TRUNCATE public.time_series_seed_stage;

-- Target volume: 1,000,000 rows (1,000 devices x 1,000 minute-level readings).
-- Load-only path: generate CSV first via `pnpm db:seed:file`, then seed tables.
SELECT (pg_stat_file(:'seed_csv', true) IS NOT NULL) AS seed_csv_exists \gset

\if :seed_csv_exists
\echo '[seed] Reusing existing CSV file at :seed_csv'
\else
\echo '[seed] Missing CSV at :seed_csv'
\echo '[seed] Run: pnpm db:seed:file'
\quit 3
\endif

\echo '[seed] Loading unpartitioned table from CSV via COPY...'
COPY public.time_series_data (device_id, time, cpu_usage, temperature, status)
FROM '/workspace/db/data/time_series_seed_1m.csv' WITH (FORMAT csv);

\echo '[seed] Loading partitioned table from CSV via COPY...'
COPY public.time_series_data_partman (device_id, time, cpu_usage, temperature, status)
FROM '/workspace/db/data/time_series_seed_1m.csv' WITH (FORMAT csv);

\echo '[seed] Done. Both tables seeded with 1M rows from CSV.'
