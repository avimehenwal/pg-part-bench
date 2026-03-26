/** Types generated for queries found in "src/queries/time_series_analysis.repo.sql" */
import { PreparedQuery } from '@pgtyped/runtime';
/** 'GetLatestReadingPerDevice' parameters type */
export type IGetLatestReadingPerDeviceParams = void;
/** 'GetLatestReadingPerDevice' return type */
export interface IGetLatestReadingPerDeviceResult {
    cpu_usage: string | null;
    device_id: number;
    status: string | null;
    temperature: string | null;
    time: Date;
}
/** 'GetLatestReadingPerDevice' query type */
export interface IGetLatestReadingPerDeviceQuery {
    params: IGetLatestReadingPerDeviceParams;
    result: IGetLatestReadingPerDeviceResult;
}
/**
 * Query generated from SQL:
 * ```
 * SELECT DISTINCT ON (tsd.device_id)
 *   tsd.device_id,
 *   tsd.time,
 *   tsd.cpu_usage,
 *   tsd.temperature,
 *   tsd.status
 * FROM public.time_series_data AS tsd
 * ORDER BY tsd.device_id, tsd.time DESC
 * ```
 */
export declare const getLatestReadingPerDevice: PreparedQuery<void, IGetLatestReadingPerDeviceResult>;
/** 'GetHourlyAveragesForDevice' parameters type */
export interface IGetHourlyAveragesForDeviceParams {
    deviceId?: number | null | void;
}
/** 'GetHourlyAveragesForDevice' return type */
export interface IGetHourlyAveragesForDeviceResult {
    avg_cpu_usage: number | null;
    avg_temperature: number | null;
    hour_bucket: Date | null;
    samples: number | null;
}
/** 'GetHourlyAveragesForDevice' query type */
export interface IGetHourlyAveragesForDeviceQuery {
    params: IGetHourlyAveragesForDeviceParams;
    result: IGetHourlyAveragesForDeviceResult;
}
/**
 * Query generated from SQL:
 * ```
 * SELECT
 *   date_trunc('hour', tsd.time) AS hour_bucket,
 *   avg(tsd.cpu_usage)::float8 AS avg_cpu_usage,
 *   avg(tsd.temperature)::float8 AS avg_temperature,
 *   count(*)::int4 AS samples
 * FROM public.time_series_data AS tsd
 * WHERE tsd.device_id = :deviceId
 * GROUP BY 1
 * ORDER BY 1
 * ```
 */
export declare const getHourlyAveragesForDevice: PreparedQuery<IGetHourlyAveragesForDeviceParams, IGetHourlyAveragesForDeviceResult>;
/** 'GetStatusCountsByDevice' parameters type */
export type IGetStatusCountsByDeviceParams = void;
/** 'GetStatusCountsByDevice' return type */
export interface IGetStatusCountsByDeviceResult {
    device_id: number;
    reading_count: number | null;
    status: string | null;
}
/** 'GetStatusCountsByDevice' query type */
export interface IGetStatusCountsByDeviceQuery {
    params: IGetStatusCountsByDeviceParams;
    result: IGetStatusCountsByDeviceResult;
}
/**
 * Query generated from SQL:
 * ```
 * SELECT
 *   tsd.device_id,
 *   tsd.status,
 *   count(*)::int4 AS reading_count
 * FROM public.time_series_data AS tsd
 * GROUP BY tsd.device_id, tsd.status
 * ORDER BY tsd.device_id, tsd.status
 * ```
 */
export declare const getStatusCountsByDevice: PreparedQuery<void, IGetStatusCountsByDeviceResult>;
