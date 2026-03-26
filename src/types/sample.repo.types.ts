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

const getTablesInPublicSchemaIR: any = {"usedParamSet":{},"params":[],"statement":"SELECT table_schema, table_name\nFROM information_schema.tables\nWHERE table_schema = 'public'\n  AND table_type = 'BASE TABLE'"};

/**
 * Query generated from SQL:
 * ```
 * SELECT table_schema, table_name
 * FROM information_schema.tables
 * WHERE table_schema = 'public'
 *   AND table_type = 'BASE TABLE'
 * ```
 */
export const getTablesInPublicSchema = new PreparedQuery<IGetTablesInPublicSchemaParams,IGetTablesInPublicSchemaResult>(getTablesInPublicSchemaIR);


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

const getTsDateByDeviceIdIR: any = {"usedParamSet":{"deviceId":true},"params":[{"name":"deviceId","required":false,"transform":{"type":"scalar"},"locs":[{"a":71,"b":79}]}],"statement":"SELECT tsd.*\nFROM public.time_series_data AS tsd\nWHERE tsd.device_id = :deviceId\nORDER BY tsd.time"};

/**
 * Query generated from SQL:
 * ```
 * SELECT tsd.*
 * FROM public.time_series_data AS tsd
 * WHERE tsd.device_id = :deviceId
 * ORDER BY tsd.time
 * ```
 */
export const getTsDateByDeviceId = new PreparedQuery<IGetTsDateByDeviceIdParams,IGetTsDateByDeviceIdResult>(getTsDateByDeviceIdIR);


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

const getTimeBoundsIR: any = {"usedParamSet":{},"params":[],"statement":"WITH bounds AS (\n  SELECT\n    min(tsd.time) AS min_time,\n    max(tsd.time) AS max_time\n  FROM public.time_series_data AS tsd\n)\nSELECT\n  bounds.min_time,\n  bounds.max_time\nFROM bounds"};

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
export const getTimeBounds = new PreparedQuery<IGetTimeBoundsParams,IGetTimeBoundsResult>(getTimeBoundsIR);


