/** Types generated for queries found in "src/queries/sample.repo.sql" */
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

const getAllTablesNamesInPublicSchemaIR: any = {"usedParamSet":{},"params":[],"statement":"SELECT table_name\nFROM information_schema.tables\nWHERE table_schema = 'public'\n  AND table_type = 'BASE TABLE'"};

/**
 * Query generated from SQL:
 * ```
 * SELECT table_name
 * FROM information_schema.tables
 * WHERE table_schema = 'public'
 *   AND table_type = 'BASE TABLE'
 * ```
 */
export const getAllTablesNamesInPublicSchema = new PreparedQuery<IGetAllTablesNamesInPublicSchemaParams,IGetAllTablesNamesInPublicSchemaResult>(getAllTablesNamesInPublicSchemaIR);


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

const getTsDateByDeviceIdIR: any = {"usedParamSet":{"deviceId":true},"params":[{"name":"deviceId","required":false,"transform":{"type":"scalar"},"locs":[{"a":71,"b":79}]}],"statement":"SELECT tsd.* FROM public.time_series_data AS tsd WHERE tsd.device_id = :deviceId"};

/**
 * Query generated from SQL:
 * ```
 * SELECT tsd.* FROM public.time_series_data AS tsd WHERE tsd.device_id = :deviceId
 * ```
 */
export const getTsDateByDeviceId = new PreparedQuery<IGetTsDateByDeviceIdParams,IGetTsDateByDeviceIdResult>(getTsDateByDeviceIdIR);


