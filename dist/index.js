"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const dotenv_1 = __importDefault(require("dotenv"));
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const pg_1 = require("pg");
const benchmark_repo_types_1 = require("./types/benchmark.repo.types");
const sample_repo_types_1 = require("./types/sample.repo.types");
function loadEnvFiles() {
    const cwd = process.cwd();
    const files = [".env.local"];
    if ((process.env.NODE_ENV || "development") === "production") {
        files.push(".env.production");
    }
    // Ensure required local env file exists before proceeding
    const localFp = path_1.default.join(cwd, ".env.local");
    if (!fs_1.default.existsSync(localFp)) {
        console.error(`Required environment file not found: ${localFp}\nCreate a .env.local file and retry.`);
        process.exit(1);
    }
    for (const file of files) {
        const fp = path_1.default.join(cwd, file);
        if (fs_1.default.existsSync(fp)) {
            console.log(`Loading environment variables from ${fp}`);
            try {
                const parsed = dotenv_1.default.parse(fs_1.default.readFileSync(fp));
                for (const [key, value] of Object.entries(parsed)) {
                    if (process.env[key] === undefined) {
                        process.env[key] = value;
                    }
                }
            }
            catch (err) {
                console.error(`Failed to load ${fp}: ${err}`);
                process.exit(1);
            }
        }
    }
}
loadEnvFiles();
const client = new pg_1.Client({ connectionString: process.env.DATABASE_URL });
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
function avg(values) {
    return values.reduce((sum, value) => sum + value, 0) / values.length;
}
async function benchmarkRuns(params) {
    const unpartitionedDurations = [];
    const partitionedDurations = [];
    for (let i = 0; i < params.runs; i += 1) {
        const startUnpartitioned = process.hrtime.bigint();
        await benchmark_repo_types_1.getHourlyAveragesUnpartitioned.run(params, client);
        const endUnpartitioned = process.hrtime.bigint();
        unpartitionedDurations.push(Number(endUnpartitioned - startUnpartitioned) / 1_000_000);
        const startPartitioned = process.hrtime.bigint();
        await benchmark_repo_types_1.getHourlyAveragesPartitioned.run(params, client);
        const endPartitioned = process.hrtime.bigint();
        partitionedDurations.push(Number(endPartitioned - startPartitioned) / 1_000_000);
    }
    return {
        unpartitionedDurations,
        partitionedDurations,
        unpartitionedAverageMs: avg(unpartitionedDurations),
        partitionedAverageMs: avg(partitionedDurations),
    };
}
app.get("/api/health", async (_req, res) => {
    const tables = await sample_repo_types_1.getTablesInPublicSchema.run(undefined, client);
    res.json({ ok: true, tables });
});
app.get("/api/benchmark", async (req, res) => {
    const deviceId = Number(req.query.deviceId ?? 1);
    const windowHours = Number(req.query.windowHours ?? 24);
    const runs = Number(req.query.runs ?? 5);
    const boundsRows = await sample_repo_types_1.getTimeBounds.run(undefined, client);
    const maxTime = boundsRows[0]?.max_time;
    const fallbackToTs = maxTime ? new Date(maxTime) : new Date("2026-01-07T00:00:00Z");
    const toTs = req.query.toTs
        ? new Date(req.query.toTs.toString())
        : fallbackToTs;
    const fromTs = new Date(toTs.getTime() - windowHours * 3600 * 1000);
    const queryParams = { deviceId, fromTs, toTs };
    const [unpartitionedAgg, partitionedAgg, unpartitionedPlan, partitionedPlan] = await Promise.all([
        benchmark_repo_types_1.getHourlyAveragesUnpartitioned.run(queryParams, client),
        benchmark_repo_types_1.getHourlyAveragesPartitioned.run(queryParams, client),
        benchmark_repo_types_1.explainHourlyAveragesUnpartitioned.run(queryParams, client),
        benchmark_repo_types_1.explainHourlyAveragesPartitioned.run(queryParams, client),
    ]);
    const benchmark = await benchmarkRuns({
        deviceId,
        fromTs,
        toTs,
        runs,
    });
    res.json({
        request: {
            deviceId,
            fromTs,
            toTs,
            runs,
            windowHours,
        },
        benchmark,
        chartData: {
            unpartitionedAgg,
            partitionedAgg,
        },
        queryPlan: {
            unpartitionedPlan,
            partitionedPlan,
        },
    });
});
async function main() {
    await client.connect();
    const port = Number(process.env.API_PORT ?? 4000);
    app.listen(port, () => {
        console.log(`Benchmark API listening on port ${port}`);
    });
}
main().catch((error) => {
    console.error("API startup failed:", error);
    process.exit(1);
});
//# sourceMappingURL=index.js.map