"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTsDateByDeviceId = void 0;
/** Types generated for queries found in "src/queries/getTsDateByDeviceId.sql" */
const runtime_1 = require("@pgtyped/runtime");
const getTsDateByDeviceIdIR = { "usedParamSet": { "deviceId": true }, "params": [{ "name": "deviceId", "required": false, "transform": { "type": "scalar" }, "locs": [{ "a": 71, "b": 79 }] }], "statement": "SELECT tsd.* FROM public.time_series_data AS tsd WHERE tsd.device_id = :deviceId" };
/**
 * Query generated from SQL:
 * ```
 * SELECT tsd.* FROM public.time_series_data AS tsd WHERE tsd.device_id = :deviceId
 * ```
 */
exports.getTsDateByDeviceId = new runtime_1.PreparedQuery(getTsDateByDeviceIdIR);
//# sourceMappingURL=getTsDateByDeviceId.queries.js.map