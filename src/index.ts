import fs from "fs";
import path from "path";
import dotenv from "dotenv";
import { Client } from "pg";
import {
  getTablesInDemoSchemas,
  getTsDateByDeviceId,
} from "./types/sample.repo.types";
import {
  getHourlyAveragesForDevice,
  getLatestReadingPerDevice,
  getStatusCountsByDevice,
} from "./types/time_series_analysis.repo.types";
import {
  getOrderCountByRegion,
  getTopSuppliersByRevenue,
  getTpchRevenueByMarketSegment,
} from "./types/tpch.repo.types";

function loadEnvFiles() {
  const cwd = process.cwd();
  const files: string[] = [".env.local"];
  if ((process.env.NODE_ENV || "development") === "production") {
    files.push(".env.production");
  }

  // Ensure required local env file exists before proceeding
  const localFp = path.join(cwd, ".env.local");
  if (!fs.existsSync(localFp)) {
    console.error(
      `Required environment file not found: ${localFp}\nCreate a .env.local file and retry.`,
    );
    process.exit(1);
  }

  for (const file of files) {
    const fp = path.join(cwd, file);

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

export const client = new Client({ connectionString: process.env.DATABASE_URL });

function printSection(title: string) {
  console.log(`\n=== ${title} ===`);
}

async function main() {
  await client.connect();

  try {
    const tables = await getTablesInDemoSchemas.run(undefined, client);
    printSection("Demo Tables");
    console.table(tables);

    const rows = await getTsDateByDeviceId.run({ deviceId: 1 }, client);
    printSection("Raw Time Series Rows For Device 1");
    console.table(rows);

    const latestReadings = await getLatestReadingPerDevice.run(undefined, client);
    printSection("Latest Reading Per Device");
    console.table(latestReadings);

    const hourlyAverages = await getHourlyAveragesForDevice.run(
      { deviceId: 1 },
      client,
    );
    printSection("Hourly Average Metrics For Device 1");
    console.table(hourlyAverages);

    const statusCounts = await getStatusCountsByDevice.run(undefined, client);
    printSection("Status Counts By Device");
    console.table(statusCounts);

    const revenueBySegment = await getTpchRevenueByMarketSegment.run(
      undefined,
      client,
    );
    printSection("TPC-H Revenue By Market Segment");
    console.table(revenueBySegment);

    const orderCountByRegion = await getOrderCountByRegion.run(undefined, client);
    printSection("TPC-H Orders By Region");
    console.table(orderCountByRegion);

    const topSuppliers = await getTopSuppliersByRevenue.run({ limit: 5 }, client);
    printSection("TPC-H Top Suppliers By Revenue");
    console.table(topSuppliers);
  } finally {
    await client.end();
  }
}

main().catch((error) => {
  console.error("Demo execution failed:", error);
  process.exit(1);
});
