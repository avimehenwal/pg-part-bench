/** Types generated for queries found in "src/queries/sample.repo.sql" */
import { PreparedQuery } from '@pgtyped/runtime';

/** 'GetTablesInDemoSchemas' parameters type */
export type IGetTablesInDemoSchemasParams = void;

/** 'GetTablesInDemoSchemas' return type */
export interface IGetTablesInDemoSchemasResult {
  table_name: string | null;
  table_schema: string | null;
}

/** 'GetTablesInDemoSchemas' query type */
export interface IGetTablesInDemoSchemasQuery {
  params: IGetTablesInDemoSchemasParams;
  result: IGetTablesInDemoSchemasResult;
}

const getTablesInDemoSchemasIR: any = {"usedParamSet":{},"params":[],"statement":"SELECT table_schema, table_name\nFROM information_schema.tables\nWHERE table_schema IN ('public', 'tpch')\n  AND table_type = 'BASE TABLE'"};

/**
 * Query generated from SQL:
 * ```
 * SELECT table_schema, table_name
 * FROM information_schema.tables
 * WHERE table_schema IN ('public', 'tpch')
 *   AND table_type = 'BASE TABLE'
 * ```
 */
export const getTablesInDemoSchemas = new PreparedQuery<IGetTablesInDemoSchemasParams,IGetTablesInDemoSchemasResult>(getTablesInDemoSchemasIR);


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


