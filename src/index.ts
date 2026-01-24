import fs from "fs";
import path from "path";
import dotenv from "dotenv";
import { Client } from "pg";
import {
  getAllTablesNamesInPublicSchema,
  getTsDateByDeviceId,
} from "./types/sample.repo.types";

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
        Object.assign(process.env, parsed);
      } catch (err) {
        console.error(`Failed to load ${fp}: ${err}`);
        process.exit(1);
      }
    }
  }
}

loadEnvFiles();

export const client = new Client({
  host: process.env.PGHOST || process.env.DB_HOST || "localhost",
  user:
    process.env.PGUSER ||
    process.env.DB_USER ||
    process.env.DB_USERNAME ||
    "avi",
  database:
    process.env.PGDATABASE ||
    process.env.DB_NAME ||
    process.env.DB_DATABASE ||
    "avi",
  // password: process.env.PGPASSWORD || process.env.DB_PASSWORD || undefined,
  port: process.env.PGPORT ? Number(process.env.PGPORT) : undefined,
});

async function main() {
  await client.connect();

  const tables = await getAllTablesNamesInPublicSchema.run(undefined, client);
  // console.dir(tables, { depth: null });
  console.log(`Table name: ${tables[0].table_name}`);

  const rows = await getTsDateByDeviceId.run({ deviceId: 1 }, client);
  console.dir(rows[2], { depth: null });
  console.log(rows.length);
  console.log(rows[0].time.toTimeString());

  await client.end();
}

main();
