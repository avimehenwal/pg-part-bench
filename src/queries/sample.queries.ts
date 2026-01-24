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


