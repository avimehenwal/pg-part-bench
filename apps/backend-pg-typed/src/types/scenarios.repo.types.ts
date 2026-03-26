/** Types generated for queries found in "src/queries/scenarios.repo.sql" */
import { PreparedQuery } from '@pgtyped/runtime';

export type DateOrString = Date | string;

export type Json = null | boolean | number | string | Json[] | { [key: string]: Json };

/** 'HourlyAvgUnpartitioned' parameters type */
export interface IHourlyAvgUnpartitionedParams {
  deviceId?: number | null | void;
  fromTs?: DateOrString | null | void;
  toTs?: DateOrString | null | void;
}

/** 'HourlyAvgUnpartitioned' return type */
export interface IHourlyAvgUnpartitionedResult {
  avg_cpu: number | null;
  avg_temp: number | null;
  bucket: Date | null;
  samples: number | null;
}

/** 'HourlyAvgUnpartitioned' query type */
export interface IHourlyAvgUnpartitionedQuery {
  params: IHourlyAvgUnpartitionedParams;
  result: IHourlyAvgUnpartitionedResult;
}

const hourlyAvgUnpartitionedIR: any = {"usedParamSet":{"deviceId":true,"fromTs":true,"toTs":true},"params":[{"name":"deviceId","required":false,"transform":{"type":"scalar"},"locs":[{"a":131,"b":139}]},{"name":"fromTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":161,"b":167}]},{"name":"toTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":188,"b":192}]}],"statement":"WITH filtered AS (\n  SELECT tsd.time, tsd.cpu_usage, tsd.temperature\n  FROM public.time_series_data AS tsd\n  WHERE tsd.device_id = :deviceId\n    AND tsd.time >= :fromTs\n    AND tsd.time < :toTs\n)\nSELECT\n  date_trunc('hour', f.time)          AS bucket,\n  avg(f.cpu_usage)::float8            AS avg_cpu,\n  avg(f.temperature)::float8          AS avg_temp,\n  count(*)::int4                      AS samples\nFROM filtered AS f\nGROUP BY 1\nORDER BY 1"};

/**
 * Query generated from SQL:
 * ```
 * WITH filtered AS (
 *   SELECT tsd.time, tsd.cpu_usage, tsd.temperature
 *   FROM public.time_series_data AS tsd
 *   WHERE tsd.device_id = :deviceId
 *     AND tsd.time >= :fromTs
 *     AND tsd.time < :toTs
 * )
 * SELECT
 *   date_trunc('hour', f.time)          AS bucket,
 *   avg(f.cpu_usage)::float8            AS avg_cpu,
 *   avg(f.temperature)::float8          AS avg_temp,
 *   count(*)::int4                      AS samples
 * FROM filtered AS f
 * GROUP BY 1
 * ORDER BY 1
 * ```
 */
export const hourlyAvgUnpartitioned = new PreparedQuery<IHourlyAvgUnpartitionedParams,IHourlyAvgUnpartitionedResult>(hourlyAvgUnpartitionedIR);


/** 'HourlyAvgPartitioned' parameters type */
export interface IHourlyAvgPartitionedParams {
  deviceId?: number | null | void;
  fromTs?: DateOrString | null | void;
  toTs?: DateOrString | null | void;
}

/** 'HourlyAvgPartitioned' return type */
export interface IHourlyAvgPartitionedResult {
  avg_cpu: number | null;
  avg_temp: number | null;
  bucket: Date | null;
  samples: number | null;
}

/** 'HourlyAvgPartitioned' query type */
export interface IHourlyAvgPartitionedQuery {
  params: IHourlyAvgPartitionedParams;
  result: IHourlyAvgPartitionedResult;
}

const hourlyAvgPartitionedIR: any = {"usedParamSet":{"deviceId":true,"fromTs":true,"toTs":true},"params":[{"name":"deviceId","required":false,"transform":{"type":"scalar"},"locs":[{"a":139,"b":147}]},{"name":"fromTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":169,"b":175}]},{"name":"toTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":196,"b":200}]}],"statement":"WITH filtered AS (\n  SELECT tsd.time, tsd.cpu_usage, tsd.temperature\n  FROM public.time_series_data_partman AS tsd\n  WHERE tsd.device_id = :deviceId\n    AND tsd.time >= :fromTs\n    AND tsd.time < :toTs\n)\nSELECT\n  date_trunc('hour', f.time)          AS bucket,\n  avg(f.cpu_usage)::float8            AS avg_cpu,\n  avg(f.temperature)::float8          AS avg_temp,\n  count(*)::int4                      AS samples\nFROM filtered AS f\nGROUP BY 1\nORDER BY 1"};

/**
 * Query generated from SQL:
 * ```
 * WITH filtered AS (
 *   SELECT tsd.time, tsd.cpu_usage, tsd.temperature
 *   FROM public.time_series_data_partman AS tsd
 *   WHERE tsd.device_id = :deviceId
 *     AND tsd.time >= :fromTs
 *     AND tsd.time < :toTs
 * )
 * SELECT
 *   date_trunc('hour', f.time)          AS bucket,
 *   avg(f.cpu_usage)::float8            AS avg_cpu,
 *   avg(f.temperature)::float8          AS avg_temp,
 *   count(*)::int4                      AS samples
 * FROM filtered AS f
 * GROUP BY 1
 * ORDER BY 1
 * ```
 */
export const hourlyAvgPartitioned = new PreparedQuery<IHourlyAvgPartitionedParams,IHourlyAvgPartitionedResult>(hourlyAvgPartitionedIR);


/** 'ExplainHourlyAvgUnpartitioned' parameters type */
export interface IExplainHourlyAvgUnpartitionedParams {
  deviceId?: number | null | void;
  fromTs?: DateOrString | null | void;
  toTs?: DateOrString | null | void;
}

/** 'ExplainHourlyAvgUnpartitioned' return type */
export interface IExplainHourlyAvgUnpartitionedResult {
  "QUERY PLAN": Json | null;
}

/** 'ExplainHourlyAvgUnpartitioned' query type */
export interface IExplainHourlyAvgUnpartitionedQuery {
  params: IExplainHourlyAvgUnpartitionedParams;
  result: IExplainHourlyAvgUnpartitionedResult;
}

const explainHourlyAvgUnpartitionedIR: any = {"usedParamSet":{"deviceId":true,"fromTs":true,"toTs":true},"params":[{"name":"deviceId","required":false,"transform":{"type":"scalar"},"locs":[{"a":171,"b":179}]},{"name":"fromTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":201,"b":207}]},{"name":"toTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":228,"b":232}]}],"statement":"EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)\nWITH filtered AS (\n  SELECT tsd.time, tsd.cpu_usage, tsd.temperature\n  FROM public.time_series_data AS tsd\n  WHERE tsd.device_id = :deviceId\n    AND tsd.time >= :fromTs\n    AND tsd.time < :toTs\n)\nSELECT\n  date_trunc('hour', f.time) AS bucket,\n  avg(f.cpu_usage)::float8   AS avg_cpu,\n  avg(f.temperature)::float8 AS avg_temp,\n  count(*)::int4             AS samples\nFROM filtered AS f\nGROUP BY 1\nORDER BY 1"};

/**
 * Query generated from SQL:
 * ```
 * EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)
 * WITH filtered AS (
 *   SELECT tsd.time, tsd.cpu_usage, tsd.temperature
 *   FROM public.time_series_data AS tsd
 *   WHERE tsd.device_id = :deviceId
 *     AND tsd.time >= :fromTs
 *     AND tsd.time < :toTs
 * )
 * SELECT
 *   date_trunc('hour', f.time) AS bucket,
 *   avg(f.cpu_usage)::float8   AS avg_cpu,
 *   avg(f.temperature)::float8 AS avg_temp,
 *   count(*)::int4             AS samples
 * FROM filtered AS f
 * GROUP BY 1
 * ORDER BY 1
 * ```
 */
export const explainHourlyAvgUnpartitioned = new PreparedQuery<IExplainHourlyAvgUnpartitionedParams,IExplainHourlyAvgUnpartitionedResult>(explainHourlyAvgUnpartitionedIR);


/** 'ExplainHourlyAvgPartitioned' parameters type */
export interface IExplainHourlyAvgPartitionedParams {
  deviceId?: number | null | void;
  fromTs?: DateOrString | null | void;
  toTs?: DateOrString | null | void;
}

/** 'ExplainHourlyAvgPartitioned' return type */
export interface IExplainHourlyAvgPartitionedResult {
  "QUERY PLAN": Json | null;
}

/** 'ExplainHourlyAvgPartitioned' query type */
export interface IExplainHourlyAvgPartitionedQuery {
  params: IExplainHourlyAvgPartitionedParams;
  result: IExplainHourlyAvgPartitionedResult;
}

const explainHourlyAvgPartitionedIR: any = {"usedParamSet":{"deviceId":true,"fromTs":true,"toTs":true},"params":[{"name":"deviceId","required":false,"transform":{"type":"scalar"},"locs":[{"a":179,"b":187}]},{"name":"fromTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":209,"b":215}]},{"name":"toTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":236,"b":240}]}],"statement":"EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)\nWITH filtered AS (\n  SELECT tsd.time, tsd.cpu_usage, tsd.temperature\n  FROM public.time_series_data_partman AS tsd\n  WHERE tsd.device_id = :deviceId\n    AND tsd.time >= :fromTs\n    AND tsd.time < :toTs\n)\nSELECT\n  date_trunc('hour', f.time) AS bucket,\n  avg(f.cpu_usage)::float8   AS avg_cpu,\n  avg(f.temperature)::float8 AS avg_temp,\n  count(*)::int4             AS samples\nFROM filtered AS f\nGROUP BY 1\nORDER BY 1                                                                                                                                                                                                                                                                                            "};

/**
 * Query generated from SQL:
 * ```
 * EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)
 * WITH filtered AS (
 *   SELECT tsd.time, tsd.cpu_usage, tsd.temperature
 *   FROM public.time_series_data_partman AS tsd
 *   WHERE tsd.device_id = :deviceId
 *     AND tsd.time >= :fromTs
 *     AND tsd.time < :toTs
 * )
 * SELECT
 *   date_trunc('hour', f.time) AS bucket,
 *   avg(f.cpu_usage)::float8   AS avg_cpu,
 *   avg(f.temperature)::float8 AS avg_temp,
 *   count(*)::int4             AS samples
 * FROM filtered AS f
 * GROUP BY 1
 * ORDER BY 1                                                                                                                                                                                                                                                                                            
 * ```
 */
export const explainHourlyAvgPartitioned = new PreparedQuery<IExplainHourlyAvgPartitionedParams,IExplainHourlyAvgPartitionedResult>(explainHourlyAvgPartitionedIR);


/** 'DailyAggUnpartitioned' parameters type */
export interface IDailyAggUnpartitionedParams {
  fromTs?: DateOrString | null | void;
  toTs?: DateOrString | null | void;
}

/** 'DailyAggUnpartitioned' return type */
export interface IDailyAggUnpartitionedResult {
  avg_cpu: number | null;
  avg_temp: number | null;
  bucket: Date | null;
  samples: number | null;
}

/** 'DailyAggUnpartitioned' query type */
export interface IDailyAggUnpartitionedQuery {
  params: IDailyAggUnpartitionedParams;
  result: IDailyAggUnpartitionedResult;
}

const dailyAggUnpartitionedIR: any = {"usedParamSet":{"fromTs":true,"toTs":true},"params":[{"name":"fromTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":260,"b":266}]},{"name":"toTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":285,"b":289}]}],"statement":"SELECT\n  date_trunc('day', tsd.time)         AS bucket,\n  avg(tsd.cpu_usage)::float8          AS avg_cpu,\n  avg(tsd.temperature)::float8        AS avg_temp,\n  count(*)::int4                      AS samples\nFROM public.time_series_data AS tsd\nWHERE tsd.time >= :fromTs\n  AND tsd.time < :toTs\nGROUP BY 1\nORDER BY 1"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *   date_trunc('day', tsd.time)         AS bucket,
 *   avg(tsd.cpu_usage)::float8          AS avg_cpu,
 *   avg(tsd.temperature)::float8        AS avg_temp,
 *   count(*)::int4                      AS samples
 * FROM public.time_series_data AS tsd
 * WHERE tsd.time >= :fromTs
 *   AND tsd.time < :toTs
 * GROUP BY 1
 * ORDER BY 1
 * ```
 */
export const dailyAggUnpartitioned = new PreparedQuery<IDailyAggUnpartitionedParams,IDailyAggUnpartitionedResult>(dailyAggUnpartitionedIR);


/** 'DailyAggPartitioned' parameters type */
export interface IDailyAggPartitionedParams {
  fromTs?: DateOrString | null | void;
  toTs?: DateOrString | null | void;
}

/** 'DailyAggPartitioned' return type */
export interface IDailyAggPartitionedResult {
  avg_cpu: number | null;
  avg_temp: number | null;
  bucket: Date | null;
  samples: number | null;
}

/** 'DailyAggPartitioned' query type */
export interface IDailyAggPartitionedQuery {
  params: IDailyAggPartitionedParams;
  result: IDailyAggPartitionedResult;
}

const dailyAggPartitionedIR: any = {"usedParamSet":{"fromTs":true,"toTs":true},"params":[{"name":"fromTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":268,"b":274}]},{"name":"toTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":293,"b":297}]}],"statement":"SELECT\n  date_trunc('day', tsd.time)         AS bucket,\n  avg(tsd.cpu_usage)::float8          AS avg_cpu,\n  avg(tsd.temperature)::float8        AS avg_temp,\n  count(*)::int4                      AS samples\nFROM public.time_series_data_partman AS tsd\nWHERE tsd.time >= :fromTs\n  AND tsd.time < :toTs\nGROUP BY 1\nORDER BY 1"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *   date_trunc('day', tsd.time)         AS bucket,
 *   avg(tsd.cpu_usage)::float8          AS avg_cpu,
 *   avg(tsd.temperature)::float8        AS avg_temp,
 *   count(*)::int4                      AS samples
 * FROM public.time_series_data_partman AS tsd
 * WHERE tsd.time >= :fromTs
 *   AND tsd.time < :toTs
 * GROUP BY 1
 * ORDER BY 1
 * ```
 */
export const dailyAggPartitioned = new PreparedQuery<IDailyAggPartitionedParams,IDailyAggPartitionedResult>(dailyAggPartitionedIR);


/** 'ExplainDailyAggUnpartitioned' parameters type */
export interface IExplainDailyAggUnpartitionedParams {
  fromTs?: DateOrString | null | void;
  toTs?: DateOrString | null | void;
}

/** 'ExplainDailyAggUnpartitioned' return type */
export interface IExplainDailyAggUnpartitionedResult {
  "QUERY PLAN": Json | null;
}

/** 'ExplainDailyAggUnpartitioned' query type */
export interface IExplainDailyAggUnpartitionedQuery {
  params: IExplainDailyAggUnpartitionedParams;
  result: IExplainDailyAggUnpartitionedResult;
}

const explainDailyAggUnpartitionedIR: any = {"usedParamSet":{"fromTs":true,"toTs":true},"params":[{"name":"fromTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":272,"b":278}]},{"name":"toTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":297,"b":301}]}],"statement":"EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)\nSELECT\n  date_trunc('day', tsd.time)  AS bucket,\n  avg(tsd.cpu_usage)::float8   AS avg_cpu,\n  avg(tsd.temperature)::float8 AS avg_temp,\n  count(*)::int4               AS samples\nFROM public.time_series_data AS tsd\nWHERE tsd.time >= :fromTs\n  AND tsd.time < :toTs\nGROUP BY 1\nORDER BY 1"};

/**
 * Query generated from SQL:
 * ```
 * EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)
 * SELECT
 *   date_trunc('day', tsd.time)  AS bucket,
 *   avg(tsd.cpu_usage)::float8   AS avg_cpu,
 *   avg(tsd.temperature)::float8 AS avg_temp,
 *   count(*)::int4               AS samples
 * FROM public.time_series_data AS tsd
 * WHERE tsd.time >= :fromTs
 *   AND tsd.time < :toTs
 * GROUP BY 1
 * ORDER BY 1
 * ```
 */
export const explainDailyAggUnpartitioned = new PreparedQuery<IExplainDailyAggUnpartitionedParams,IExplainDailyAggUnpartitionedResult>(explainDailyAggUnpartitionedIR);


/** 'ExplainDailyAggPartitioned' parameters type */
export interface IExplainDailyAggPartitionedParams {
  fromTs?: DateOrString | null | void;
  toTs?: DateOrString | null | void;
}

/** 'ExplainDailyAggPartitioned' return type */
export interface IExplainDailyAggPartitionedResult {
  "QUERY PLAN": Json | null;
}

/** 'ExplainDailyAggPartitioned' query type */
export interface IExplainDailyAggPartitionedQuery {
  params: IExplainDailyAggPartitionedParams;
  result: IExplainDailyAggPartitionedResult;
}

const explainDailyAggPartitionedIR: any = {"usedParamSet":{"fromTs":true,"toTs":true},"params":[{"name":"fromTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":280,"b":286}]},{"name":"toTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":305,"b":309}]}],"statement":"EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)\nSELECT\n  date_trunc('day', tsd.time)  AS bucket,\n  avg(tsd.cpu_usage)::float8   AS avg_cpu,\n  avg(tsd.temperature)::float8 AS avg_temp,\n  count(*)::int4               AS samples\nFROM public.time_series_data_partman AS tsd\nWHERE tsd.time >= :fromTs\n  AND tsd.time < :toTs\nGROUP BY 1\nORDER BY 1                                                                                                                                                                                                                                                                                                             "};

/**
 * Query generated from SQL:
 * ```
 * EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)
 * SELECT
 *   date_trunc('day', tsd.time)  AS bucket,
 *   avg(tsd.cpu_usage)::float8   AS avg_cpu,
 *   avg(tsd.temperature)::float8 AS avg_temp,
 *   count(*)::int4               AS samples
 * FROM public.time_series_data_partman AS tsd
 * WHERE tsd.time >= :fromTs
 *   AND tsd.time < :toTs
 * GROUP BY 1
 * ORDER BY 1                                                                                                                                                                                                                                                                                                             
 * ```
 */
export const explainDailyAggPartitioned = new PreparedQuery<IExplainDailyAggPartitionedParams,IExplainDailyAggPartitionedResult>(explainDailyAggPartitionedIR);


/** 'StatusCountUnpartitioned' parameters type */
export interface IStatusCountUnpartitionedParams {
  fromTs?: DateOrString | null | void;
  toTs?: DateOrString | null | void;
}

/** 'StatusCountUnpartitioned' return type */
export interface IStatusCountUnpartitionedResult {
  avg_cpu: number | null;
  reading_count: number | null;
  status: string | null;
}

/** 'StatusCountUnpartitioned' query type */
export interface IStatusCountUnpartitionedQuery {
  params: IStatusCountUnpartitionedParams;
  result: IStatusCountUnpartitionedResult;
}

const statusCountUnpartitionedIR: any = {"usedParamSet":{"fromTs":true,"toTs":true},"params":[{"name":"fromTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":180,"b":186}]},{"name":"toTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":205,"b":209}]}],"statement":"SELECT\n  tsd.status,\n  count(*)::int4                      AS reading_count,\n  avg(tsd.cpu_usage)::float8          AS avg_cpu\nFROM public.time_series_data AS tsd\nWHERE tsd.time >= :fromTs\n  AND tsd.time < :toTs\nGROUP BY tsd.status\nORDER BY tsd.status"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *   tsd.status,
 *   count(*)::int4                      AS reading_count,
 *   avg(tsd.cpu_usage)::float8          AS avg_cpu
 * FROM public.time_series_data AS tsd
 * WHERE tsd.time >= :fromTs
 *   AND tsd.time < :toTs
 * GROUP BY tsd.status
 * ORDER BY tsd.status
 * ```
 */
export const statusCountUnpartitioned = new PreparedQuery<IStatusCountUnpartitionedParams,IStatusCountUnpartitionedResult>(statusCountUnpartitionedIR);


/** 'StatusCountPartitioned' parameters type */
export interface IStatusCountPartitionedParams {
  fromTs?: DateOrString | null | void;
  toTs?: DateOrString | null | void;
}

/** 'StatusCountPartitioned' return type */
export interface IStatusCountPartitionedResult {
  avg_cpu: number | null;
  reading_count: number | null;
  status: string | null;
}

/** 'StatusCountPartitioned' query type */
export interface IStatusCountPartitionedQuery {
  params: IStatusCountPartitionedParams;
  result: IStatusCountPartitionedResult;
}

const statusCountPartitionedIR: any = {"usedParamSet":{"fromTs":true,"toTs":true},"params":[{"name":"fromTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":188,"b":194}]},{"name":"toTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":213,"b":217}]}],"statement":"SELECT\n  tsd.status,\n  count(*)::int4                      AS reading_count,\n  avg(tsd.cpu_usage)::float8          AS avg_cpu\nFROM public.time_series_data_partman AS tsd\nWHERE tsd.time >= :fromTs\n  AND tsd.time < :toTs\nGROUP BY tsd.status\nORDER BY tsd.status"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *   tsd.status,
 *   count(*)::int4                      AS reading_count,
 *   avg(tsd.cpu_usage)::float8          AS avg_cpu
 * FROM public.time_series_data_partman AS tsd
 * WHERE tsd.time >= :fromTs
 *   AND tsd.time < :toTs
 * GROUP BY tsd.status
 * ORDER BY tsd.status
 * ```
 */
export const statusCountPartitioned = new PreparedQuery<IStatusCountPartitionedParams,IStatusCountPartitionedResult>(statusCountPartitionedIR);


/** 'ExplainStatusCountUnpartitioned' parameters type */
export interface IExplainStatusCountUnpartitionedParams {
  fromTs?: DateOrString | null | void;
  toTs?: DateOrString | null | void;
}

/** 'ExplainStatusCountUnpartitioned' return type */
export interface IExplainStatusCountUnpartitionedResult {
  "QUERY PLAN": Json | null;
}

/** 'ExplainStatusCountUnpartitioned' query type */
export interface IExplainStatusCountUnpartitionedQuery {
  params: IExplainStatusCountUnpartitionedParams;
  result: IExplainStatusCountUnpartitionedResult;
}

const explainStatusCountUnpartitionedIR: any = {"usedParamSet":{"fromTs":true,"toTs":true},"params":[{"name":"fromTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":194,"b":200}]},{"name":"toTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":219,"b":223}]}],"statement":"EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)\nSELECT\n  tsd.status,\n  count(*)::int4     AS reading_count,\n  avg(tsd.cpu_usage)::float8 AS avg_cpu\nFROM public.time_series_data AS tsd\nWHERE tsd.time >= :fromTs\n  AND tsd.time < :toTs\nGROUP BY tsd.status\nORDER BY tsd.status"};

/**
 * Query generated from SQL:
 * ```
 * EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)
 * SELECT
 *   tsd.status,
 *   count(*)::int4     AS reading_count,
 *   avg(tsd.cpu_usage)::float8 AS avg_cpu
 * FROM public.time_series_data AS tsd
 * WHERE tsd.time >= :fromTs
 *   AND tsd.time < :toTs
 * GROUP BY tsd.status
 * ORDER BY tsd.status
 * ```
 */
export const explainStatusCountUnpartitioned = new PreparedQuery<IExplainStatusCountUnpartitionedParams,IExplainStatusCountUnpartitionedResult>(explainStatusCountUnpartitionedIR);


/** 'ExplainStatusCountPartitioned' parameters type */
export interface IExplainStatusCountPartitionedParams {
  fromTs?: DateOrString | null | void;
  toTs?: DateOrString | null | void;
}

/** 'ExplainStatusCountPartitioned' return type */
export interface IExplainStatusCountPartitionedResult {
  "QUERY PLAN": Json | null;
}

/** 'ExplainStatusCountPartitioned' query type */
export interface IExplainStatusCountPartitionedQuery {
  params: IExplainStatusCountPartitionedParams;
  result: IExplainStatusCountPartitionedResult;
}

const explainStatusCountPartitionedIR: any = {"usedParamSet":{"fromTs":true,"toTs":true},"params":[{"name":"fromTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":202,"b":208}]},{"name":"toTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":227,"b":231}]}],"statement":"EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)\nSELECT\n  tsd.status,\n  count(*)::int4     AS reading_count,\n  avg(tsd.cpu_usage)::float8 AS avg_cpu\nFROM public.time_series_data_partman AS tsd\nWHERE tsd.time >= :fromTs\n  AND tsd.time < :toTs\nGROUP BY tsd.status\nORDER BY tsd.status                                                                                                                                                                                                                                                                                             "};

/**
 * Query generated from SQL:
 * ```
 * EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)
 * SELECT
 *   tsd.status,
 *   count(*)::int4     AS reading_count,
 *   avg(tsd.cpu_usage)::float8 AS avg_cpu
 * FROM public.time_series_data_partman AS tsd
 * WHERE tsd.time >= :fromTs
 *   AND tsd.time < :toTs
 * GROUP BY tsd.status
 * ORDER BY tsd.status                                                                                                                                                                                                                                                                                             
 * ```
 */
export const explainStatusCountPartitioned = new PreparedQuery<IExplainStatusCountPartitionedParams,IExplainStatusCountPartitionedResult>(explainStatusCountPartitionedIR);


/** 'TopDevicesByCpuUnpartitioned' parameters type */
export interface ITopDevicesByCpuUnpartitionedParams {
  fromTs?: DateOrString | null | void;
  toTs?: DateOrString | null | void;
}

/** 'TopDevicesByCpuUnpartitioned' return type */
export interface ITopDevicesByCpuUnpartitionedResult {
  avg_cpu: number | null;
  avg_temp: number | null;
  device_id: number;
  samples: number | null;
}

/** 'TopDevicesByCpuUnpartitioned' query type */
export interface ITopDevicesByCpuUnpartitionedQuery {
  params: ITopDevicesByCpuUnpartitionedParams;
  result: ITopDevicesByCpuUnpartitionedResult;
}

const topDevicesByCpuUnpartitionedIR: any = {"usedParamSet":{"fromTs":true,"toTs":true},"params":[{"name":"fromTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":263,"b":269}]},{"name":"toTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":290,"b":294}]}],"statement":"WITH device_agg AS (\n  SELECT\n    tsd.device_id,\n    avg(tsd.cpu_usage)::float8          AS avg_cpu,\n    avg(tsd.temperature)::float8        AS avg_temp,\n    count(*)::int4                      AS samples\n  FROM public.time_series_data AS tsd\n  WHERE tsd.time >= :fromTs\n    AND tsd.time < :toTs\n  GROUP BY tsd.device_id\n)\nSELECT * FROM device_agg\nORDER BY avg_cpu DESC\nLIMIT 10"};

/**
 * Query generated from SQL:
 * ```
 * WITH device_agg AS (
 *   SELECT
 *     tsd.device_id,
 *     avg(tsd.cpu_usage)::float8          AS avg_cpu,
 *     avg(tsd.temperature)::float8        AS avg_temp,
 *     count(*)::int4                      AS samples
 *   FROM public.time_series_data AS tsd
 *   WHERE tsd.time >= :fromTs
 *     AND tsd.time < :toTs
 *   GROUP BY tsd.device_id
 * )
 * SELECT * FROM device_agg
 * ORDER BY avg_cpu DESC
 * LIMIT 10
 * ```
 */
export const topDevicesByCpuUnpartitioned = new PreparedQuery<ITopDevicesByCpuUnpartitionedParams,ITopDevicesByCpuUnpartitionedResult>(topDevicesByCpuUnpartitionedIR);


/** 'TopDevicesByCpuPartitioned' parameters type */
export interface ITopDevicesByCpuPartitionedParams {
  fromTs?: DateOrString | null | void;
  toTs?: DateOrString | null | void;
}

/** 'TopDevicesByCpuPartitioned' return type */
export interface ITopDevicesByCpuPartitionedResult {
  avg_cpu: number | null;
  avg_temp: number | null;
  device_id: number;
  samples: number | null;
}

/** 'TopDevicesByCpuPartitioned' query type */
export interface ITopDevicesByCpuPartitionedQuery {
  params: ITopDevicesByCpuPartitionedParams;
  result: ITopDevicesByCpuPartitionedResult;
}

const topDevicesByCpuPartitionedIR: any = {"usedParamSet":{"fromTs":true,"toTs":true},"params":[{"name":"fromTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":271,"b":277}]},{"name":"toTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":298,"b":302}]}],"statement":"WITH device_agg AS (\n  SELECT\n    tsd.device_id,\n    avg(tsd.cpu_usage)::float8          AS avg_cpu,\n    avg(tsd.temperature)::float8        AS avg_temp,\n    count(*)::int4                      AS samples\n  FROM public.time_series_data_partman AS tsd\n  WHERE tsd.time >= :fromTs\n    AND tsd.time < :toTs\n  GROUP BY tsd.device_id\n)\nSELECT * FROM device_agg\nORDER BY avg_cpu DESC\nLIMIT 10"};

/**
 * Query generated from SQL:
 * ```
 * WITH device_agg AS (
 *   SELECT
 *     tsd.device_id,
 *     avg(tsd.cpu_usage)::float8          AS avg_cpu,
 *     avg(tsd.temperature)::float8        AS avg_temp,
 *     count(*)::int4                      AS samples
 *   FROM public.time_series_data_partman AS tsd
 *   WHERE tsd.time >= :fromTs
 *     AND tsd.time < :toTs
 *   GROUP BY tsd.device_id
 * )
 * SELECT * FROM device_agg
 * ORDER BY avg_cpu DESC
 * LIMIT 10
 * ```
 */
export const topDevicesByCpuPartitioned = new PreparedQuery<ITopDevicesByCpuPartitionedParams,ITopDevicesByCpuPartitionedResult>(topDevicesByCpuPartitionedIR);


/** 'ExplainTopDevicesByCpuUnpartitioned' parameters type */
export interface IExplainTopDevicesByCpuUnpartitionedParams {
  fromTs?: DateOrString | null | void;
  toTs?: DateOrString | null | void;
}

/** 'ExplainTopDevicesByCpuUnpartitioned' return type */
export interface IExplainTopDevicesByCpuUnpartitionedResult {
  "QUERY PLAN": Json | null;
}

/** 'ExplainTopDevicesByCpuUnpartitioned' query type */
export interface IExplainTopDevicesByCpuUnpartitionedQuery {
  params: IExplainTopDevicesByCpuUnpartitionedParams;
  result: IExplainTopDevicesByCpuUnpartitionedResult;
}

const explainTopDevicesByCpuUnpartitionedIR: any = {"usedParamSet":{"fromTs":true,"toTs":true},"params":[{"name":"fromTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":282,"b":288}]},{"name":"toTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":309,"b":313}]}],"statement":"EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)\nWITH device_agg AS (\n  SELECT\n    tsd.device_id,\n    avg(tsd.cpu_usage)::float8   AS avg_cpu,\n    avg(tsd.temperature)::float8 AS avg_temp,\n    count(*)::int4               AS samples\n  FROM public.time_series_data AS tsd\n  WHERE tsd.time >= :fromTs\n    AND tsd.time < :toTs\n  GROUP BY tsd.device_id\n)\nSELECT * FROM device_agg\nORDER BY avg_cpu DESC\nLIMIT 10"};

/**
 * Query generated from SQL:
 * ```
 * EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)
 * WITH device_agg AS (
 *   SELECT
 *     tsd.device_id,
 *     avg(tsd.cpu_usage)::float8   AS avg_cpu,
 *     avg(tsd.temperature)::float8 AS avg_temp,
 *     count(*)::int4               AS samples
 *   FROM public.time_series_data AS tsd
 *   WHERE tsd.time >= :fromTs
 *     AND tsd.time < :toTs
 *   GROUP BY tsd.device_id
 * )
 * SELECT * FROM device_agg
 * ORDER BY avg_cpu DESC
 * LIMIT 10
 * ```
 */
export const explainTopDevicesByCpuUnpartitioned = new PreparedQuery<IExplainTopDevicesByCpuUnpartitionedParams,IExplainTopDevicesByCpuUnpartitionedResult>(explainTopDevicesByCpuUnpartitionedIR);


/** 'ExplainTopDevicesByCpuPartitioned' parameters type */
export interface IExplainTopDevicesByCpuPartitionedParams {
  fromTs?: DateOrString | null | void;
  toTs?: DateOrString | null | void;
}

/** 'ExplainTopDevicesByCpuPartitioned' return type */
export interface IExplainTopDevicesByCpuPartitionedResult {
  "QUERY PLAN": Json | null;
}

/** 'ExplainTopDevicesByCpuPartitioned' query type */
export interface IExplainTopDevicesByCpuPartitionedQuery {
  params: IExplainTopDevicesByCpuPartitionedParams;
  result: IExplainTopDevicesByCpuPartitionedResult;
}

const explainTopDevicesByCpuPartitionedIR: any = {"usedParamSet":{"fromTs":true,"toTs":true},"params":[{"name":"fromTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":290,"b":296}]},{"name":"toTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":317,"b":321}]}],"statement":"EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)\nWITH device_agg AS (\n  SELECT\n    tsd.device_id,\n    avg(tsd.cpu_usage)::float8   AS avg_cpu,\n    avg(tsd.temperature)::float8 AS avg_temp,\n    count(*)::int4               AS samples\n  FROM public.time_series_data_partman AS tsd\n  WHERE tsd.time >= :fromTs\n    AND tsd.time < :toTs\n  GROUP BY tsd.device_id\n)\nSELECT * FROM device_agg\nORDER BY avg_cpu DESC\nLIMIT 10                                                                                                                                                                                                                                                                                                                              "};

/**
 * Query generated from SQL:
 * ```
 * EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)
 * WITH device_agg AS (
 *   SELECT
 *     tsd.device_id,
 *     avg(tsd.cpu_usage)::float8   AS avg_cpu,
 *     avg(tsd.temperature)::float8 AS avg_temp,
 *     count(*)::int4               AS samples
 *   FROM public.time_series_data_partman AS tsd
 *   WHERE tsd.time >= :fromTs
 *     AND tsd.time < :toTs
 *   GROUP BY tsd.device_id
 * )
 * SELECT * FROM device_agg
 * ORDER BY avg_cpu DESC
 * LIMIT 10                                                                                                                                                                                                                                                                                                                              
 * ```
 */
export const explainTopDevicesByCpuPartitioned = new PreparedQuery<IExplainTopDevicesByCpuPartitionedParams,IExplainTopDevicesByCpuPartitionedResult>(explainTopDevicesByCpuPartitionedIR);


/** 'MinuteBucketUnpartitioned' parameters type */
export interface IMinuteBucketUnpartitionedParams {
  deviceId?: number | null | void;
  fromTs?: DateOrString | null | void;
  toTs?: DateOrString | null | void;
}

/** 'MinuteBucketUnpartitioned' return type */
export interface IMinuteBucketUnpartitionedResult {
  avg_cpu: number | null;
  avg_temp: number | null;
  bucket: Date | null;
  samples: number | null;
}

/** 'MinuteBucketUnpartitioned' query type */
export interface IMinuteBucketUnpartitionedQuery {
  params: IMinuteBucketUnpartitionedParams;
  result: IMinuteBucketUnpartitionedResult;
}

const minuteBucketUnpartitionedIR: any = {"usedParamSet":{"deviceId":true,"fromTs":true,"toTs":true},"params":[{"name":"deviceId","required":false,"transform":{"type":"scalar"},"locs":[{"a":300,"b":308}]},{"name":"fromTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":330,"b":336}]},{"name":"toTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":357,"b":361}]}],"statement":"WITH minute_data AS (\n  SELECT\n    date_trunc('minute', tsd.time)      AS bucket,\n    avg(tsd.cpu_usage)::float8          AS avg_cpu,\n    avg(tsd.temperature)::float8        AS avg_temp,\n    count(*)::int4                      AS samples\n  FROM public.time_series_data AS tsd\n  WHERE tsd.device_id = :deviceId\n    AND tsd.time >= :fromTs\n    AND tsd.time < :toTs\n  GROUP BY 1\n)\nSELECT * FROM minute_data ORDER BY bucket"};

/**
 * Query generated from SQL:
 * ```
 * WITH minute_data AS (
 *   SELECT
 *     date_trunc('minute', tsd.time)      AS bucket,
 *     avg(tsd.cpu_usage)::float8          AS avg_cpu,
 *     avg(tsd.temperature)::float8        AS avg_temp,
 *     count(*)::int4                      AS samples
 *   FROM public.time_series_data AS tsd
 *   WHERE tsd.device_id = :deviceId
 *     AND tsd.time >= :fromTs
 *     AND tsd.time < :toTs
 *   GROUP BY 1
 * )
 * SELECT * FROM minute_data ORDER BY bucket
 * ```
 */
export const minuteBucketUnpartitioned = new PreparedQuery<IMinuteBucketUnpartitionedParams,IMinuteBucketUnpartitionedResult>(minuteBucketUnpartitionedIR);


/** 'MinuteBucketPartitioned' parameters type */
export interface IMinuteBucketPartitionedParams {
  deviceId?: number | null | void;
  fromTs?: DateOrString | null | void;
  toTs?: DateOrString | null | void;
}

/** 'MinuteBucketPartitioned' return type */
export interface IMinuteBucketPartitionedResult {
  avg_cpu: number | null;
  avg_temp: number | null;
  bucket: Date | null;
  samples: number | null;
}

/** 'MinuteBucketPartitioned' query type */
export interface IMinuteBucketPartitionedQuery {
  params: IMinuteBucketPartitionedParams;
  result: IMinuteBucketPartitionedResult;
}

const minuteBucketPartitionedIR: any = {"usedParamSet":{"deviceId":true,"fromTs":true,"toTs":true},"params":[{"name":"deviceId","required":false,"transform":{"type":"scalar"},"locs":[{"a":308,"b":316}]},{"name":"fromTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":338,"b":344}]},{"name":"toTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":365,"b":369}]}],"statement":"WITH minute_data AS (\n  SELECT\n    date_trunc('minute', tsd.time)      AS bucket,\n    avg(tsd.cpu_usage)::float8          AS avg_cpu,\n    avg(tsd.temperature)::float8        AS avg_temp,\n    count(*)::int4                      AS samples\n  FROM public.time_series_data_partman AS tsd\n  WHERE tsd.device_id = :deviceId\n    AND tsd.time >= :fromTs\n    AND tsd.time < :toTs\n  GROUP BY 1\n)\nSELECT * FROM minute_data ORDER BY bucket"};

/**
 * Query generated from SQL:
 * ```
 * WITH minute_data AS (
 *   SELECT
 *     date_trunc('minute', tsd.time)      AS bucket,
 *     avg(tsd.cpu_usage)::float8          AS avg_cpu,
 *     avg(tsd.temperature)::float8        AS avg_temp,
 *     count(*)::int4                      AS samples
 *   FROM public.time_series_data_partman AS tsd
 *   WHERE tsd.device_id = :deviceId
 *     AND tsd.time >= :fromTs
 *     AND tsd.time < :toTs
 *   GROUP BY 1
 * )
 * SELECT * FROM minute_data ORDER BY bucket
 * ```
 */
export const minuteBucketPartitioned = new PreparedQuery<IMinuteBucketPartitionedParams,IMinuteBucketPartitionedResult>(minuteBucketPartitionedIR);


/** 'ExplainMinuteBucketUnpartitioned' parameters type */
export interface IExplainMinuteBucketUnpartitionedParams {
  deviceId?: number | null | void;
  fromTs?: DateOrString | null | void;
  toTs?: DateOrString | null | void;
}

/** 'ExplainMinuteBucketUnpartitioned' return type */
export interface IExplainMinuteBucketUnpartitionedResult {
  "QUERY PLAN": Json | null;
}

/** 'ExplainMinuteBucketUnpartitioned' query type */
export interface IExplainMinuteBucketUnpartitionedQuery {
  params: IExplainMinuteBucketUnpartitionedParams;
  result: IExplainMinuteBucketUnpartitionedResult;
}

const explainMinuteBucketUnpartitionedIR: any = {"usedParamSet":{"deviceId":true,"fromTs":true,"toTs":true},"params":[{"name":"deviceId","required":false,"transform":{"type":"scalar"},"locs":[{"a":320,"b":328}]},{"name":"fromTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":350,"b":356}]},{"name":"toTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":377,"b":381}]}],"statement":"EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)\nWITH minute_data AS (\n  SELECT\n    date_trunc('minute', tsd.time) AS bucket,\n    avg(tsd.cpu_usage)::float8     AS avg_cpu,\n    avg(tsd.temperature)::float8   AS avg_temp,\n    count(*)::int4                 AS samples\n  FROM public.time_series_data AS tsd\n  WHERE tsd.device_id = :deviceId\n    AND tsd.time >= :fromTs\n    AND tsd.time < :toTs\n  GROUP BY 1\n)\nSELECT * FROM minute_data ORDER BY bucket"};

/**
 * Query generated from SQL:
 * ```
 * EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)
 * WITH minute_data AS (
 *   SELECT
 *     date_trunc('minute', tsd.time) AS bucket,
 *     avg(tsd.cpu_usage)::float8     AS avg_cpu,
 *     avg(tsd.temperature)::float8   AS avg_temp,
 *     count(*)::int4                 AS samples
 *   FROM public.time_series_data AS tsd
 *   WHERE tsd.device_id = :deviceId
 *     AND tsd.time >= :fromTs
 *     AND tsd.time < :toTs
 *   GROUP BY 1
 * )
 * SELECT * FROM minute_data ORDER BY bucket
 * ```
 */
export const explainMinuteBucketUnpartitioned = new PreparedQuery<IExplainMinuteBucketUnpartitionedParams,IExplainMinuteBucketUnpartitionedResult>(explainMinuteBucketUnpartitionedIR);


/** 'ExplainMinuteBucketPartitioned' parameters type */
export interface IExplainMinuteBucketPartitionedParams {
  deviceId?: number | null | void;
  fromTs?: DateOrString | null | void;
  toTs?: DateOrString | null | void;
}

/** 'ExplainMinuteBucketPartitioned' return type */
export interface IExplainMinuteBucketPartitionedResult {
  "QUERY PLAN": Json | null;
}

/** 'ExplainMinuteBucketPartitioned' query type */
export interface IExplainMinuteBucketPartitionedQuery {
  params: IExplainMinuteBucketPartitionedParams;
  result: IExplainMinuteBucketPartitionedResult;
}

const explainMinuteBucketPartitionedIR: any = {"usedParamSet":{"deviceId":true,"fromTs":true,"toTs":true},"params":[{"name":"deviceId","required":false,"transform":{"type":"scalar"},"locs":[{"a":328,"b":336}]},{"name":"fromTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":358,"b":364}]},{"name":"toTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":385,"b":389}]}],"statement":"EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)\nWITH minute_data AS (\n  SELECT\n    date_trunc('minute', tsd.time) AS bucket,\n    avg(tsd.cpu_usage)::float8     AS avg_cpu,\n    avg(tsd.temperature)::float8   AS avg_temp,\n    count(*)::int4                 AS samples\n  FROM public.time_series_data_partman AS tsd\n  WHERE tsd.device_id = :deviceId\n    AND tsd.time >= :fromTs\n    AND tsd.time < :toTs\n  GROUP BY 1\n)\nSELECT * FROM minute_data ORDER BY bucket                                                                                                                                                                                                                                                                                                                                                                    "};

/**
 * Query generated from SQL:
 * ```
 * EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)
 * WITH minute_data AS (
 *   SELECT
 *     date_trunc('minute', tsd.time) AS bucket,
 *     avg(tsd.cpu_usage)::float8     AS avg_cpu,
 *     avg(tsd.temperature)::float8   AS avg_temp,
 *     count(*)::int4                 AS samples
 *   FROM public.time_series_data_partman AS tsd
 *   WHERE tsd.device_id = :deviceId
 *     AND tsd.time >= :fromTs
 *     AND tsd.time < :toTs
 *   GROUP BY 1
 * )
 * SELECT * FROM minute_data ORDER BY bucket                                                                                                                                                                                                                                                                                                                                                                    
 * ```
 */
export const explainMinuteBucketPartitioned = new PreparedQuery<IExplainMinuteBucketPartitionedParams,IExplainMinuteBucketPartitionedResult>(explainMinuteBucketPartitionedIR);


/** 'MultiDeviceHourlyUnpartitioned' parameters type */
export interface IMultiDeviceHourlyUnpartitionedParams {
  fromTs?: DateOrString | null | void;
  toTs?: DateOrString | null | void;
}

/** 'MultiDeviceHourlyUnpartitioned' return type */
export interface IMultiDeviceHourlyUnpartitionedResult {
  avg_cpu: number | null;
  avg_temp: number | null;
  bucket: Date | null;
  device_id: number;
  samples: number | null;
}

/** 'MultiDeviceHourlyUnpartitioned' query type */
export interface IMultiDeviceHourlyUnpartitionedQuery {
  params: IMultiDeviceHourlyUnpartitionedParams;
  result: IMultiDeviceHourlyUnpartitionedResult;
}

const multiDeviceHourlyUnpartitionedIR: any = {"usedParamSet":{"fromTs":true,"toTs":true},"params":[{"name":"fromTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":277,"b":283}]},{"name":"toTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":302,"b":306}]}],"statement":"SELECT\n  tsd.device_id,\n  date_trunc('hour', tsd.time)        AS bucket,\n  avg(tsd.cpu_usage)::float8          AS avg_cpu,\n  avg(tsd.temperature)::float8        AS avg_temp,\n  count(*)::int4                      AS samples\nFROM public.time_series_data AS tsd\nWHERE tsd.time >= :fromTs\n  AND tsd.time < :toTs\nGROUP BY tsd.device_id, date_trunc('hour', tsd.time)\nORDER BY tsd.device_id, bucket"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *   tsd.device_id,
 *   date_trunc('hour', tsd.time)        AS bucket,
 *   avg(tsd.cpu_usage)::float8          AS avg_cpu,
 *   avg(tsd.temperature)::float8        AS avg_temp,
 *   count(*)::int4                      AS samples
 * FROM public.time_series_data AS tsd
 * WHERE tsd.time >= :fromTs
 *   AND tsd.time < :toTs
 * GROUP BY tsd.device_id, date_trunc('hour', tsd.time)
 * ORDER BY tsd.device_id, bucket
 * ```
 */
export const multiDeviceHourlyUnpartitioned = new PreparedQuery<IMultiDeviceHourlyUnpartitionedParams,IMultiDeviceHourlyUnpartitionedResult>(multiDeviceHourlyUnpartitionedIR);


/** 'MultiDeviceHourlyPartitioned' parameters type */
export interface IMultiDeviceHourlyPartitionedParams {
  fromTs?: DateOrString | null | void;
  toTs?: DateOrString | null | void;
}

/** 'MultiDeviceHourlyPartitioned' return type */
export interface IMultiDeviceHourlyPartitionedResult {
  avg_cpu: number | null;
  avg_temp: number | null;
  bucket: Date | null;
  device_id: number;
  samples: number | null;
}

/** 'MultiDeviceHourlyPartitioned' query type */
export interface IMultiDeviceHourlyPartitionedQuery {
  params: IMultiDeviceHourlyPartitionedParams;
  result: IMultiDeviceHourlyPartitionedResult;
}

const multiDeviceHourlyPartitionedIR: any = {"usedParamSet":{"fromTs":true,"toTs":true},"params":[{"name":"fromTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":285,"b":291}]},{"name":"toTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":310,"b":314}]}],"statement":"SELECT\n  tsd.device_id,\n  date_trunc('hour', tsd.time)        AS bucket,\n  avg(tsd.cpu_usage)::float8          AS avg_cpu,\n  avg(tsd.temperature)::float8        AS avg_temp,\n  count(*)::int4                      AS samples\nFROM public.time_series_data_partman AS tsd\nWHERE tsd.time >= :fromTs\n  AND tsd.time < :toTs\nGROUP BY tsd.device_id, date_trunc('hour', tsd.time)\nORDER BY tsd.device_id, bucket"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *   tsd.device_id,
 *   date_trunc('hour', tsd.time)        AS bucket,
 *   avg(tsd.cpu_usage)::float8          AS avg_cpu,
 *   avg(tsd.temperature)::float8        AS avg_temp,
 *   count(*)::int4                      AS samples
 * FROM public.time_series_data_partman AS tsd
 * WHERE tsd.time >= :fromTs
 *   AND tsd.time < :toTs
 * GROUP BY tsd.device_id, date_trunc('hour', tsd.time)
 * ORDER BY tsd.device_id, bucket
 * ```
 */
export const multiDeviceHourlyPartitioned = new PreparedQuery<IMultiDeviceHourlyPartitionedParams,IMultiDeviceHourlyPartitionedResult>(multiDeviceHourlyPartitionedIR);


/** 'ExplainMultiDeviceHourlyUnpartitioned' parameters type */
export interface IExplainMultiDeviceHourlyUnpartitionedParams {
  fromTs?: DateOrString | null | void;
  toTs?: DateOrString | null | void;
}

/** 'ExplainMultiDeviceHourlyUnpartitioned' return type */
export interface IExplainMultiDeviceHourlyUnpartitionedResult {
  "QUERY PLAN": Json | null;
}

/** 'ExplainMultiDeviceHourlyUnpartitioned' query type */
export interface IExplainMultiDeviceHourlyUnpartitionedQuery {
  params: IExplainMultiDeviceHourlyUnpartitionedParams;
  result: IExplainMultiDeviceHourlyUnpartitionedResult;
}

const explainMultiDeviceHourlyUnpartitionedIR: any = {"usedParamSet":{"fromTs":true,"toTs":true},"params":[{"name":"fromTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":293,"b":299}]},{"name":"toTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":318,"b":322}]}],"statement":"EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)\nSELECT\n  tsd.device_id,\n  date_trunc('hour', tsd.time)  AS bucket,\n  avg(tsd.cpu_usage)::float8    AS avg_cpu,\n  avg(tsd.temperature)::float8  AS avg_temp,\n  count(*)::int4                AS samples\nFROM public.time_series_data AS tsd\nWHERE tsd.time >= :fromTs\n  AND tsd.time < :toTs\nGROUP BY tsd.device_id, date_trunc('hour', tsd.time)\nORDER BY tsd.device_id, bucket"};

/**
 * Query generated from SQL:
 * ```
 * EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)
 * SELECT
 *   tsd.device_id,
 *   date_trunc('hour', tsd.time)  AS bucket,
 *   avg(tsd.cpu_usage)::float8    AS avg_cpu,
 *   avg(tsd.temperature)::float8  AS avg_temp,
 *   count(*)::int4                AS samples
 * FROM public.time_series_data AS tsd
 * WHERE tsd.time >= :fromTs
 *   AND tsd.time < :toTs
 * GROUP BY tsd.device_id, date_trunc('hour', tsd.time)
 * ORDER BY tsd.device_id, bucket
 * ```
 */
export const explainMultiDeviceHourlyUnpartitioned = new PreparedQuery<IExplainMultiDeviceHourlyUnpartitionedParams,IExplainMultiDeviceHourlyUnpartitionedResult>(explainMultiDeviceHourlyUnpartitionedIR);


/** 'ExplainMultiDeviceHourlyPartitioned' parameters type */
export interface IExplainMultiDeviceHourlyPartitionedParams {
  fromTs?: DateOrString | null | void;
  toTs?: DateOrString | null | void;
}

/** 'ExplainMultiDeviceHourlyPartitioned' return type */
export interface IExplainMultiDeviceHourlyPartitionedResult {
  "QUERY PLAN": Json | null;
}

/** 'ExplainMultiDeviceHourlyPartitioned' query type */
export interface IExplainMultiDeviceHourlyPartitionedQuery {
  params: IExplainMultiDeviceHourlyPartitionedParams;
  result: IExplainMultiDeviceHourlyPartitionedResult;
}

const explainMultiDeviceHourlyPartitionedIR: any = {"usedParamSet":{"fromTs":true,"toTs":true},"params":[{"name":"fromTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":301,"b":307}]},{"name":"toTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":326,"b":330}]}],"statement":"EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)\nSELECT\n  tsd.device_id,\n  date_trunc('hour', tsd.time)  AS bucket,\n  avg(tsd.cpu_usage)::float8    AS avg_cpu,\n  avg(tsd.temperature)::float8  AS avg_temp,\n  count(*)::int4                AS samples\nFROM public.time_series_data_partman AS tsd\nWHERE tsd.time >= :fromTs\n  AND tsd.time < :toTs\nGROUP BY tsd.device_id, date_trunc('hour', tsd.time)\nORDER BY tsd.device_id, bucket"};

/**
 * Query generated from SQL:
 * ```
 * EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)
 * SELECT
 *   tsd.device_id,
 *   date_trunc('hour', tsd.time)  AS bucket,
 *   avg(tsd.cpu_usage)::float8    AS avg_cpu,
 *   avg(tsd.temperature)::float8  AS avg_temp,
 *   count(*)::int4                AS samples
 * FROM public.time_series_data_partman AS tsd
 * WHERE tsd.time >= :fromTs
 *   AND tsd.time < :toTs
 * GROUP BY tsd.device_id, date_trunc('hour', tsd.time)
 * ORDER BY tsd.device_id, bucket
 * ```
 */
export const explainMultiDeviceHourlyPartitioned = new PreparedQuery<IExplainMultiDeviceHourlyPartitionedParams,IExplainMultiDeviceHourlyPartitionedResult>(explainMultiDeviceHourlyPartitionedIR);


