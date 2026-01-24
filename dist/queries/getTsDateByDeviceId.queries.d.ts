/** Types generated for queries found in "src/queries/getTsDateByDeviceId.sql" */
import { PreparedQuery } from '@pgtyped/runtime';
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
