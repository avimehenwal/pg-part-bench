import fs from "fs";
import path from "path";
import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import { Client } from "pg";
import {
  explainHourlyAveragesPartitioned,
  explainHourlyAveragesUnpartitioned,
  getHourlyAveragesPartitioned,
  getHourlyAveragesUnpartitioned,
} from "./types/benchmark.repo.types";
import {
  getTablesInPublicSchema,
  getTimeBounds,
} from "./types/sample.repo.types";

function loadEnvFiles() {
  const cwd = process.cwd();
  const files: string[] = [".env.local"];
  if ((process.env.NODE_ENV || "development") === "production") {
    files.push(".env.production");
  }

  // Support workspace root .env.local as fallback (monorepo layout)
  const workspaceRootFp = path.resolve(__dirname, "../../../.env.local");
  const localFp = fs.existsSync(path.join(cwd, ".env.local"))
    ? path.join(cwd, ".env.local")
    : workspaceRootFp;

  if (!fs.existsSync(localFp)) {
    console.error(
      `Required environment file not found. Tried:\n  ${path.join(cwd, ".env.local")}\n  ${workspaceRootFp}\nCreate a .env.local file at the workspace root or package root and retry.`,
    );
    process.exit(1);
  }

  for (const file of files) {
    const fp = fs.existsSync(path.join(cwd, file))
      ? path.join(cwd, file)
      : path.resolve(__dirname, `../../../${file}`);

    if (fs.existsSync(fp)) {
      console.log(`Loading environment variables from ${fp}`);
      try {
        const parsed = dotenv.parse(fs.readFileSync(fp));
        for (const [key, value] of Object.entries(parsed)) {
          if (process.env[key] === undefined) {
            process.env[key] = value;
          }
        }
      } catch (err) {
        console.error(`Failed to load ${fp}: ${err}`);
        process.exit(1);
      }
    }
  }
}

loadEnvFiles();

const client = new Client({ connectionString: process.env.DATABASE_URL });
const app = express();
app.use(cors());

function avg(values: number[]) {
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

async function benchmarkRuns(params: {
  deviceId: number;
  fromTs: Date;
  toTs: Date;
  runs: number;
}) {
  const unpartitionedDurations: number[] = [];
  const partitionedDurations: number[] = [];

  for (let i = 0; i < params.runs; i += 1) {
    const startUnpartitioned = process.hrtime.bigint();
    await getHourlyAveragesUnpartitioned.run(params, client);
    const endUnpartitioned = process.hrtime.bigint();
    unpartitionedDurations.push(
      Number(endUnpartitioned - startUnpartitioned) / 1_000_000,
    );

    const startPartitioned = process.hrtime.bigint();
    await getHourlyAveragesPartitioned.run(params, client);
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
  const tables = await getTablesInPublicSchema.run(undefined, client);
  res.json({ ok: true, tables });
});

app.get("/api/benchmark", async (req, res) => {
  const deviceId = Number(req.query.deviceId ?? 1);
  const windowHours = Number(req.query.windowHours ?? 24);
  const runs = Number(req.query.runs ?? 5);

  const boundsRows = await getTimeBounds.run(undefined, client);
  const maxTime = boundsRows[0]?.max_time;
  const fallbackToTs = maxTime ? new Date(maxTime) : new Date("2026-01-07T00:00:00Z");
  const toTs = req.query.toTs
    ? new Date(req.query.toTs.toString())
    : fallbackToTs;
  const fromTs = new Date(toTs.getTime() - windowHours * 3600 * 1000);

  const queryParams = { deviceId, fromTs, toTs };
  const [unpartitionedAgg, partitionedAgg, unpartitionedPlan, partitionedPlan] =
    await Promise.all([
      getHourlyAveragesUnpartitioned.run(queryParams, client),
      getHourlyAveragesPartitioned.run(queryParams, client),
      explainHourlyAveragesUnpartitioned.run(queryParams, client),
      explainHourlyAveragesPartitioned.run(queryParams, client),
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
