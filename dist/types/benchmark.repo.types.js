"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.explainHourlyAveragesPartitioned = exports.explainHourlyAveragesUnpartitioned = exports.getHourlyAveragesPartitioned = exports.getHourlyAveragesUnpartitioned = void 0;
/** Types generated for queries found in "src/queries/benchmark.repo.sql" */
const runtime_1 = require("@pgtyped/runtime");
const getHourlyAveragesUnpartitionedIR = { "usedParamSet": { "deviceId": true, "fromTs": true, "toTs": true }, "params": [{ "name": "deviceId", "required": false, "transform": { "type": "scalar" }, "locs": [{ "a": 143, "b": 151 }] }, { "name": "fromTs", "required": false, "transform": { "type": "scalar" }, "locs": [{ "a": 173, "b": 179 }] }, { "name": "toTs", "required": false, "transform": { "type": "scalar" }, "locs": [{ "a": 200, "b": 204 }] }], "statement": "WITH filtered AS (\n  SELECT\n    tsd.time,\n    tsd.cpu_usage,\n    tsd.temperature\n  FROM public.time_series_data AS tsd\n  WHERE tsd.device_id = :deviceId\n    AND tsd.time >= :fromTs\n    AND tsd.time < :toTs\n)\nSELECT\n  date_trunc('hour', f.time) AS hour_bucket,\n  avg(f.cpu_usage)::float8 AS avg_cpu_usage,\n  avg(f.temperature)::float8 AS avg_temperature,\n  count(*)::int4 AS samples\nFROM filtered AS f\nGROUP BY 1\nORDER BY 1" };
/**
 * Query generated from SQL:
 * ```
 * WITH filtered AS (
 *   SELECT
 *     tsd.time,
 *     tsd.cpu_usage,
 *     tsd.temperature
 *   FROM public.time_series_data AS tsd
 *   WHERE tsd.device_id = :deviceId
 *     AND tsd.time >= :fromTs
 *     AND tsd.time < :toTs
 * )
 * SELECT
 *   date_trunc('hour', f.time) AS hour_bucket,
 *   avg(f.cpu_usage)::float8 AS avg_cpu_usage,
 *   avg(f.temperature)::float8 AS avg_temperature,
 *   count(*)::int4 AS samples
 * FROM filtered AS f
 * GROUP BY 1
 * ORDER BY 1
 * ```
 */
exports.getHourlyAveragesUnpartitioned = new runtime_1.PreparedQuery(getHourlyAveragesUnpartitionedIR);
const getHourlyAveragesPartitionedIR = { "usedParamSet": { "deviceId": true, "fromTs": true, "toTs": true }, "params": [{ "name": "deviceId", "required": false, "transform": { "type": "scalar" }, "locs": [{ "a": 151, "b": 159 }] }, { "name": "fromTs", "required": false, "transform": { "type": "scalar" }, "locs": [{ "a": 181, "b": 187 }] }, { "name": "toTs", "required": false, "transform": { "type": "scalar" }, "locs": [{ "a": 208, "b": 212 }] }], "statement": "WITH filtered AS (\n  SELECT\n    tsd.time,\n    tsd.cpu_usage,\n    tsd.temperature\n  FROM public.time_series_data_partman AS tsd\n  WHERE tsd.device_id = :deviceId\n    AND tsd.time >= :fromTs\n    AND tsd.time < :toTs\n)\nSELECT\n  date_trunc('hour', f.time) AS hour_bucket,\n  avg(f.cpu_usage)::float8 AS avg_cpu_usage,\n  avg(f.temperature)::float8 AS avg_temperature,\n  count(*)::int4 AS samples\nFROM filtered AS f\nGROUP BY 1\nORDER BY 1" };
/**
 * Query generated from SQL:
 * ```
 * WITH filtered AS (
 *   SELECT
 *     tsd.time,
 *     tsd.cpu_usage,
 *     tsd.temperature
 *   FROM public.time_series_data_partman AS tsd
 *   WHERE tsd.device_id = :deviceId
 *     AND tsd.time >= :fromTs
 *     AND tsd.time < :toTs
 * )
 * SELECT
 *   date_trunc('hour', f.time) AS hour_bucket,
 *   avg(f.cpu_usage)::float8 AS avg_cpu_usage,
 *   avg(f.temperature)::float8 AS avg_temperature,
 *   count(*)::int4 AS samples
 * FROM filtered AS f
 * GROUP BY 1
 * ORDER BY 1
 * ```
 */
exports.getHourlyAveragesPartitioned = new runtime_1.PreparedQuery(getHourlyAveragesPartitionedIR);
const explainHourlyAveragesUnpartitionedIR = { "usedParamSet": { "deviceId": true, "fromTs": true, "toTs": true }, "params": [{ "name": "deviceId", "required": false, "transform": { "type": "scalar" }, "locs": [{ "a": 183, "b": 191 }] }, { "name": "fromTs", "required": false, "transform": { "type": "scalar" }, "locs": [{ "a": 213, "b": 219 }] }, { "name": "toTs", "required": false, "transform": { "type": "scalar" }, "locs": [{ "a": 240, "b": 244 }] }], "statement": "EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)\nWITH filtered AS (\n  SELECT\n    tsd.time,\n    tsd.cpu_usage,\n    tsd.temperature\n  FROM public.time_series_data AS tsd\n  WHERE tsd.device_id = :deviceId\n    AND tsd.time >= :fromTs\n    AND tsd.time < :toTs\n)\nSELECT\n  date_trunc('hour', f.time) AS hour_bucket,\n  avg(f.cpu_usage)::float8 AS avg_cpu_usage,\n  avg(f.temperature)::float8 AS avg_temperature,\n  count(*)::int4 AS samples\nFROM filtered AS f\nGROUP BY 1\nORDER BY 1" };
/**
 * Query generated from SQL:
 * ```
 * EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)
 * WITH filtered AS (
 *   SELECT
 *     tsd.time,
 *     tsd.cpu_usage,
 *     tsd.temperature
 *   FROM public.time_series_data AS tsd
 *   WHERE tsd.device_id = :deviceId
 *     AND tsd.time >= :fromTs
 *     AND tsd.time < :toTs
 * )
 * SELECT
 *   date_trunc('hour', f.time) AS hour_bucket,
 *   avg(f.cpu_usage)::float8 AS avg_cpu_usage,
 *   avg(f.temperature)::float8 AS avg_temperature,
 *   count(*)::int4 AS samples
 * FROM filtered AS f
 * GROUP BY 1
 * ORDER BY 1
 * ```
 */
exports.explainHourlyAveragesUnpartitioned = new runtime_1.PreparedQuery(explainHourlyAveragesUnpartitionedIR);
const explainHourlyAveragesPartitionedIR = { "usedParamSet": { "deviceId": true, "fromTs": true, "toTs": true }, "params": [{ "name": "deviceId", "required": false, "transform": { "type": "scalar" }, "locs": [{ "a": 191, "b": 199 }] }, { "name": "fromTs", "required": false, "transform": { "type": "scalar" }, "locs": [{ "a": 221, "b": 227 }] }, { "name": "toTs", "required": false, "transform": { "type": "scalar" }, "locs": [{ "a": 248, "b": 252 }] }], "statement": "EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)\nWITH filtered AS (\n  SELECT\n    tsd.time,\n    tsd.cpu_usage,\n    tsd.temperature\n  FROM public.time_series_data_partman AS tsd\n  WHERE tsd.device_id = :deviceId\n    AND tsd.time >= :fromTs\n    AND tsd.time < :toTs\n)\nSELECT\n  date_trunc('hour', f.time) AS hour_bucket,\n  avg(f.cpu_usage)::float8 AS avg_cpu_usage,\n  avg(f.temperature)::float8 AS avg_temperature,\n  count(*)::int4 AS samples\nFROM filtered AS f\nGROUP BY 1\nORDER BY 1" };
/**
 * Query generated from SQL:
 * ```
 * EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)
 * WITH filtered AS (
 *   SELECT
 *     tsd.time,
 *     tsd.cpu_usage,
 *     tsd.temperature
 *   FROM public.time_series_data_partman AS tsd
 *   WHERE tsd.device_id = :deviceId
 *     AND tsd.time >= :fromTs
 *     AND tsd.time < :toTs
 * )
 * SELECT
 *   date_trunc('hour', f.time) AS hour_bucket,
 *   avg(f.cpu_usage)::float8 AS avg_cpu_usage,
 *   avg(f.temperature)::float8 AS avg_temperature,
 *   count(*)::int4 AS samples
 * FROM filtered AS f
 * GROUP BY 1
 * ORDER BY 1
 * ```
 */
exports.explainHourlyAveragesPartitioned = new runtime_1.PreparedQuery(explainHourlyAveragesPartitionedIR);
//# sourceMappingURL=benchmark.repo.types.js.map