"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTimeBounds = exports.getTsDateByDeviceId = exports.getTablesInPublicSchema = void 0;
/** Types generated for queries found in "src/queries/sample.repo.sql" */
const runtime_1 = require("@pgtyped/runtime");
const getTablesInPublicSchemaIR = { "usedParamSet": {}, "params": [], "statement": "SELECT table_schema, table_name\nFROM information_schema.tables\nWHERE table_schema = 'public'\n  AND table_type = 'BASE TABLE'" };
/**
 * Query generated from SQL:
 * ```
 * SELECT table_schema, table_name
 * FROM information_schema.tables
 * WHERE table_schema = 'public'
 *   AND table_type = 'BASE TABLE'
 * ```
 */
exports.getTablesInPublicSchema = new runtime_1.PreparedQuery(getTablesInPublicSchemaIR);
const getTsDateByDeviceIdIR = { "usedParamSet": { "deviceId": true }, "params": [{ "name": "deviceId", "required": false, "transform": { "type": "scalar" }, "locs": [{ "a": 71, "b": 79 }] }], "statement": "SELECT tsd.*\nFROM public.time_series_data AS tsd\nWHERE tsd.device_id = :deviceId\nORDER BY tsd.time" };
/**
 * Query generated from SQL:
 * ```
 * SELECT tsd.*
 * FROM public.time_series_data AS tsd
 * WHERE tsd.device_id = :deviceId
 * ORDER BY tsd.time
 * ```
 */
exports.getTsDateByDeviceId = new runtime_1.PreparedQuery(getTsDateByDeviceIdIR);
const getTimeBoundsIR = { "usedParamSet": {}, "params": [], "statement": "WITH bounds AS (\n  SELECT\n    min(tsd.time) AS min_time,\n    max(tsd.time) AS max_time\n  FROM public.time_series_data AS tsd\n)\nSELECT\n  bounds.min_time,\n  bounds.max_time\nFROM bounds" };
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
exports.getTimeBounds = new runtime_1.PreparedQuery(getTimeBoundsIR);
//# sourceMappingURL=sample.repo.types.js.map