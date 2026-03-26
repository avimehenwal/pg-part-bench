/* @name getTablesInPublicSchema */
SELECT table_schema, table_name
FROM information_schema.tables
WHERE table_schema = 'public'
  AND table_type = 'BASE TABLE';



/* 
    @name getTsDateByDeviceId
 */
SELECT tsd.*
FROM public.time_series_data AS tsd
WHERE tsd.device_id = :deviceId
ORDER BY tsd.time;

/* @name getTimeBounds */
WITH bounds AS (
  SELECT
    min(tsd.time) AS min_time,
    max(tsd.time) AS max_time
  FROM public.time_series_data AS tsd
)
SELECT
  bounds.min_time,
  bounds.max_time
FROM bounds;
