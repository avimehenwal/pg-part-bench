"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getStatusCountsByDevice = exports.getHourlyAveragesForDevice = exports.getLatestReadingPerDevice = void 0;
/** Types generated for queries found in "src/queries/time_series_analysis.repo.sql" */
const runtime_1 = require("@pgtyped/runtime");
const getLatestReadingPerDeviceIR = { "usedParamSet": {}, "params": [], "statement": "SELECT DISTINCT ON (tsd.device_id)\n  tsd.device_id,\n  tsd.time,\n  tsd.cpu_usage,\n  tsd.temperature,\n  tsd.status\nFROM public.time_series_data AS tsd\nORDER BY tsd.device_id, tsd.time DESC" };
/**
 * Query generated from SQL:
 * ```
 * SELECT DISTINCT ON (tsd.device_id)
 *   tsd.device_id,
 *   tsd.time,
 *   tsd.cpu_usage,
 *   tsd.temperature,
 *   tsd.status
 * FROM public.time_series_data AS tsd
 * ORDER BY tsd.device_id, tsd.time DESC
 * ```
 */
exports.getLatestReadingPerDevice = new runtime_1.PreparedQuery(getLatestReadingPerDeviceIR);
const getHourlyAveragesForDeviceIR = { "usedParamSet": { "deviceId": true }, "params": [{ "name": "deviceId", "required": false, "transform": { "type": "scalar" }, "locs": [{ "a": 238, "b": 246 }] }], "statement": "SELECT\n  date_trunc('hour', tsd.time) AS hour_bucket,\n  avg(tsd.cpu_usage)::float8 AS avg_cpu_usage,\n  avg(tsd.temperature)::float8 AS avg_temperature,\n  count(*)::int4 AS samples\nFROM public.time_series_data AS tsd\nWHERE tsd.device_id = :deviceId\nGROUP BY 1\nORDER BY 1" };
/**
 * Query generated from SQL:
 * ```
 * SELECT
 *   date_trunc('hour', tsd.time) AS hour_bucket,
 *   avg(tsd.cpu_usage)::float8 AS avg_cpu_usage,
 *   avg(tsd.temperature)::float8 AS avg_temperature,
 *   count(*)::int4 AS samples
 * FROM public.time_series_data AS tsd
 * WHERE tsd.device_id = :deviceId
 * GROUP BY 1
 * ORDER BY 1
 * ```
 */
exports.getHourlyAveragesForDevice = new runtime_1.PreparedQuery(getHourlyAveragesForDeviceIR);
const getStatusCountsByDeviceIR = { "usedParamSet": {}, "params": [], "statement": "SELECT\n  tsd.device_id,\n  tsd.status,\n  count(*)::int4 AS reading_count\nFROM public.time_series_data AS tsd\nGROUP BY tsd.device_id, tsd.status\nORDER BY tsd.device_id, tsd.status" };
/**
 * Query generated from SQL:
 * ```
 * SELECT
 *   tsd.device_id,
 *   tsd.status,
 *   count(*)::int4 AS reading_count
 * FROM public.time_series_data AS tsd
 * GROUP BY tsd.device_id, tsd.status
 * ORDER BY tsd.device_id, tsd.status
 * ```
 */
exports.getStatusCountsByDevice = new runtime_1.PreparedQuery(getStatusCountsByDeviceIR);
//# sourceMappingURL=time_series_analysis.repo.types.js.map