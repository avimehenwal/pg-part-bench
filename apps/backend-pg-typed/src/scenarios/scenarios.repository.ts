import { Inject, Injectable } from "@nestjs/common";
import { Client } from "pg";
import { SpanStatusCode } from "@opentelemetry/api";
import {
  dailyAggPartitioned,
  dailyAggUnpartitioned,
  explainDailyAggPartitioned,
  explainDailyAggUnpartitioned,
  explainHourlyAvgPartitioned,
  explainHourlyAvgUnpartitioned,
  explainMinuteBucketPartitioned,
  explainMinuteBucketUnpartitioned,
  explainMultiDeviceHourlyPartitioned,
  explainMultiDeviceHourlyUnpartitioned,
  explainStatusCountPartitioned,
  explainStatusCountUnpartitioned,
  explainTopDevicesByCpuPartitioned,
  explainTopDevicesByCpuUnpartitioned,
  hourlyAvgPartitioned,
  hourlyAvgUnpartitioned,
  minuteBucketPartitioned,
  minuteBucketUnpartitioned,
  multiDeviceHourlyPartitioned,
  multiDeviceHourlyUnpartitioned,
  statusCountPartitioned,
  statusCountUnpartitioned,
  topDevicesByCpuPartitioned,
  topDevicesByCpuUnpartitioned,
} from "../types/scenarios.repo.types";
import { PG_CLIENT } from "../database/database.constants";
import { getBenchmarkTracer } from "../tracing/instrumentation";
import { TraceMethod } from "../tracing/trace-method.decorator";

export interface ScenarioTimeParams {
  fromTs: Date;
  toTs: Date;
}

export interface ScenarioDeviceParams extends ScenarioTimeParams {
  deviceId: number;
}

export interface ScenarioResult {
  unpartitionedDurations: number[];
  partitionedDurations: number[];
  unpartitionedAvgMs: number;
  partitionedAvgMs: number;
  /** Positive = partitioned is faster by X%; negative = partitioned is slower by X% */
  pctChange: number;
  unpartitionedPlan: unknown;
  partitionedPlan: unknown;
}

type QueryFn<P> = (params: P) => Promise<unknown[]>;

@Injectable()
export class ScenariosRepository {
  constructor(@Inject(PG_CLIENT) private readonly client: Client) {}

  private async timedRun<P>(
    scenarioName: string,
    tableType: "unpartitioned" | "partitioned",
    fn: QueryFn<P>,
    params: P,
    runs: number,
  ): Promise<number[]> {
    const tracer = getBenchmarkTracer();
    const durations: number[] = [];

    for (let i = 0; i < runs; i++) {
      const span = tracer.startSpan(`benchmark.${scenarioName}.${tableType}`, {
        attributes: {
          "db.table_type": tableType,
          "benchmark.run_index": i,
          "benchmark.scenario": scenarioName,
        },
      });

      const start = process.hrtime.bigint();
      try {
        await fn(params);
        const durMs = Number(process.hrtime.bigint() - start) / 1_000_000;
        durations.push(durMs);
        span.setAttribute("benchmark.duration_ms", durMs);
        span.setStatus({ code: SpanStatusCode.OK });
      } catch (err) {
        span.setStatus({ code: SpanStatusCode.ERROR, message: String(err) });
        throw err;
      } finally {
        span.end();
      }
    }

    return durations;
  }

  private buildResult(
    unpartitionedDurations: number[],
    partitionedDurations: number[],
    unpartitionedPlan: unknown,
    partitionedPlan: unknown,
  ): ScenarioResult {
    const unpartitionedAvgMs = avg(unpartitionedDurations);
    const partitionedAvgMs = avg(partitionedDurations);
    const pctChange = unpartitionedAvgMs === 0
      ? 0
      : ((unpartitionedAvgMs - partitionedAvgMs) / unpartitionedAvgMs) * 100;

    return {
      unpartitionedDurations,
      partitionedDurations,
      unpartitionedAvgMs,
      partitionedAvgMs,
      pctChange,
      unpartitionedPlan,
      partitionedPlan,
    };
  }

  @TraceMethod("repository.scenarios.hourly_avg")
  async runHourlyAvg(params: ScenarioDeviceParams, runs: number): Promise<ScenarioResult> {
    const [uDur, pDur, uPlan, pPlan] = await Promise.all([
      this.timedRun("hourly_avg", "unpartitioned",
        (p) => hourlyAvgUnpartitioned.run(p, this.client), params, runs),
      this.timedRun("hourly_avg", "partitioned",
        (p) => hourlyAvgPartitioned.run(p, this.client), params, runs),
      explainHourlyAvgUnpartitioned.run(params, this.client),
      explainHourlyAvgPartitioned.run(params, this.client),
    ]);
    return this.buildResult(uDur, pDur, uPlan, pPlan);
  }

  @TraceMethod("repository.scenarios.daily_agg")
  async runDailyAgg(params: ScenarioTimeParams, runs: number): Promise<ScenarioResult> {
    const [uDur, pDur, uPlan, pPlan] = await Promise.all([
      this.timedRun("daily_agg", "unpartitioned",
        (p) => dailyAggUnpartitioned.run(p, this.client), params, runs),
      this.timedRun("daily_agg", "partitioned",
        (p) => dailyAggPartitioned.run(p, this.client), params, runs),
      explainDailyAggUnpartitioned.run(params, this.client),
      explainDailyAggPartitioned.run(params, this.client),
    ]);
    return this.buildResult(uDur, pDur, uPlan, pPlan);
  }

  @TraceMethod("repository.scenarios.status_count")
  async runStatusCount(params: ScenarioTimeParams, runs: number): Promise<ScenarioResult> {
    const [uDur, pDur, uPlan, pPlan] = await Promise.all([
      this.timedRun("status_count", "unpartitioned",
        (p) => statusCountUnpartitioned.run(p, this.client), params, runs),
      this.timedRun("status_count", "partitioned",
        (p) => statusCountPartitioned.run(p, this.client), params, runs),
      explainStatusCountUnpartitioned.run(params, this.client),
      explainStatusCountPartitioned.run(params, this.client),
    ]);
    return this.buildResult(uDur, pDur, uPlan, pPlan);
  }

  @TraceMethod("repository.scenarios.top_devices")
  async runTopDevices(params: ScenarioTimeParams, runs: number): Promise<ScenarioResult> {
    const [uDur, pDur, uPlan, pPlan] = await Promise.all([
      this.timedRun("top_devices", "unpartitioned",
        (p) => topDevicesByCpuUnpartitioned.run(p, this.client), params, runs),
      this.timedRun("top_devices", "partitioned",
        (p) => topDevicesByCpuPartitioned.run(p, this.client), params, runs),
      explainTopDevicesByCpuUnpartitioned.run(params, this.client),
      explainTopDevicesByCpuPartitioned.run(params, this.client),
    ]);
    return this.buildResult(uDur, pDur, uPlan, pPlan);
  }

  @TraceMethod("repository.scenarios.minute_bucket")
  async runMinuteBucket(params: ScenarioDeviceParams, runs: number): Promise<ScenarioResult> {
    const [uDur, pDur, uPlan, pPlan] = await Promise.all([
      this.timedRun("minute_bucket", "unpartitioned",
        (p) => minuteBucketUnpartitioned.run(p, this.client), params, runs),
      this.timedRun("minute_bucket", "partitioned",
        (p) => minuteBucketPartitioned.run(p, this.client), params, runs),
      explainMinuteBucketUnpartitioned.run(params, this.client),
      explainMinuteBucketPartitioned.run(params, this.client),
    ]);
    return this.buildResult(uDur, pDur, uPlan, pPlan);
  }

  @TraceMethod("repository.scenarios.multi_device_hourly")
  async runMultiDeviceHourly(params: ScenarioTimeParams, runs: number): Promise<ScenarioResult> {
    const [uDur, pDur, uPlan, pPlan] = await Promise.all([
      this.timedRun("multi_device_hourly", "unpartitioned",
        (p) => multiDeviceHourlyUnpartitioned.run(p, this.client), params, runs),
      this.timedRun("multi_device_hourly", "partitioned",
        (p) => multiDeviceHourlyPartitioned.run(p, this.client), params, runs),
      explainMultiDeviceHourlyUnpartitioned.run(params, this.client),
      explainMultiDeviceHourlyPartitioned.run(params, this.client),
    ]);
    return this.buildResult(uDur, pDur, uPlan, pPlan);
  }
}

function avg(values: number[]): number {
  if (values.length === 0) return 0;
  return values.reduce((sum, v) => sum + v, 0) / values.length;
}
