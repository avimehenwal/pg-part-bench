import { Inject, Injectable } from "@nestjs/common";
import { Client } from "pg";
import {
  explainHourlyAveragesPartitioned,
  explainHourlyAveragesUnpartitioned,
  getHourlyAveragesPartitioned,
  getHourlyAveragesUnpartitioned,
  IExplainHourlyAveragesPartitionedResult,
  IExplainHourlyAveragesUnpartitionedResult,
  IGetHourlyAveragesPartitionedResult,
  IGetHourlyAveragesUnpartitionedResult,
} from "../types/benchmark.repo.types";
import { PG_CLIENT } from "../database/database.constants";
import { TraceMethod } from "../tracing/trace-method.decorator";

export interface BenchmarkQueryParams {
  deviceId: number;
  fromTs: Date;
  toTs: Date;
}

@Injectable()
export class BenchmarkRepository {
  constructor(@Inject(PG_CLIENT) private readonly client: Client) {}

  @TraceMethod("repository.benchmark.unpartitioned")
  getHourlyAveragesUnpartitioned(params: BenchmarkQueryParams) {
    return getHourlyAveragesUnpartitioned.run(params, this.client);
  }

  @TraceMethod("repository.benchmark.partitioned")
  getHourlyAveragesPartitioned(params: BenchmarkQueryParams) {
    return getHourlyAveragesPartitioned.run(params, this.client);
  }

  @TraceMethod("repository.benchmark.explain_unpartitioned")
  explainHourlyAveragesUnpartitioned(
    params: BenchmarkQueryParams,
  ): Promise<IExplainHourlyAveragesUnpartitionedResult[]> {
    return explainHourlyAveragesUnpartitioned.run(params, this.client);
  }

  @TraceMethod("repository.benchmark.explain_partitioned")
  explainHourlyAveragesPartitioned(
    params: BenchmarkQueryParams,
  ): Promise<IExplainHourlyAveragesPartitionedResult[]> {
    return explainHourlyAveragesPartitioned.run(params, this.client);
  }

  @TraceMethod("repository.benchmark.rounds")
  async runBenchmarkRounds(params: BenchmarkQueryParams, runs: number) {
    const unpartitionedDurations: number[] = [];
    const partitionedDurations: number[] = [];

    for (let i = 0; i < runs; i += 1) {
      const startUnpartitioned = process.hrtime.bigint();
      await this.getHourlyAveragesUnpartitioned(params);
      const endUnpartitioned = process.hrtime.bigint();
      unpartitionedDurations.push(Number(endUnpartitioned - startUnpartitioned) / 1_000_000);

      const startPartitioned = process.hrtime.bigint();
      await this.getHourlyAveragesPartitioned(params);
      const endPartitioned = process.hrtime.bigint();
      partitionedDurations.push(Number(endPartitioned - startPartitioned) / 1_000_000);
    }

    return {
      unpartitionedDurations,
      partitionedDurations,
      unpartitionedAverageMs: average(unpartitionedDurations),
      partitionedAverageMs: average(partitionedDurations),
    };
  }
}

function average(values: number[]) {
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}
