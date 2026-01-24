/** Types generated for queries found in "src/queries/sample.sql" */
import { PreparedQuery } from '@pgtyped/runtime';
/** 'GetAllTablesNamesInPublicSchema' parameters type */
export type IGetAllTablesNamesInPublicSchemaParams = void;
/** 'GetAllTablesNamesInPublicSchema' return type */
export interface IGetAllTablesNamesInPublicSchemaResult {
    table_name: string | null;
}
/** 'GetAllTablesNamesInPublicSchema' query type */
export interface IGetAllTablesNamesInPublicSchemaQuery {
    params: IGetAllTablesNamesInPublicSchemaParams;
    result: IGetAllTablesNamesInPublicSchemaResult;
}
/**
 * Query generated from SQL:
 * ```
 * SELECT table_name
 * FROM information_schema.tables
 * WHERE table_schema = 'public'
 *   AND table_type = 'BASE TABLE'
 * ```
 */
export declare const getAllTablesNamesInPublicSchema: PreparedQuery<void, IGetAllTablesNamesInPublicSchemaResult>;
/** 'GetTsDateByDeviceId' parameters type */
export interface IGetTsDateByDeviceIdParams {
    deviceId?: number | null | void;
}
/** 'GetTsDateByDeviceId' return type */
export interface IGetTsDateByDeviceIdResult {
    cpu_usage: number | null;
    device_id: number;
    status: string | null;
    temperature: number | null;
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
 * SELECT tsd.* FROM public.time_series_data AS tsd WHERE tsd.device_id = :deviceId
 * ```
 */
export declare const getTsDateByDeviceId: PreparedQuery<IGetTsDateByDeviceIdParams, IGetTsDateByDeviceIdResult>;
