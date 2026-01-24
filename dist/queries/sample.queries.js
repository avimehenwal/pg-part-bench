"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTsDateByDeviceId = exports.getAllTablesNamesInPublicSchema = void 0;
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
const getTsDateByDeviceIdIR = { "usedParamSet": { "deviceId": true }, "params": [{ "name": "deviceId", "required": false, "transform": { "type": "scalar" }, "locs": [{ "a": 71, "b": 79 }] }], "statement": "SELECT tsd.* FROM public.time_series_data AS tsd WHERE tsd.device_id = :deviceId" };
/**
 * Query generated from SQL:
 * ```
 * SELECT tsd.* FROM public.time_series_data AS tsd WHERE tsd.device_id = :deviceId
 * ```
 */
exports.getTsDateByDeviceId = new runtime_1.PreparedQuery(getTsDateByDeviceIdIR);
//# sourceMappingURL=sample.queries.js.map