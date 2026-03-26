\set ON_ERROR_STOP on

\echo '[seed] Truncating tables...'
TRUNCATE public.time_series_data;
TRUNCATE public.time_series_data_partman;
TRUNCATE public.time_series_seed_stage;

-- Target volume: 200,000,000 rows (20,000 devices x 10,000 minute-level readings).
-- The unlogged staging table reduces WAL overhead while generating this volume.
\echo '[seed] Generating 200M rows into staging table...'
INSERT INTO public.time_series_seed_stage (device_id, time, cpu_usage, temperature, status)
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
FROM generate_series(1, 20000) AS d(device_id)
CROSS JOIN generate_series(0, 9999) AS s(reading_offset);

\echo '[seed] Populating unpartitioned table...'
INSERT INTO public.time_series_data (device_id, time, cpu_usage, temperature, status)
SELECT stage.device_id, stage.time, stage.cpu_usage, stage.temperature, stage.status
FROM public.time_series_seed_stage AS stage;

\echo '[seed] Populating partitioned table...'
INSERT INTO public.time_series_data_partman (device_id, time, cpu_usage, temperature, status)
SELECT stage.device_id, stage.time, stage.cpu_usage, stage.temperature, stage.status
FROM public.time_series_seed_stage AS stage;

\echo '[seed] Cleaning up staging table...'
TRUNCATE public.time_series_seed_stage;

\echo '[seed] Done. Both tables seeded with 200M rows.'
