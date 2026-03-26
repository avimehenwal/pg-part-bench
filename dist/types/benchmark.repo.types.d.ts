/** Types generated for queries found in "src/queries/benchmark.repo.sql" */
import { PreparedQuery } from '@pgtyped/runtime';
export type DateOrString = Date | string;
export type Json = null | boolean | number | string | Json[] | {
    [key: string]: Json;
};
/** 'GetHourlyAveragesUnpartitioned' parameters type */
export interface IGetHourlyAveragesUnpartitionedParams {
    deviceId?: number | null | void;
    fromTs?: DateOrString | null | void;
    toTs?: DateOrString | null | void;
}
/** 'GetHourlyAveragesUnpartitioned' return type */
export interface IGetHourlyAveragesUnpartitionedResult {
    avg_cpu_usage: number | null;
    avg_temperature: number | null;
    hour_bucket: Date | null;
    samples: number | null;
}
/** 'GetHourlyAveragesUnpartitioned' query type */
export interface IGetHourlyAveragesUnpartitionedQuery {
    params: IGetHourlyAveragesUnpartitionedParams;
    result: IGetHourlyAveragesUnpartitionedResult;
}
/**
 * Query generated from SQL:
 * ```
 * WITH filtered AS (
 *   SELECT
 *     tsd.time,
 *     tsd.cpu_usage,
 *     tsd.temperature
 *   FROM public.time_series_data AS tsd
 *   WHERE tsd.device_id = :deviceId
 *     AND tsd.time >= :fromTs
 *     AND tsd.time < :toTs
 * )
 * SELECT
 *   date_trunc('hour', f.time) AS hour_bucket,
 *   avg(f.cpu_usage)::float8 AS avg_cpu_usage,
 *   avg(f.temperature)::float8 AS avg_temperature,
 *   count(*)::int4 AS samples
 * FROM filtered AS f
 * GROUP BY 1
 * ORDER BY 1
 * ```
 */
export declare const getHourlyAveragesUnpartitioned: PreparedQuery<IGetHourlyAveragesUnpartitionedParams, IGetHourlyAveragesUnpartitionedResult>;
/** 'GetHourlyAveragesPartitioned' parameters type */
export interface IGetHourlyAveragesPartitionedParams {
    deviceId?: number | null | void;
    fromTs?: DateOrString | null | void;
    toTs?: DateOrString | null | void;
}
/** 'GetHourlyAveragesPartitioned' return type */
export interface IGetHourlyAveragesPartitionedResult {
    avg_cpu_usage: number | null;
    avg_temperature: number | null;
    hour_bucket: Date | null;
    samples: number | null;
}
/** 'GetHourlyAveragesPartitioned' query type */
export interface IGetHourlyAveragesPartitionedQuery {
    params: IGetHourlyAveragesPartitionedParams;
    result: IGetHourlyAveragesPartitionedResult;
}
/**
 * Query generated from SQL:
 * ```
 * WITH filtered AS (
 *   SELECT
 *     tsd.time,
 *     tsd.cpu_usage,
 *     tsd.temperature
 *   FROM public.time_series_data_partman AS tsd
 *   WHERE tsd.device_id = :deviceId
 *     AND tsd.time >= :fromTs
 *     AND tsd.time < :toTs
 * )
 * SELECT
 *   date_trunc('hour', f.time) AS hour_bucket,
 *   avg(f.cpu_usage)::float8 AS avg_cpu_usage,
 *   avg(f.temperature)::float8 AS avg_temperature,
 *   count(*)::int4 AS samples
 * FROM filtered AS f
 * GROUP BY 1
 * ORDER BY 1
 * ```
 */
export declare const getHourlyAveragesPartitioned: PreparedQuery<IGetHourlyAveragesPartitionedParams, IGetHourlyAveragesPartitionedResult>;
/** 'ExplainHourlyAveragesUnpartitioned' parameters type */
export interface IExplainHourlyAveragesUnpartitionedParams {
    deviceId?: number | null | void;
    fromTs?: DateOrString | null | void;
    toTs?: DateOrString | null | void;
}
/** 'ExplainHourlyAveragesUnpartitioned' return type */
export interface IExplainHourlyAveragesUnpartitionedResult {
    "QUERY PLAN": Json | null;
}
/** 'ExplainHourlyAveragesUnpartitioned' query type */
export interface IExplainHourlyAveragesUnpartitionedQuery {
    params: IExplainHourlyAveragesUnpartitionedParams;
    result: IExplainHourlyAveragesUnpartitionedResult;
}
/**
 * Query generated from SQL:
 * ```
 * EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)
 * WITH filtered AS (
 *   SELECT
 *     tsd.time,
 *     tsd.cpu_usage,
 *     tsd.temperature
 *   FROM public.time_series_data AS tsd
 *   WHERE tsd.device_id = :deviceId
 *     AND tsd.time >= :fromTs
 *     AND tsd.time < :toTs
 * )
 * SELECT
 *   date_trunc('hour', f.time) AS hour_bucket,
 *   avg(f.cpu_usage)::float8 AS avg_cpu_usage,
 *   avg(f.temperature)::float8 AS avg_temperature,
 *   count(*)::int4 AS samples
 * FROM filtered AS f
 * GROUP BY 1
 * ORDER BY 1
 * ```
 */
export declare const explainHourlyAveragesUnpartitioned: PreparedQuery<IExplainHourlyAveragesUnpartitionedParams, IExplainHourlyAveragesUnpartitionedResult>;
/** 'ExplainHourlyAveragesPartitioned' parameters type */
export interface IExplainHourlyAveragesPartitionedParams {
    deviceId?: number | null | void;
    fromTs?: DateOrString | null | void;
    toTs?: DateOrString | null | void;
}
/** 'ExplainHourlyAveragesPartitioned' return type */
export interface IExplainHourlyAveragesPartitionedResult {
    "QUERY PLAN": Json | null;
}
/** 'ExplainHourlyAveragesPartitioned' query type */
export interface IExplainHourlyAveragesPartitionedQuery {
    params: IExplainHourlyAveragesPartitionedParams;
    result: IExplainHourlyAveragesPartitionedResult;
}
/**
 * Query generated from SQL:
 * ```
 * EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)
 * WITH filtered AS (
 *   SELECT
 *     tsd.time,
 *     tsd.cpu_usage,
 *     tsd.temperature
 *   FROM public.time_series_data_partman AS tsd
 *   WHERE tsd.device_id = :deviceId
 *     AND tsd.time >= :fromTs
 *     AND tsd.time < :toTs
 * )
 * SELECT
 *   date_trunc('hour', f.time) AS hour_bucket,
 *   avg(f.cpu_usage)::float8 AS avg_cpu_usage,
 *   avg(f.temperature)::float8 AS avg_temperature,
 *   count(*)::int4 AS samples
 * FROM filtered AS f
 * GROUP BY 1
 * ORDER BY 1
 * ```
 */
export declare const explainHourlyAveragesPartitioned: PreparedQuery<IExplainHourlyAveragesPartitionedParams, IExplainHourlyAveragesPartitionedResult>;
