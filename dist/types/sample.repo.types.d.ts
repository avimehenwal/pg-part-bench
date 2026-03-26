/** Types generated for queries found in "src/queries/sample.repo.sql" */
import { PreparedQuery } from '@pgtyped/runtime';
/** 'GetTablesInPublicSchema' parameters type */
export type IGetTablesInPublicSchemaParams = void;
/** 'GetTablesInPublicSchema' return type */
export interface IGetTablesInPublicSchemaResult {
    table_name: string | null;
    table_schema: string | null;
}
/** 'GetTablesInPublicSchema' query type */
export interface IGetTablesInPublicSchemaQuery {
    params: IGetTablesInPublicSchemaParams;
    result: IGetTablesInPublicSchemaResult;
}
/**
 * Query generated from SQL:
 * ```
 * SELECT table_schema, table_name
 * FROM information_schema.tables
 * WHERE table_schema = 'public'
 *   AND table_type = 'BASE TABLE'
 * ```
 */
export declare const getTablesInPublicSchema: PreparedQuery<void, IGetTablesInPublicSchemaResult>;
/** 'GetTsDateByDeviceId' parameters type */
export interface IGetTsDateByDeviceIdParams {
    deviceId?: number | null | void;
}
/** 'GetTsDateByDeviceId' return type */
export interface IGetTsDateByDeviceIdResult {
    cpu_usage: string | null;
    device_id: number;
    status: string | null;
    temperature: string | null;
    time: Date;
}
/** 'GetTsDateByDeviceId' query type */
export interface IGetTsDateByDeviceIdQuery {
    params: IGetTsDateByDeviceIdParams;
    result: IGetTsDateByDeviceIdResult;
}
/**
 * Query generated from SQL:
 * ```
 * SELECT tsd.*
 * FROM public.time_series_data AS tsd
 * WHERE tsd.device_id = :deviceId
 * ORDER BY tsd.time
 * ```
 */
export declare const getTsDateByDeviceId: PreparedQuery<IGetTsDateByDeviceIdParams, IGetTsDateByDeviceIdResult>;
/** 'GetTimeBounds' parameters type */
export type IGetTimeBoundsParams = void;
/** 'GetTimeBounds' return type */
export interface IGetTimeBoundsResult {
    max_time: Date | null;
    min_time: Date | null;
}
/** 'GetTimeBounds' query type */
export interface IGetTimeBoundsQuery {
    params: IGetTimeBoundsParams;
    result: IGetTimeBoundsResult;
}
/**
 * Query generated from SQL:
 * ```
 * WITH bounds AS (
 *   SELECT
 *     min(tsd.time) AS min_time,
 *     max(tsd.time) AS max_time
 *   FROM public.time_series_data AS tsd
 * )
 * SELECT
 *   bounds.min_time,
 *   bounds.max_time
 * FROM bounds
 * ```
 */
export declare const getTimeBounds: PreparedQuery<void, IGetTimeBoundsResult>;
