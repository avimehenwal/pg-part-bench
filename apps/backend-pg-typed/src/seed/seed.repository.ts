import { Inject, Injectable } from "@nestjs/common";
import { Client } from "pg";
import { PG_CLIENT } from "../database/database.constants";
import { TraceMethod } from "../tracing/trace-method.decorator";

export interface SeedResult {
  csvPath: string;
  unpartitionedRowCount: number;
  partitionedRowCount: number;
  durationMs: number;
}

@Injectable()
export class SeedRepository {
  constructor(@Inject(PG_CLIENT) private readonly client: Client) {}

  @TraceMethod("repository.seed.reseed")
  async reseedFromCsv(csvPath: string): Promise<SeedResult> {
    const startedAt = Date.now();
    const escapedCsvPath = csvPath.replace(/'/g, "''");

    await this.client.query("BEGIN");
    try {
      await this.client.query(
        "TRUNCATE public.time_series_data, public.time_series_data_partman, public.time_series_seed_stage",
      );

      await this.client.query(
        `COPY public.time_series_data (device_id, time, cpu_usage, temperature, status) FROM '${escapedCsvPath}' WITH (FORMAT csv)`,
      );
      await this.client.query(
        `COPY public.time_series_data_partman (device_id, time, cpu_usage, temperature, status) FROM '${escapedCsvPath}' WITH (FORMAT csv)`,
      );

      const [unpartitionedCount, partitionedCount] = await Promise.all([
        this.countRows("public.time_series_data"),
        this.countRows("public.time_series_data_partman"),
      ]);

      await this.client.query("COMMIT");

      return {
        csvPath,
        unpartitionedRowCount: unpartitionedCount,
        partitionedRowCount: partitionedCount,
        durationMs: Date.now() - startedAt,
      };
    } catch (error) {
      await this.client.query("ROLLBACK");
      throw error;
    }
  }

  private async countRows(tableName: "public.time_series_data" | "public.time_series_data_partman") {
    const result = await this.client.query<{ count: string }>(`SELECT COUNT(*)::text AS count FROM ${tableName}`);
    return Number(result.rows[0]?.count ?? "0");
  }
}
