"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllTablesNamesInPublicSchema = void 0;
/** Types generated for queries found in "src/queries/sample.sql" */
const runtime_1 = require("@pgtyped/runtime");
const getAllTablesNamesInPublicSchemaIR = { "usedParamSet": {}, "params": [], "statement": "SELECT table_name\nFROM information_schema.tables\nWHERE table_schema = 'public'\n  AND table_type = 'BASE TABLE'" };
/**
 * Query generated from SQL:
 * ```
 * SELECT table_name
 * FROM information_schema.tables
 * WHERE table_schema = 'public'
 *   AND table_type = 'BASE TABLE'
 * ```
 */
exports.getAllTablesNamesInPublicSchema = new runtime_1.PreparedQuery(getAllTablesNamesInPublicSchemaIR);
//# sourceMappingURL=sample.queries.js.map