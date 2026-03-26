/* ─────────────────────────────────────────────────────────────────────────
   Granular aggregation benchmark queries
   All queries accept :fromTs / :toTs only (no device filter) so that the
   full table scan cost is measured — this maximises the signal for
   partition-pruning vs sequential-scan comparisons.
   ───────────────────────────────────────────────────────────────────────── */

/* ── Hourly samples ────────────────────────────────────────────────────── */

/* @name granularHourlyUnpartitioned */
SELECT
  date_trunc('hour', tsd.time)        AS bucket,
  avg(tsd.cpu_usage)::float8          AS avg_cpu,
  avg(tsd.temperature)::float8        AS avg_temp,
  count(*)::int4                      AS samples
FROM public.time_series_data AS tsd
WHERE tsd.time >= :fromTs
  AND tsd.time < :toTs
GROUP BY 1
ORDER BY 1;

/* @name granularHourlyPartitioned */
SELECT
  date_trunc('hour', tsd.time)        AS bucket,
  avg(tsd.cpu_usage)::float8          AS avg_cpu,
  avg(tsd.temperature)::float8        AS avg_temp,
  count(*)::int4                      AS samples
FROM public.time_series_data_partman AS tsd
WHERE tsd.time >= :fromTs
  AND tsd.time < :toTs
GROUP BY 1
ORDER BY 1;

/* @name explainGranularHourlyUnpartitioned */
EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)
SELECT
  date_trunc('hour', tsd.time)  AS bucket,
  avg(tsd.cpu_usage)::float8    AS avg_cpu,
  avg(tsd.temperature)::float8  AS avg_temp,
  count(*)::int4                AS samples
FROM public.time_series_data AS tsd
WHERE tsd.time >= :fromTs
  AND tsd.time < :toTs
GROUP BY 1
ORDER BY 1;

/* @name explainGranularHourlyPartitioned */
EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)
SELECT
  date_trunc('hour', tsd.time)  AS bucket,
  avg(tsd.cpu_usage)::float8    AS avg_cpu,
  avg(tsd.temperature)::float8  AS avg_temp,
  count(*)::int4                AS samples
FROM public.time_series_data_partman AS tsd
WHERE tsd.time >= :fromTs
  AND tsd.time < :toTs
GROUP BY 1
ORDER BY 1;


/* ── Daily samples ─────────────────────────────────────────────────────── */

/* @name granularDailyUnpartitioned */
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

/* @name granularDailyPartitioned */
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

/* @name explainGranularDailyUnpartitioned */
EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)
SELECT
  date_trunc('day', tsd.time)   AS bucket,
  avg(tsd.cpu_usage)::float8    AS avg_cpu,
  avg(tsd.temperature)::float8  AS avg_temp,
  count(*)::int4                AS samples
FROM public.time_series_data AS tsd
WHERE tsd.time >= :fromTs
  AND tsd.time < :toTs
GROUP BY 1
ORDER BY 1;

/* @name explainGranularDailyPartitioned */
EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)
SELECT
  date_trunc('day', tsd.time)   AS bucket,
  avg(tsd.cpu_usage)::float8    AS avg_cpu,
  avg(tsd.temperature)::float8  AS avg_temp,
  count(*)::int4                AS samples
FROM public.time_series_data_partman AS tsd
WHERE tsd.time >= :fromTs
  AND tsd.time < :toTs
GROUP BY 1
ORDER BY 1;


/* ── Weekly samples ────────────────────────────────────────────────────── */

/* @name granularWeeklyUnpartitioned */
SELECT
  date_trunc('week', tsd.time)        AS bucket,
  avg(tsd.cpu_usage)::float8          AS avg_cpu,
  avg(tsd.temperature)::float8        AS avg_temp,
  count(*)::int4                      AS samples
FROM public.time_series_data AS tsd
WHERE tsd.time >= :fromTs
  AND tsd.time < :toTs
GROUP BY 1
ORDER BY 1;

/* @name granularWeeklyPartitioned */
SELECT
  date_trunc('week', tsd.time)        AS bucket,
  avg(tsd.cpu_usage)::float8          AS avg_cpu,
  avg(tsd.temperature)::float8        AS avg_temp,
  count(*)::int4                      AS samples
FROM public.time_series_data_partman AS tsd
WHERE tsd.time >= :fromTs
  AND tsd.time < :toTs
GROUP BY 1
ORDER BY 1;

/* @name explainGranularWeeklyUnpartitioned */
EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)
SELECT
  date_trunc('week', tsd.time)  AS bucket,
  avg(tsd.cpu_usage)::float8    AS avg_cpu,
  avg(tsd.temperature)::float8  AS avg_temp,
  count(*)::int4                AS samples
FROM public.time_series_data AS tsd
WHERE tsd.time >= :fromTs
  AND tsd.time < :toTs
GROUP BY 1
ORDER BY 1;

/* @name explainGranularWeeklyPartitioned */
EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)
SELECT
  date_trunc('week', tsd.time)  AS bucket,
  avg(tsd.cpu_usage)::float8    AS avg_cpu,
  avg(tsd.temperature)::float8  AS avg_temp,
  count(*)::int4                AS samples
FROM public.time_series_data_partman AS tsd
WHERE tsd.time >= :fromTs
  AND tsd.time < :toTs
GROUP BY 1
ORDER BY 1;


/* ── Monthly samples ───────────────────────────────────────────────────── */

/* @name granularMonthlyUnpartitioned */
SELECT
  date_trunc('month', tsd.time)       AS bucket,
  avg(tsd.cpu_usage)::float8          AS avg_cpu,
  avg(tsd.temperature)::float8        AS avg_temp,
  count(*)::int4                      AS samples
FROM public.time_series_data AS tsd
WHERE tsd.time >= :fromTs
  AND tsd.time < :toTs
GROUP BY 1
ORDER BY 1;

/* @name granularMonthlyPartitioned */
SELECT
  date_trunc('month', tsd.time)       AS bucket,
  avg(tsd.cpu_usage)::float8          AS avg_cpu,
  avg(tsd.temperature)::float8        AS avg_temp,
  count(*)::int4                      AS samples
FROM public.time_series_data_partman AS tsd
WHERE tsd.time >= :fromTs
  AND tsd.time < :toTs
GROUP BY 1
ORDER BY 1;

/* @name explainGranularMonthlyUnpartitioned */
EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)
SELECT
  date_trunc('month', tsd.time) AS bucket,
  avg(tsd.cpu_usage)::float8    AS avg_cpu,
  avg(tsd.temperature)::float8  AS avg_temp,
  count(*)::int4                AS samples
FROM public.time_series_data AS tsd
WHERE tsd.time >= :fromTs
  AND tsd.time < :toTs
GROUP BY 1
ORDER BY 1;

/* @name explainGranularMonthlyPartitioned */
EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)
SELECT
  date_trunc('month', tsd.time) AS bucket,
  avg(tsd.cpu_usage)::float8    AS avg_cpu,
  avg(tsd.temperature)::float8  AS avg_temp,
  count(*)::int4                AS samples
FROM public.time_series_data_partman AS tsd
WHERE tsd.time >= :fromTs
  AND tsd.time < :toTs
GROUP BY 1
ORDER BY 1;


/* ── Yearly samples ────────────────────────────────────────────────────── */

/* @name granularYearlyUnpartitioned */
SELECT
  date_trunc('year', tsd.time)        AS bucket,
  avg(tsd.cpu_usage)::float8          AS avg_cpu,
  avg(tsd.temperature)::float8        AS avg_temp,
  count(*)::int4                      AS samples
FROM public.time_series_data AS tsd
WHERE tsd.time >= :fromTs
  AND tsd.time < :toTs
GROUP BY 1
ORDER BY 1;

/* @name granularYearlyPartitioned */
SELECT
  date_trunc('year', tsd.time)        AS bucket,
  avg(tsd.cpu_usage)::float8          AS avg_cpu,
  avg(tsd.temperature)::float8        AS avg_temp,
  count(*)::int4                      AS samples
FROM public.time_series_data_partman AS tsd
WHERE tsd.time >= :fromTs
  AND tsd.time < :toTs
GROUP BY 1
ORDER BY 1;

/* @name explainGranularYearlyUnpartitioned */
EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)
SELECT
  date_trunc('year', tsd.time)  AS bucket,
  avg(tsd.cpu_usage)::float8    AS avg_cpu,
  avg(tsd.temperature)::float8  AS avg_temp,
  count(*)::int4                AS samples
FROM public.time_series_data AS tsd
WHERE tsd.time >= :fromTs
  AND tsd.time < :toTs
GROUP BY 1
ORDER BY 1;

/* @name explainGranularYearlyPartitioned */
EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)
SELECT
  date_trunc('year', tsd.time)  AS bucket,
  avg(tsd.cpu_usage)::float8    AS avg_cpu,
  avg(tsd.temperature)::float8  AS avg_temp,
  count(*)::int4                AS samples
FROM public.time_series_data_partman AS tsd
WHERE tsd.time >= :fromTs
  AND tsd.time < :toTs
GROUP BY 1
ORDER BY 1;
