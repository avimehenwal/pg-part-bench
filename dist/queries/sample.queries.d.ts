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
