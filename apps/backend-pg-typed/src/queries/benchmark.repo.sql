/* @name getHourlyAveragesUnpartitioned */
WITH filtered AS (
  SELECT
    tsd.time,
    tsd.cpu_usage,
    tsd.temperature
  FROM public.time_series_data AS tsd
  WHERE tsd.device_id = :deviceId
    AND tsd.time >= :fromTs
    AND tsd.time < :toTs
)
SELECT
  date_trunc('hour', f.time) AS hour_bucket,
  avg(f.cpu_usage)::float8 AS avg_cpu_usage,
  avg(f.temperature)::float8 AS avg_temperature,
  count(*)::int4 AS samples
FROM filtered AS f
GROUP BY 1
ORDER BY 1;

/* @name getHourlyAveragesPartitioned */
WITH filtered AS (
  SELECT
    tsd.time,
    tsd.cpu_usage,
    tsd.temperature
  FROM public.time_series_data_partman AS tsd
  WHERE tsd.device_id = :deviceId
    AND tsd.time >= :fromTs
    AND tsd.time < :toTs
)
SELECT
  date_trunc('hour', f.time) AS hour_bucket,
  avg(f.cpu_usage)::float8 AS avg_cpu_usage,
  avg(f.temperature)::float8 AS avg_temperature,
  count(*)::int4 AS samples
FROM filtered AS f
GROUP BY 1
ORDER BY 1;

/* @name explainHourlyAveragesUnpartitioned */
EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)
WITH filtered AS (
  SELECT
    tsd.time,
    tsd.cpu_usage,
    tsd.temperature
  FROM public.time_series_data AS tsd
  WHERE tsd.device_id = :deviceId
    AND tsd.time >= :fromTs
    AND tsd.time < :toTs
)
SELECT
  date_trunc('hour', f.time) AS hour_bucket,
  avg(f.cpu_usage)::float8 AS avg_cpu_usage,
  avg(f.temperature)::float8 AS avg_temperature,
  count(*)::int4 AS samples
FROM filtered AS f
GROUP BY 1
ORDER BY 1;

/* @name explainHourlyAveragesPartitioned */
EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)
WITH filtered AS (
  SELECT
    tsd.time,
    tsd.cpu_usage,
    tsd.temperature
  FROM public.time_series_data_partman AS tsd
  WHERE tsd.device_id = :deviceId
    AND tsd.time >= :fromTs
    AND tsd.time < :toTs
)
SELECT
  date_trunc('hour', f.time) AS hour_bucket,
  avg(f.cpu_usage)::float8 AS avg_cpu_usage,
  avg(f.temperature)::float8 AS avg_temperature,
  count(*)::int4 AS samples
FROM filtered AS f
GROUP BY 1
ORDER BY 1;