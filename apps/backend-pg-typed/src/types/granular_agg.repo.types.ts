/** Types generated for queries found in "src/queries/granular_agg.repo.sql" */
import { PreparedQuery } from '@pgtyped/runtime';

export type DateOrString = Date | string;

export type Json = null | boolean | number | string | Json[] | { [key: string]: Json };

/** 'GranularHourlyUnpartitioned' parameters type */
export interface IGranularHourlyUnpartitionedParams {
  fromTs?: DateOrString | null | void;
  toTs?: DateOrString | null | void;
}

/** 'GranularHourlyUnpartitioned' return type */
export interface IGranularHourlyUnpartitionedResult {
  avg_cpu: number | null;
  avg_temp: number | null;
  bucket: Date | null;
  samples: number | null;
}

/** 'GranularHourlyUnpartitioned' query type */
export interface IGranularHourlyUnpartitionedQuery {
  params: IGranularHourlyUnpartitionedParams;
  result: IGranularHourlyUnpartitionedResult;
}

const granularHourlyUnpartitionedIR: any = {"usedParamSet":{"fromTs":true,"toTs":true},"params":[{"name":"fromTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":260,"b":266}]},{"name":"toTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":285,"b":289}]}],"statement":"SELECT\n  date_trunc('hour', tsd.time)        AS bucket,\n  avg(tsd.cpu_usage)::float8          AS avg_cpu,\n  avg(tsd.temperature)::float8        AS avg_temp,\n  count(*)::int4                      AS samples\nFROM public.time_series_data AS tsd\nWHERE tsd.time >= :fromTs\n  AND tsd.time < :toTs\nGROUP BY 1\nORDER BY 1"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *   date_trunc('hour', tsd.time)        AS bucket,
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
export const granularHourlyUnpartitioned = new PreparedQuery<IGranularHourlyUnpartitionedParams,IGranularHourlyUnpartitionedResult>(granularHourlyUnpartitionedIR);


/** 'GranularHourlyPartitioned' parameters type */
export interface IGranularHourlyPartitionedParams {
  fromTs?: DateOrString | null | void;
  toTs?: DateOrString | null | void;
}

/** 'GranularHourlyPartitioned' return type */
export interface IGranularHourlyPartitionedResult {
  avg_cpu: number | null;
  avg_temp: number | null;
  bucket: Date | null;
  samples: number | null;
}

/** 'GranularHourlyPartitioned' query type */
export interface IGranularHourlyPartitionedQuery {
  params: IGranularHourlyPartitionedParams;
  result: IGranularHourlyPartitionedResult;
}

const granularHourlyPartitionedIR: any = {"usedParamSet":{"fromTs":true,"toTs":true},"params":[{"name":"fromTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":268,"b":274}]},{"name":"toTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":293,"b":297}]}],"statement":"SELECT\n  date_trunc('hour', tsd.time)        AS bucket,\n  avg(tsd.cpu_usage)::float8          AS avg_cpu,\n  avg(tsd.temperature)::float8        AS avg_temp,\n  count(*)::int4                      AS samples\nFROM public.time_series_data_partman AS tsd\nWHERE tsd.time >= :fromTs\n  AND tsd.time < :toTs\nGROUP BY 1\nORDER BY 1"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *   date_trunc('hour', tsd.time)        AS bucket,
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
export const granularHourlyPartitioned = new PreparedQuery<IGranularHourlyPartitionedParams,IGranularHourlyPartitionedResult>(granularHourlyPartitionedIR);


/** 'ExplainGranularHourlyUnpartitioned' parameters type */
export interface IExplainGranularHourlyUnpartitionedParams {
  fromTs?: DateOrString | null | void;
  toTs?: DateOrString | null | void;
}

/** 'ExplainGranularHourlyUnpartitioned' return type */
export interface IExplainGranularHourlyUnpartitionedResult {
  "QUERY PLAN": Json | null;
}

/** 'ExplainGranularHourlyUnpartitioned' query type */
export interface IExplainGranularHourlyUnpartitionedQuery {
  params: IExplainGranularHourlyUnpartitionedParams;
  result: IExplainGranularHourlyUnpartitionedResult;
}

const explainGranularHourlyUnpartitionedIR: any = {"usedParamSet":{"fromTs":true,"toTs":true},"params":[{"name":"fromTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":276,"b":282}]},{"name":"toTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":301,"b":305}]}],"statement":"EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)\nSELECT\n  date_trunc('hour', tsd.time)  AS bucket,\n  avg(tsd.cpu_usage)::float8    AS avg_cpu,\n  avg(tsd.temperature)::float8  AS avg_temp,\n  count(*)::int4                AS samples\nFROM public.time_series_data AS tsd\nWHERE tsd.time >= :fromTs\n  AND tsd.time < :toTs\nGROUP BY 1\nORDER BY 1"};

/**
 * Query generated from SQL:
 * ```
 * EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)
 * SELECT
 *   date_trunc('hour', tsd.time)  AS bucket,
 *   avg(tsd.cpu_usage)::float8    AS avg_cpu,
 *   avg(tsd.temperature)::float8  AS avg_temp,
 *   count(*)::int4                AS samples
 * FROM public.time_series_data AS tsd
 * WHERE tsd.time >= :fromTs
 *   AND tsd.time < :toTs
 * GROUP BY 1
 * ORDER BY 1
 * ```
 */
export const explainGranularHourlyUnpartitioned = new PreparedQuery<IExplainGranularHourlyUnpartitionedParams,IExplainGranularHourlyUnpartitionedResult>(explainGranularHourlyUnpartitionedIR);


/** 'ExplainGranularHourlyPartitioned' parameters type */
export interface IExplainGranularHourlyPartitionedParams {
  fromTs?: DateOrString | null | void;
  toTs?: DateOrString | null | void;
}

/** 'ExplainGranularHourlyPartitioned' return type */
export interface IExplainGranularHourlyPartitionedResult {
  "QUERY PLAN": Json | null;
}

/** 'ExplainGranularHourlyPartitioned' query type */
export interface IExplainGranularHourlyPartitionedQuery {
  params: IExplainGranularHourlyPartitionedParams;
  result: IExplainGranularHourlyPartitionedResult;
}

const explainGranularHourlyPartitionedIR: any = {"usedParamSet":{"fromTs":true,"toTs":true},"params":[{"name":"fromTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":284,"b":290}]},{"name":"toTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":309,"b":313}]}],"statement":"EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)\nSELECT\n  date_trunc('hour', tsd.time)  AS bucket,\n  avg(tsd.cpu_usage)::float8    AS avg_cpu,\n  avg(tsd.temperature)::float8  AS avg_temp,\n  count(*)::int4                AS samples\nFROM public.time_series_data_partman AS tsd\nWHERE tsd.time >= :fromTs\n  AND tsd.time < :toTs\nGROUP BY 1\nORDER BY 1                                                                              "};

/**
 * Query generated from SQL:
 * ```
 * EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)
 * SELECT
 *   date_trunc('hour', tsd.time)  AS bucket,
 *   avg(tsd.cpu_usage)::float8    AS avg_cpu,
 *   avg(tsd.temperature)::float8  AS avg_temp,
 *   count(*)::int4                AS samples
 * FROM public.time_series_data_partman AS tsd
 * WHERE tsd.time >= :fromTs
 *   AND tsd.time < :toTs
 * GROUP BY 1
 * ORDER BY 1                                                                              
 * ```
 */
export const explainGranularHourlyPartitioned = new PreparedQuery<IExplainGranularHourlyPartitionedParams,IExplainGranularHourlyPartitionedResult>(explainGranularHourlyPartitionedIR);


/** 'GranularDailyUnpartitioned' parameters type */
export interface IGranularDailyUnpartitionedParams {
  fromTs?: DateOrString | null | void;
  toTs?: DateOrString | null | void;
}

/** 'GranularDailyUnpartitioned' return type */
export interface IGranularDailyUnpartitionedResult {
  avg_cpu: number | null;
  avg_temp: number | null;
  bucket: Date | null;
  samples: number | null;
}

/** 'GranularDailyUnpartitioned' query type */
export interface IGranularDailyUnpartitionedQuery {
  params: IGranularDailyUnpartitionedParams;
  result: IGranularDailyUnpartitionedResult;
}

const granularDailyUnpartitionedIR: any = {"usedParamSet":{"fromTs":true,"toTs":true},"params":[{"name":"fromTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":260,"b":266}]},{"name":"toTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":285,"b":289}]}],"statement":"SELECT\n  date_trunc('day', tsd.time)         AS bucket,\n  avg(tsd.cpu_usage)::float8          AS avg_cpu,\n  avg(tsd.temperature)::float8        AS avg_temp,\n  count(*)::int4                      AS samples\nFROM public.time_series_data AS tsd\nWHERE tsd.time >= :fromTs\n  AND tsd.time < :toTs\nGROUP BY 1\nORDER BY 1"};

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
export const granularDailyUnpartitioned = new PreparedQuery<IGranularDailyUnpartitionedParams,IGranularDailyUnpartitionedResult>(granularDailyUnpartitionedIR);


/** 'GranularDailyPartitioned' parameters type */
export interface IGranularDailyPartitionedParams {
  fromTs?: DateOrString | null | void;
  toTs?: DateOrString | null | void;
}

/** 'GranularDailyPartitioned' return type */
export interface IGranularDailyPartitionedResult {
  avg_cpu: number | null;
  avg_temp: number | null;
  bucket: Date | null;
  samples: number | null;
}

/** 'GranularDailyPartitioned' query type */
export interface IGranularDailyPartitionedQuery {
  params: IGranularDailyPartitionedParams;
  result: IGranularDailyPartitionedResult;
}

const granularDailyPartitionedIR: any = {"usedParamSet":{"fromTs":true,"toTs":true},"params":[{"name":"fromTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":268,"b":274}]},{"name":"toTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":293,"b":297}]}],"statement":"SELECT\n  date_trunc('day', tsd.time)         AS bucket,\n  avg(tsd.cpu_usage)::float8          AS avg_cpu,\n  avg(tsd.temperature)::float8        AS avg_temp,\n  count(*)::int4                      AS samples\nFROM public.time_series_data_partman AS tsd\nWHERE tsd.time >= :fromTs\n  AND tsd.time < :toTs\nGROUP BY 1\nORDER BY 1"};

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
export const granularDailyPartitioned = new PreparedQuery<IGranularDailyPartitionedParams,IGranularDailyPartitionedResult>(granularDailyPartitionedIR);


/** 'ExplainGranularDailyUnpartitioned' parameters type */
export interface IExplainGranularDailyUnpartitionedParams {
  fromTs?: DateOrString | null | void;
  toTs?: DateOrString | null | void;
}

/** 'ExplainGranularDailyUnpartitioned' return type */
export interface IExplainGranularDailyUnpartitionedResult {
  "QUERY PLAN": Json | null;
}

/** 'ExplainGranularDailyUnpartitioned' query type */
export interface IExplainGranularDailyUnpartitionedQuery {
  params: IExplainGranularDailyUnpartitionedParams;
  result: IExplainGranularDailyUnpartitionedResult;
}

const explainGranularDailyUnpartitionedIR: any = {"usedParamSet":{"fromTs":true,"toTs":true},"params":[{"name":"fromTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":276,"b":282}]},{"name":"toTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":301,"b":305}]}],"statement":"EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)\nSELECT\n  date_trunc('day', tsd.time)   AS bucket,\n  avg(tsd.cpu_usage)::float8    AS avg_cpu,\n  avg(tsd.temperature)::float8  AS avg_temp,\n  count(*)::int4                AS samples\nFROM public.time_series_data AS tsd\nWHERE tsd.time >= :fromTs\n  AND tsd.time < :toTs\nGROUP BY 1\nORDER BY 1"};

/**
 * Query generated from SQL:
 * ```
 * EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)
 * SELECT
 *   date_trunc('day', tsd.time)   AS bucket,
 *   avg(tsd.cpu_usage)::float8    AS avg_cpu,
 *   avg(tsd.temperature)::float8  AS avg_temp,
 *   count(*)::int4                AS samples
 * FROM public.time_series_data AS tsd
 * WHERE tsd.time >= :fromTs
 *   AND tsd.time < :toTs
 * GROUP BY 1
 * ORDER BY 1
 * ```
 */
export const explainGranularDailyUnpartitioned = new PreparedQuery<IExplainGranularDailyUnpartitionedParams,IExplainGranularDailyUnpartitionedResult>(explainGranularDailyUnpartitionedIR);


/** 'ExplainGranularDailyPartitioned' parameters type */
export interface IExplainGranularDailyPartitionedParams {
  fromTs?: DateOrString | null | void;
  toTs?: DateOrString | null | void;
}

/** 'ExplainGranularDailyPartitioned' return type */
export interface IExplainGranularDailyPartitionedResult {
  "QUERY PLAN": Json | null;
}

/** 'ExplainGranularDailyPartitioned' query type */
export interface IExplainGranularDailyPartitionedQuery {
  params: IExplainGranularDailyPartitionedParams;
  result: IExplainGranularDailyPartitionedResult;
}

const explainGranularDailyPartitionedIR: any = {"usedParamSet":{"fromTs":true,"toTs":true},"params":[{"name":"fromTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":284,"b":290}]},{"name":"toTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":309,"b":313}]}],"statement":"EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)\nSELECT\n  date_trunc('day', tsd.time)   AS bucket,\n  avg(tsd.cpu_usage)::float8    AS avg_cpu,\n  avg(tsd.temperature)::float8  AS avg_temp,\n  count(*)::int4                AS samples\nFROM public.time_series_data_partman AS tsd\nWHERE tsd.time >= :fromTs\n  AND tsd.time < :toTs\nGROUP BY 1\nORDER BY 1                                                                              "};

/**
 * Query generated from SQL:
 * ```
 * EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)
 * SELECT
 *   date_trunc('day', tsd.time)   AS bucket,
 *   avg(tsd.cpu_usage)::float8    AS avg_cpu,
 *   avg(tsd.temperature)::float8  AS avg_temp,
 *   count(*)::int4                AS samples
 * FROM public.time_series_data_partman AS tsd
 * WHERE tsd.time >= :fromTs
 *   AND tsd.time < :toTs
 * GROUP BY 1
 * ORDER BY 1                                                                              
 * ```
 */
export const explainGranularDailyPartitioned = new PreparedQuery<IExplainGranularDailyPartitionedParams,IExplainGranularDailyPartitionedResult>(explainGranularDailyPartitionedIR);


/** 'GranularWeeklyUnpartitioned' parameters type */
export interface IGranularWeeklyUnpartitionedParams {
  fromTs?: DateOrString | null | void;
  toTs?: DateOrString | null | void;
}

/** 'GranularWeeklyUnpartitioned' return type */
export interface IGranularWeeklyUnpartitionedResult {
  avg_cpu: number | null;
  avg_temp: number | null;
  bucket: Date | null;
  samples: number | null;
}

/** 'GranularWeeklyUnpartitioned' query type */
export interface IGranularWeeklyUnpartitionedQuery {
  params: IGranularWeeklyUnpartitionedParams;
  result: IGranularWeeklyUnpartitionedResult;
}

const granularWeeklyUnpartitionedIR: any = {"usedParamSet":{"fromTs":true,"toTs":true},"params":[{"name":"fromTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":260,"b":266}]},{"name":"toTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":285,"b":289}]}],"statement":"SELECT\n  date_trunc('week', tsd.time)        AS bucket,\n  avg(tsd.cpu_usage)::float8          AS avg_cpu,\n  avg(tsd.temperature)::float8        AS avg_temp,\n  count(*)::int4                      AS samples\nFROM public.time_series_data AS tsd\nWHERE tsd.time >= :fromTs\n  AND tsd.time < :toTs\nGROUP BY 1\nORDER BY 1"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *   date_trunc('week', tsd.time)        AS bucket,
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
export const granularWeeklyUnpartitioned = new PreparedQuery<IGranularWeeklyUnpartitionedParams,IGranularWeeklyUnpartitionedResult>(granularWeeklyUnpartitionedIR);


/** 'GranularWeeklyPartitioned' parameters type */
export interface IGranularWeeklyPartitionedParams {
  fromTs?: DateOrString | null | void;
  toTs?: DateOrString | null | void;
}

/** 'GranularWeeklyPartitioned' return type */
export interface IGranularWeeklyPartitionedResult {
  avg_cpu: number | null;
  avg_temp: number | null;
  bucket: Date | null;
  samples: number | null;
}

/** 'GranularWeeklyPartitioned' query type */
export interface IGranularWeeklyPartitionedQuery {
  params: IGranularWeeklyPartitionedParams;
  result: IGranularWeeklyPartitionedResult;
}

const granularWeeklyPartitionedIR: any = {"usedParamSet":{"fromTs":true,"toTs":true},"params":[{"name":"fromTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":268,"b":274}]},{"name":"toTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":293,"b":297}]}],"statement":"SELECT\n  date_trunc('week', tsd.time)        AS bucket,\n  avg(tsd.cpu_usage)::float8          AS avg_cpu,\n  avg(tsd.temperature)::float8        AS avg_temp,\n  count(*)::int4                      AS samples\nFROM public.time_series_data_partman AS tsd\nWHERE tsd.time >= :fromTs\n  AND tsd.time < :toTs\nGROUP BY 1\nORDER BY 1"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *   date_trunc('week', tsd.time)        AS bucket,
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
export const granularWeeklyPartitioned = new PreparedQuery<IGranularWeeklyPartitionedParams,IGranularWeeklyPartitionedResult>(granularWeeklyPartitionedIR);


/** 'ExplainGranularWeeklyUnpartitioned' parameters type */
export interface IExplainGranularWeeklyUnpartitionedParams {
  fromTs?: DateOrString | null | void;
  toTs?: DateOrString | null | void;
}

/** 'ExplainGranularWeeklyUnpartitioned' return type */
export interface IExplainGranularWeeklyUnpartitionedResult {
  "QUERY PLAN": Json | null;
}

/** 'ExplainGranularWeeklyUnpartitioned' query type */
export interface IExplainGranularWeeklyUnpartitionedQuery {
  params: IExplainGranularWeeklyUnpartitionedParams;
  result: IExplainGranularWeeklyUnpartitionedResult;
}

const explainGranularWeeklyUnpartitionedIR: any = {"usedParamSet":{"fromTs":true,"toTs":true},"params":[{"name":"fromTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":276,"b":282}]},{"name":"toTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":301,"b":305}]}],"statement":"EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)\nSELECT\n  date_trunc('week', tsd.time)  AS bucket,\n  avg(tsd.cpu_usage)::float8    AS avg_cpu,\n  avg(tsd.temperature)::float8  AS avg_temp,\n  count(*)::int4                AS samples\nFROM public.time_series_data AS tsd\nWHERE tsd.time >= :fromTs\n  AND tsd.time < :toTs\nGROUP BY 1\nORDER BY 1"};

/**
 * Query generated from SQL:
 * ```
 * EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)
 * SELECT
 *   date_trunc('week', tsd.time)  AS bucket,
 *   avg(tsd.cpu_usage)::float8    AS avg_cpu,
 *   avg(tsd.temperature)::float8  AS avg_temp,
 *   count(*)::int4                AS samples
 * FROM public.time_series_data AS tsd
 * WHERE tsd.time >= :fromTs
 *   AND tsd.time < :toTs
 * GROUP BY 1
 * ORDER BY 1
 * ```
 */
export const explainGranularWeeklyUnpartitioned = new PreparedQuery<IExplainGranularWeeklyUnpartitionedParams,IExplainGranularWeeklyUnpartitionedResult>(explainGranularWeeklyUnpartitionedIR);


/** 'ExplainGranularWeeklyPartitioned' parameters type */
export interface IExplainGranularWeeklyPartitionedParams {
  fromTs?: DateOrString | null | void;
  toTs?: DateOrString | null | void;
}

/** 'ExplainGranularWeeklyPartitioned' return type */
export interface IExplainGranularWeeklyPartitionedResult {
  "QUERY PLAN": Json | null;
}

/** 'ExplainGranularWeeklyPartitioned' query type */
export interface IExplainGranularWeeklyPartitionedQuery {
  params: IExplainGranularWeeklyPartitionedParams;
  result: IExplainGranularWeeklyPartitionedResult;
}

const explainGranularWeeklyPartitionedIR: any = {"usedParamSet":{"fromTs":true,"toTs":true},"params":[{"name":"fromTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":284,"b":290}]},{"name":"toTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":309,"b":313}]}],"statement":"EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)\nSELECT\n  date_trunc('week', tsd.time)  AS bucket,\n  avg(tsd.cpu_usage)::float8    AS avg_cpu,\n  avg(tsd.temperature)::float8  AS avg_temp,\n  count(*)::int4                AS samples\nFROM public.time_series_data_partman AS tsd\nWHERE tsd.time >= :fromTs\n  AND tsd.time < :toTs\nGROUP BY 1\nORDER BY 1                                                                              "};

/**
 * Query generated from SQL:
 * ```
 * EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)
 * SELECT
 *   date_trunc('week', tsd.time)  AS bucket,
 *   avg(tsd.cpu_usage)::float8    AS avg_cpu,
 *   avg(tsd.temperature)::float8  AS avg_temp,
 *   count(*)::int4                AS samples
 * FROM public.time_series_data_partman AS tsd
 * WHERE tsd.time >= :fromTs
 *   AND tsd.time < :toTs
 * GROUP BY 1
 * ORDER BY 1                                                                              
 * ```
 */
export const explainGranularWeeklyPartitioned = new PreparedQuery<IExplainGranularWeeklyPartitionedParams,IExplainGranularWeeklyPartitionedResult>(explainGranularWeeklyPartitionedIR);


/** 'GranularMonthlyUnpartitioned' parameters type */
export interface IGranularMonthlyUnpartitionedParams {
  fromTs?: DateOrString | null | void;
  toTs?: DateOrString | null | void;
}

/** 'GranularMonthlyUnpartitioned' return type */
export interface IGranularMonthlyUnpartitionedResult {
  avg_cpu: number | null;
  avg_temp: number | null;
  bucket: Date | null;
  samples: number | null;
}

/** 'GranularMonthlyUnpartitioned' query type */
export interface IGranularMonthlyUnpartitionedQuery {
  params: IGranularMonthlyUnpartitionedParams;
  result: IGranularMonthlyUnpartitionedResult;
}

const granularMonthlyUnpartitionedIR: any = {"usedParamSet":{"fromTs":true,"toTs":true},"params":[{"name":"fromTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":260,"b":266}]},{"name":"toTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":285,"b":289}]}],"statement":"SELECT\n  date_trunc('month', tsd.time)       AS bucket,\n  avg(tsd.cpu_usage)::float8          AS avg_cpu,\n  avg(tsd.temperature)::float8        AS avg_temp,\n  count(*)::int4                      AS samples\nFROM public.time_series_data AS tsd\nWHERE tsd.time >= :fromTs\n  AND tsd.time < :toTs\nGROUP BY 1\nORDER BY 1"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *   date_trunc('month', tsd.time)       AS bucket,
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
export const granularMonthlyUnpartitioned = new PreparedQuery<IGranularMonthlyUnpartitionedParams,IGranularMonthlyUnpartitionedResult>(granularMonthlyUnpartitionedIR);


/** 'GranularMonthlyPartitioned' parameters type */
export interface IGranularMonthlyPartitionedParams {
  fromTs?: DateOrString | null | void;
  toTs?: DateOrString | null | void;
}

/** 'GranularMonthlyPartitioned' return type */
export interface IGranularMonthlyPartitionedResult {
  avg_cpu: number | null;
  avg_temp: number | null;
  bucket: Date | null;
  samples: number | null;
}

/** 'GranularMonthlyPartitioned' query type */
export interface IGranularMonthlyPartitionedQuery {
  params: IGranularMonthlyPartitionedParams;
  result: IGranularMonthlyPartitionedResult;
}

const granularMonthlyPartitionedIR: any = {"usedParamSet":{"fromTs":true,"toTs":true},"params":[{"name":"fromTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":268,"b":274}]},{"name":"toTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":293,"b":297}]}],"statement":"SELECT\n  date_trunc('month', tsd.time)       AS bucket,\n  avg(tsd.cpu_usage)::float8          AS avg_cpu,\n  avg(tsd.temperature)::float8        AS avg_temp,\n  count(*)::int4                      AS samples\nFROM public.time_series_data_partman AS tsd\nWHERE tsd.time >= :fromTs\n  AND tsd.time < :toTs\nGROUP BY 1\nORDER BY 1"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *   date_trunc('month', tsd.time)       AS bucket,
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
export const granularMonthlyPartitioned = new PreparedQuery<IGranularMonthlyPartitionedParams,IGranularMonthlyPartitionedResult>(granularMonthlyPartitionedIR);


/** 'ExplainGranularMonthlyUnpartitioned' parameters type */
export interface IExplainGranularMonthlyUnpartitionedParams {
  fromTs?: DateOrString | null | void;
  toTs?: DateOrString | null | void;
}

/** 'ExplainGranularMonthlyUnpartitioned' return type */
export interface IExplainGranularMonthlyUnpartitionedResult {
  "QUERY PLAN": Json | null;
}

/** 'ExplainGranularMonthlyUnpartitioned' query type */
export interface IExplainGranularMonthlyUnpartitionedQuery {
  params: IExplainGranularMonthlyUnpartitionedParams;
  result: IExplainGranularMonthlyUnpartitionedResult;
}

const explainGranularMonthlyUnpartitionedIR: any = {"usedParamSet":{"fromTs":true,"toTs":true},"params":[{"name":"fromTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":276,"b":282}]},{"name":"toTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":301,"b":305}]}],"statement":"EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)\nSELECT\n  date_trunc('month', tsd.time) AS bucket,\n  avg(tsd.cpu_usage)::float8    AS avg_cpu,\n  avg(tsd.temperature)::float8  AS avg_temp,\n  count(*)::int4                AS samples\nFROM public.time_series_data AS tsd\nWHERE tsd.time >= :fromTs\n  AND tsd.time < :toTs\nGROUP BY 1\nORDER BY 1"};

/**
 * Query generated from SQL:
 * ```
 * EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)
 * SELECT
 *   date_trunc('month', tsd.time) AS bucket,
 *   avg(tsd.cpu_usage)::float8    AS avg_cpu,
 *   avg(tsd.temperature)::float8  AS avg_temp,
 *   count(*)::int4                AS samples
 * FROM public.time_series_data AS tsd
 * WHERE tsd.time >= :fromTs
 *   AND tsd.time < :toTs
 * GROUP BY 1
 * ORDER BY 1
 * ```
 */
export const explainGranularMonthlyUnpartitioned = new PreparedQuery<IExplainGranularMonthlyUnpartitionedParams,IExplainGranularMonthlyUnpartitionedResult>(explainGranularMonthlyUnpartitionedIR);


/** 'ExplainGranularMonthlyPartitioned' parameters type */
export interface IExplainGranularMonthlyPartitionedParams {
  fromTs?: DateOrString | null | void;
  toTs?: DateOrString | null | void;
}

/** 'ExplainGranularMonthlyPartitioned' return type */
export interface IExplainGranularMonthlyPartitionedResult {
  "QUERY PLAN": Json | null;
}

/** 'ExplainGranularMonthlyPartitioned' query type */
export interface IExplainGranularMonthlyPartitionedQuery {
  params: IExplainGranularMonthlyPartitionedParams;
  result: IExplainGranularMonthlyPartitionedResult;
}

const explainGranularMonthlyPartitionedIR: any = {"usedParamSet":{"fromTs":true,"toTs":true},"params":[{"name":"fromTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":284,"b":290}]},{"name":"toTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":309,"b":313}]}],"statement":"EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)\nSELECT\n  date_trunc('month', tsd.time) AS bucket,\n  avg(tsd.cpu_usage)::float8    AS avg_cpu,\n  avg(tsd.temperature)::float8  AS avg_temp,\n  count(*)::int4                AS samples\nFROM public.time_series_data_partman AS tsd\nWHERE tsd.time >= :fromTs\n  AND tsd.time < :toTs\nGROUP BY 1\nORDER BY 1                                                                              "};

/**
 * Query generated from SQL:
 * ```
 * EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)
 * SELECT
 *   date_trunc('month', tsd.time) AS bucket,
 *   avg(tsd.cpu_usage)::float8    AS avg_cpu,
 *   avg(tsd.temperature)::float8  AS avg_temp,
 *   count(*)::int4                AS samples
 * FROM public.time_series_data_partman AS tsd
 * WHERE tsd.time >= :fromTs
 *   AND tsd.time < :toTs
 * GROUP BY 1
 * ORDER BY 1                                                                              
 * ```
 */
export const explainGranularMonthlyPartitioned = new PreparedQuery<IExplainGranularMonthlyPartitionedParams,IExplainGranularMonthlyPartitionedResult>(explainGranularMonthlyPartitionedIR);


/** 'GranularYearlyUnpartitioned' parameters type */
export interface IGranularYearlyUnpartitionedParams {
  fromTs?: DateOrString | null | void;
  toTs?: DateOrString | null | void;
}

/** 'GranularYearlyUnpartitioned' return type */
export interface IGranularYearlyUnpartitionedResult {
  avg_cpu: number | null;
  avg_temp: number | null;
  bucket: Date | null;
  samples: number | null;
}

/** 'GranularYearlyUnpartitioned' query type */
export interface IGranularYearlyUnpartitionedQuery {
  params: IGranularYearlyUnpartitionedParams;
  result: IGranularYearlyUnpartitionedResult;
}

const granularYearlyUnpartitionedIR: any = {"usedParamSet":{"fromTs":true,"toTs":true},"params":[{"name":"fromTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":260,"b":266}]},{"name":"toTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":285,"b":289}]}],"statement":"SELECT\n  date_trunc('year', tsd.time)        AS bucket,\n  avg(tsd.cpu_usage)::float8          AS avg_cpu,\n  avg(tsd.temperature)::float8        AS avg_temp,\n  count(*)::int4                      AS samples\nFROM public.time_series_data AS tsd\nWHERE tsd.time >= :fromTs\n  AND tsd.time < :toTs\nGROUP BY 1\nORDER BY 1"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *   date_trunc('year', tsd.time)        AS bucket,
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
export const granularYearlyUnpartitioned = new PreparedQuery<IGranularYearlyUnpartitionedParams,IGranularYearlyUnpartitionedResult>(granularYearlyUnpartitionedIR);


/** 'GranularYearlyPartitioned' parameters type */
export interface IGranularYearlyPartitionedParams {
  fromTs?: DateOrString | null | void;
  toTs?: DateOrString | null | void;
}

/** 'GranularYearlyPartitioned' return type */
export interface IGranularYearlyPartitionedResult {
  avg_cpu: number | null;
  avg_temp: number | null;
  bucket: Date | null;
  samples: number | null;
}

/** 'GranularYearlyPartitioned' query type */
export interface IGranularYearlyPartitionedQuery {
  params: IGranularYearlyPartitionedParams;
  result: IGranularYearlyPartitionedResult;
}

const granularYearlyPartitionedIR: any = {"usedParamSet":{"fromTs":true,"toTs":true},"params":[{"name":"fromTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":268,"b":274}]},{"name":"toTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":293,"b":297}]}],"statement":"SELECT\n  date_trunc('year', tsd.time)        AS bucket,\n  avg(tsd.cpu_usage)::float8          AS avg_cpu,\n  avg(tsd.temperature)::float8        AS avg_temp,\n  count(*)::int4                      AS samples\nFROM public.time_series_data_partman AS tsd\nWHERE tsd.time >= :fromTs\n  AND tsd.time < :toTs\nGROUP BY 1\nORDER BY 1"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *   date_trunc('year', tsd.time)        AS bucket,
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
export const granularYearlyPartitioned = new PreparedQuery<IGranularYearlyPartitionedParams,IGranularYearlyPartitionedResult>(granularYearlyPartitionedIR);


/** 'ExplainGranularYearlyUnpartitioned' parameters type */
export interface IExplainGranularYearlyUnpartitionedParams {
  fromTs?: DateOrString | null | void;
  toTs?: DateOrString | null | void;
}

/** 'ExplainGranularYearlyUnpartitioned' return type */
export interface IExplainGranularYearlyUnpartitionedResult {
  "QUERY PLAN": Json | null;
}

/** 'ExplainGranularYearlyUnpartitioned' query type */
export interface IExplainGranularYearlyUnpartitionedQuery {
  params: IExplainGranularYearlyUnpartitionedParams;
  result: IExplainGranularYearlyUnpartitionedResult;
}

const explainGranularYearlyUnpartitionedIR: any = {"usedParamSet":{"fromTs":true,"toTs":true},"params":[{"name":"fromTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":276,"b":282}]},{"name":"toTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":301,"b":305}]}],"statement":"EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)\nSELECT\n  date_trunc('year', tsd.time)  AS bucket,\n  avg(tsd.cpu_usage)::float8    AS avg_cpu,\n  avg(tsd.temperature)::float8  AS avg_temp,\n  count(*)::int4                AS samples\nFROM public.time_series_data AS tsd\nWHERE tsd.time >= :fromTs\n  AND tsd.time < :toTs\nGROUP BY 1\nORDER BY 1"};

/**
 * Query generated from SQL:
 * ```
 * EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)
 * SELECT
 *   date_trunc('year', tsd.time)  AS bucket,
 *   avg(tsd.cpu_usage)::float8    AS avg_cpu,
 *   avg(tsd.temperature)::float8  AS avg_temp,
 *   count(*)::int4                AS samples
 * FROM public.time_series_data AS tsd
 * WHERE tsd.time >= :fromTs
 *   AND tsd.time < :toTs
 * GROUP BY 1
 * ORDER BY 1
 * ```
 */
export const explainGranularYearlyUnpartitioned = new PreparedQuery<IExplainGranularYearlyUnpartitionedParams,IExplainGranularYearlyUnpartitionedResult>(explainGranularYearlyUnpartitionedIR);


/** 'ExplainGranularYearlyPartitioned' parameters type */
export interface IExplainGranularYearlyPartitionedParams {
  fromTs?: DateOrString | null | void;
  toTs?: DateOrString | null | void;
}

/** 'ExplainGranularYearlyPartitioned' return type */
export interface IExplainGranularYearlyPartitionedResult {
  "QUERY PLAN": Json | null;
}

/** 'ExplainGranularYearlyPartitioned' query type */
export interface IExplainGranularYearlyPartitionedQuery {
  params: IExplainGranularYearlyPartitionedParams;
  result: IExplainGranularYearlyPartitionedResult;
}

const explainGranularYearlyPartitionedIR: any = {"usedParamSet":{"fromTs":true,"toTs":true},"params":[{"name":"fromTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":284,"b":290}]},{"name":"toTs","required":false,"transform":{"type":"scalar"},"locs":[{"a":309,"b":313}]}],"statement":"EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)\nSELECT\n  date_trunc('year', tsd.time)  AS bucket,\n  avg(tsd.cpu_usage)::float8    AS avg_cpu,\n  avg(tsd.temperature)::float8  AS avg_temp,\n  count(*)::int4                AS samples\nFROM public.time_series_data_partman AS tsd\nWHERE tsd.time >= :fromTs\n  AND tsd.time < :toTs\nGROUP BY 1\nORDER BY 1"};

/**
 * Query generated from SQL:
 * ```
 * EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)
 * SELECT
 *   date_trunc('year', tsd.time)  AS bucket,
 *   avg(tsd.cpu_usage)::float8    AS avg_cpu,
 *   avg(tsd.temperature)::float8  AS avg_temp,
 *   count(*)::int4                AS samples
 * FROM public.time_series_data_partman AS tsd
 * WHERE tsd.time >= :fromTs
 *   AND tsd.time < :toTs
 * GROUP BY 1
 * ORDER BY 1
 * ```
 */
export const explainGranularYearlyPartitioned = new PreparedQuery<IExplainGranularYearlyPartitionedParams,IExplainGranularYearlyPartitionedResult>(explainGranularYearlyPartitionedIR);


