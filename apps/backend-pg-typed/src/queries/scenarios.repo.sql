/* ─────────────────────────────────────────────────────────────────────────
   Scenario 1: Hourly average  (device-scoped, time-range filter)
   Tests: index range scan on (device_id, time), aggregation per bucket
   ───────────────────────────────────────────────────────────────────────── */

/* @name hourlyAvgUnpartitioned */
WITH filtered AS (
  SELECT tsd.time, tsd.cpu_usage, tsd.temperature
  FROM public.time_series_data AS tsd
  WHERE tsd.device_id = :deviceId
    AND tsd.time >= :fromTs
    AND tsd.time < :toTs
)
SELECT
  date_trunc('hour', f.time)          AS bucket,
  avg(f.cpu_usage)::float8            AS avg_cpu,
  avg(f.temperature)::float8          AS avg_temp,
  count(*)::int4                      AS samples
FROM filtered AS f
GROUP BY 1
ORDER BY 1;

/* @name hourlyAvgPartitioned */
WITH filtered AS (
  SELECT tsd.time, tsd.cpu_usage, tsd.temperature
  FROM public.time_series_data_partman AS tsd
  WHERE tsd.device_id = :deviceId
    AND tsd.time >= :fromTs
    AND tsd.time < :toTs
)
SELECT
  date_trunc('hour', f.time)          AS bucket,
  avg(f.cpu_usage)::float8            AS avg_cpu,
  avg(f.temperature)::float8          AS avg_temp,
  count(*)::int4                      AS samples
FROM filtered AS f
GROUP BY 1
ORDER BY 1;

/* @name explainHourlyAvgUnpartitioned */
EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)
WITH filtered AS (
  SELECT tsd.time, tsd.cpu_usage, tsd.temperature
  FROM public.time_series_data AS tsd
  WHERE tsd.device_id = :deviceId
    AND tsd.time >= :fromTs
    AND tsd.time < :toTs
)
SELECT
  date_trunc('hour', f.time) AS bucket,
  avg(f.cpu_usage)::float8   AS avg_cpu,
  avg(f.temperature)::float8 AS avg_temp,
  count(*)::int4             AS samples
FROM filtered AS f
GROUP BY 1
ORDER BY 1;

/* @name explainHourlyAvgPartitioned */
EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)
WITH filtered AS (
  SELECT tsd.time, tsd.cpu_usage, tsd.temperature
  FROM public.time_series_data_partman AS tsd
  WHERE tsd.device_id = :deviceId
    AND tsd.time >= :fromTs
    AND tsd.time < :toTs
)
SELECT
  date_trunc('hour', f.time) AS bucket,
  avg(f.cpu_usage)::float8   AS avg_cpu,
  avg(f.temperature)::float8 AS avg_temp,
  count(*)::int4             AS samples
FROM filtered AS f
GROUP BY 1
ORDER BY 1;


/* ─────────────────────────────────────────────────────────────────────────
   Scenario 2: Daily aggregation  (all devices, wide window)
   Tests: full partition range elimination vs full sequential scan
   ───────────────────────────────────────────────────────────────────────── */

/* @name dailyAggUnpartitioned */
SELECT
  date_trunc('day', tsd.time)         AS bucket,
  avg(tsd.cpu_usage)::float8          AS avg_cpu,
  avg(tsd.temperature)::float8        AS avg_temp,
  count(*)::int4                      AS samples
FROM public.time_series_data AS tsd
WHERE tsd.time >= :fromTs
  AND tsd.time < :toTs
GROUP BY 1
ORDER BY 1;

/* @name dailyAggPartitioned */
SELECT
  date_trunc('day', tsd.time)         AS bucket,
  avg(tsd.cpu_usage)::float8          AS avg_cpu,
  avg(tsd.temperature)::float8        AS avg_temp,
  count(*)::int4                      AS samples
FROM public.time_series_data_partman AS tsd
WHERE tsd.time >= :fromTs
  AND tsd.time < :toTs
GROUP BY 1
ORDER BY 1;

/* @name explainDailyAggUnpartitioned */
EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)
SELECT
  date_trunc('day', tsd.time)  AS bucket,
  avg(tsd.cpu_usage)::float8   AS avg_cpu,
  avg(tsd.temperature)::float8 AS avg_temp,
  count(*)::int4               AS samples
FROM public.time_series_data AS tsd
WHERE tsd.time >= :fromTs
  AND tsd.time < :toTs
GROUP BY 1
ORDER BY 1;

/* @name explainDailyAggPartitioned */
EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)
SELECT
  date_trunc('day', tsd.time)  AS bucket,
  avg(tsd.cpu_usage)::float8   AS avg_cpu,
  avg(tsd.temperature)::float8 AS avg_temp,
  count(*)::int4               AS samples
FROM public.time_series_data_partman AS tsd
WHERE tsd.time >= :fromTs
  AND tsd.time < :toTs
GROUP BY 1
ORDER BY 1;


/* ─────────────────────────────────────────────────────────────────────────
   Scenario 3: Status distribution count  (GROUP BY status, time filter)
   Tests: hash-aggregate on low-cardinality column, no time-bucket math
   ───────────────────────────────────────────────────────────────────────── */

/* @name statusCountUnpartitioned */
SELECT
  tsd.status,
  count(*)::int4                      AS reading_count,
  avg(tsd.cpu_usage)::float8          AS avg_cpu
FROM public.time_series_data AS tsd
WHERE tsd.time >= :fromTs
  AND tsd.time < :toTs
GROUP BY tsd.status
ORDER BY tsd.status;

/* @name statusCountPartitioned */
SELECT
  tsd.status,
  count(*)::int4                      AS reading_count,
  avg(tsd.cpu_usage)::float8          AS avg_cpu
FROM public.time_series_data_partman AS tsd
WHERE tsd.time >= :fromTs
  AND tsd.time < :toTs
GROUP BY tsd.status
ORDER BY tsd.status;

/* @name explainStatusCountUnpartitioned */
EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)
SELECT
  tsd.status,
  count(*)::int4     AS reading_count,
  avg(tsd.cpu_usage)::float8 AS avg_cpu
FROM public.time_series_data AS tsd
WHERE tsd.time >= :fromTs
  AND tsd.time < :toTs
GROUP BY tsd.status
ORDER BY tsd.status;

/* @name explainStatusCountPartitioned */
EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)
SELECT
  tsd.status,
  count(*)::int4     AS reading_count,
  avg(tsd.cpu_usage)::float8 AS avg_cpu
FROM public.time_series_data_partman AS tsd
WHERE tsd.time >= :fromTs
  AND tsd.time < :toTs
GROUP BY tsd.status
ORDER BY tsd.status;


/* ─────────────────────────────────────────────────────────────────────────
   Scenario 4: Top 10 devices by average CPU  (ranking query)
   Tests: GROUP BY device_id + ORDER BY computed aggregate + LIMIT
   ───────────────────────────────────────────────────────────────────────── */

/* @name topDevicesByCpuUnpartitioned */
WITH device_agg AS (
  SELECT
    tsd.device_id,
    avg(tsd.cpu_usage)::float8          AS avg_cpu,
    avg(tsd.temperature)::float8        AS avg_temp,
    count(*)::int4                      AS samples
  FROM public.time_series_data AS tsd
  WHERE tsd.time >= :fromTs
    AND tsd.time < :toTs
  GROUP BY tsd.device_id
)
SELECT * FROM device_agg
ORDER BY avg_cpu DESC
LIMIT 10;

/* @name topDevicesByCpuPartitioned */
WITH device_agg AS (
  SELECT
    tsd.device_id,
    avg(tsd.cpu_usage)::float8          AS avg_cpu,
    avg(tsd.temperature)::float8        AS avg_temp,
    count(*)::int4                      AS samples
  FROM public.time_series_data_partman AS tsd
  WHERE tsd.time >= :fromTs
    AND tsd.time < :toTs
  GROUP BY tsd.device_id
)
SELECT * FROM device_agg
ORDER BY avg_cpu DESC
LIMIT 10;

/* @name explainTopDevicesByCpuUnpartitioned */
EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)
WITH device_agg AS (
  SELECT
    tsd.device_id,
    avg(tsd.cpu_usage)::float8   AS avg_cpu,
    avg(tsd.temperature)::float8 AS avg_temp,
    count(*)::int4               AS samples
  FROM public.time_series_data AS tsd
  WHERE tsd.time >= :fromTs
    AND tsd.time < :toTs
  GROUP BY tsd.device_id
)
SELECT * FROM device_agg
ORDER BY avg_cpu DESC
LIMIT 10;

/* @name explainTopDevicesByCpuPartitioned */
EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)
WITH device_agg AS (
  SELECT
    tsd.device_id,
    avg(tsd.cpu_usage)::float8   AS avg_cpu,
    avg(tsd.temperature)::float8 AS avg_temp,
    count(*)::int4               AS samples
  FROM public.time_series_data_partman AS tsd
  WHERE tsd.time >= :fromTs
    AND tsd.time < :toTs
  GROUP BY tsd.device_id
)
SELECT * FROM device_agg
ORDER BY avg_cpu DESC
LIMIT 10;


/* ─────────────────────────────────────────────────────────────────────────
   Scenario 5: Minute-level bucket  (fine-grained, device-scoped, narrow window)
   Tests: many small time buckets, high row count per query, date_trunc overhead
   ───────────────────────────────────────────────────────────────────────── */

/* @name minuteBucketUnpartitioned */
WITH minute_data AS (
  SELECT
    date_trunc('minute', tsd.time)      AS bucket,
    avg(tsd.cpu_usage)::float8          AS avg_cpu,
    avg(tsd.temperature)::float8        AS avg_temp,
    count(*)::int4                      AS samples
  FROM public.time_series_data AS tsd
  WHERE tsd.device_id = :deviceId
    AND tsd.time >= :fromTs
    AND tsd.time < :toTs
  GROUP BY 1
)
SELECT * FROM minute_data ORDER BY bucket;

/* @name minuteBucketPartitioned */
WITH minute_data AS (
  SELECT
    date_trunc('minute', tsd.time)      AS bucket,
    avg(tsd.cpu_usage)::float8          AS avg_cpu,
    avg(tsd.temperature)::float8        AS avg_temp,
    count(*)::int4                      AS samples
  FROM public.time_series_data_partman AS tsd
  WHERE tsd.device_id = :deviceId
    AND tsd.time >= :fromTs
    AND tsd.time < :toTs
  GROUP BY 1
)
SELECT * FROM minute_data ORDER BY bucket;

/* @name explainMinuteBucketUnpartitioned */
EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)
WITH minute_data AS (
  SELECT
    date_trunc('minute', tsd.time) AS bucket,
    avg(tsd.cpu_usage)::float8     AS avg_cpu,
    avg(tsd.temperature)::float8   AS avg_temp,
    count(*)::int4                 AS samples
  FROM public.time_series_data AS tsd
  WHERE tsd.device_id = :deviceId
    AND tsd.time >= :fromTs
    AND tsd.time < :toTs
  GROUP BY 1
)
SELECT * FROM minute_data ORDER BY bucket;

/* @name explainMinuteBucketPartitioned */
EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)
WITH minute_data AS (
  SELECT
    date_trunc('minute', tsd.time) AS bucket,
    avg(tsd.cpu_usage)::float8     AS avg_cpu,
    avg(tsd.temperature)::float8   AS avg_temp,
    count(*)::int4                 AS samples
  FROM public.time_series_data_partman AS tsd
  WHERE tsd.device_id = :deviceId
    AND tsd.time >= :fromTs
    AND tsd.time < :toTs
  GROUP BY 1
)
SELECT * FROM minute_data ORDER BY bucket;


/* ─────────────────────────────────────────────────────────────────────────
   Scenario 6: Multi-device hourly  (all devices, time range, wide output)
   Tests: large GROUP BY (device_id + time bucket), parallel seq scan vs
          partition pruning across all child tables
   ───────────────────────────────────────────────────────────────────────── */

/* @name multiDeviceHourlyUnpartitioned */
SELECT
  tsd.device_id,
  date_trunc('hour', tsd.time)        AS bucket,
  avg(tsd.cpu_usage)::float8          AS avg_cpu,
  avg(tsd.temperature)::float8        AS avg_temp,
  count(*)::int4                      AS samples
FROM public.time_series_data AS tsd
WHERE tsd.time >= :fromTs
  AND tsd.time < :toTs
GROUP BY tsd.device_id, date_trunc('hour', tsd.time)
ORDER BY tsd.device_id, bucket;

/* @name multiDeviceHourlyPartitioned */
SELECT
  tsd.device_id,
  date_trunc('hour', tsd.time)        AS bucket,
  avg(tsd.cpu_usage)::float8          AS avg_cpu,
  avg(tsd.temperature)::float8        AS avg_temp,
  count(*)::int4                      AS samples
FROM public.time_series_data_partman AS tsd
WHERE tsd.time >= :fromTs
  AND tsd.time < :toTs
GROUP BY tsd.device_id, date_trunc('hour', tsd.time)
ORDER BY tsd.device_id, bucket;

/* @name explainMultiDeviceHourlyUnpartitioned */
EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)
SELECT
  tsd.device_id,
  date_trunc('hour', tsd.time)  AS bucket,
  avg(tsd.cpu_usage)::float8    AS avg_cpu,
  avg(tsd.temperature)::float8  AS avg_temp,
  count(*)::int4                AS samples
FROM public.time_series_data AS tsd
WHERE tsd.time >= :fromTs
  AND tsd.time < :toTs
GROUP BY tsd.device_id, date_trunc('hour', tsd.time)
ORDER BY tsd.device_id, bucket;

/* @name explainMultiDeviceHourlyPartitioned */
EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)
SELECT
  tsd.device_id,
  date_trunc('hour', tsd.time)  AS bucket,
  avg(tsd.cpu_usage)::float8    AS avg_cpu,
  avg(tsd.temperature)::float8  AS avg_temp,
  count(*)::int4                AS samples
FROM public.time_series_data_partman AS tsd
WHERE tsd.time >= :fromTs
  AND tsd.time < :toTs
GROUP BY tsd.device_id, date_trunc('hour', tsd.time)
ORDER BY tsd.device_id, bucket;
