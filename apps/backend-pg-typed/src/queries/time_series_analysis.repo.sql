/* @name getLatestReadingPerDevice */
SELECT DISTINCT ON (tsd.device_id)
  tsd.device_id,
  tsd.time,
  tsd.cpu_usage,
  tsd.temperature,
  tsd.status
FROM public.time_series_data AS tsd
ORDER BY tsd.device_id, tsd.time DESC;

/* @name getHourlyAveragesForDevice */
SELECT
  date_trunc('hour', tsd.time) AS hour_bucket,
  avg(tsd.cpu_usage)::float8 AS avg_cpu_usage,
  avg(tsd.temperature)::float8 AS avg_temperature,
  count(*)::int4 AS samples
FROM public.time_series_data AS tsd
WHERE tsd.device_id = :deviceId
GROUP BY 1
ORDER BY 1;

/* @name getStatusCountsByDevice */
SELECT
  tsd.device_id,
  tsd.status,
  count(*)::int4 AS reading_count
FROM public.time_series_data AS tsd
GROUP BY tsd.device_id, tsd.status
ORDER BY tsd.device_id, tsd.status;