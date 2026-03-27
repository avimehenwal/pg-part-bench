import { Inject, Injectable } from "@nestjs/common";
import { Client } from "pg";
import { SpanStatusCode } from "@opentelemetry/api";
import {
  explainGranularDailyPartitioned,
  explainGranularDailyUnpartitioned,
  explainGranularHourlyPartitioned,
  explainGranularHourlyUnpartitioned,
  explainGranularMonthlyPartitioned,
  explainGranularMonthlyUnpartitioned,
  explainGranularWeeklyPartitioned,
  explainGranularWeeklyUnpartitioned,
  explainGranularYearlyPartitioned,
  explainGranularYearlyUnpartitioned,
  granularDailyPartitioned,
  granularDailyUnpartitioned,
  granularHourlyPartitioned,
  granularHourlyUnpartitioned,
  granularMonthlyPartitioned,
  granularMonthlyUnpartitioned,
  granularWeeklyPartitioned,
  granularWeeklyUnpartitioned,
  granularYearlyPartitioned,
  granularYearlyUnpartitioned,
} from "../types/granular_agg.repo.types";
import { PG_CLIENT } from "../database/database.constants";
import { getBenchmarkTracer } from "../tracing/instrumentation";
import { TraceMethod } from "../tracing/trace-method.decorator";

export type GranularityKey = "hourly" | "daily" | "weekly" | "monthly" | "yearly";

export interface TimeParams {
  fromTs: Date;
  toTs: Date;
}

export interface GranularWindowResult {
  unpartitionedDurations: number[];
  partitionedDurations: number[];
  unpartitionedAvgMs: number;
  partitionedAvgMs: number;
  /** Positive = partitioned faster; negative = partitioned slower */
  pctChange: number;
  unpartitionedPlan: unknown;
  partitionedPlan: unknown;
  /** Number of time buckets the query produced on the unpartitioned table */
  bucketCount: number;
}

type RunFn = (params: TimeParams) => Promise<Array<{ bucket: Date | null; samples: number | null }>>;
type ExplainFn = (params: TimeParams) => Promise<unknown[]>;

@Injectable()
export class GranularBenchmarkRepository {
  constructor(@Inject(PG_CLIENT) private readonly client: Client) {}

  @TraceMethod("repository.granular.run_window")
  async runWindow(
    granularity: GranularityKey,
    params: TimeParams,
    runs: number,
  ): Promise<GranularWindowResult> {
    const { dataFn, explainUnpart, explainPart } = this.getFns(granularity);
    const partDataFn = this.getPartFn(granularity);
    const tracer = getBenchmarkTracer();

    const uDurations: number[] = [];
    const pDurations: number[] = [];
    let bucketCount = 0;

    // 1 warm-up pass (discarded) to prime OS page cache equally for both tables
    await dataFn(params);
    await partDataFn(params);

    // Interleave U/P runs so both tables experience the same cache state
    for (let i = 0; i < runs; i++) {
      const uSpan = tracer.startSpan(`granular.${granularity}.unpartitioned`, {
        attributes: { "benchmark.granularity": granularity, "db.table_type": "unpartitioned", "benchmark.run": i },
      });
      const uStart = process.hrtime.bigint();
      try {
        const rows = await dataFn(params);
        const durMs = Number(process.hrtime.bigint() - uStart) / 1_000_000;
        uDurations.push(durMs);
        if (i === 0) bucketCount = rows.length;
        uSpan.setAttribute("benchmark.duration_ms", durMs);
        uSpan.setStatus({ code: SpanStatusCode.OK });
      } finally { uSpan.end(); }

      const pSpan = tracer.startSpan(`granular.${granularity}.partitioned`, {
        attributes: { "benchmark.granularity": granularity, "db.table_type": "partitioned", "benchmark.run": i },
      });
      const pStart = process.hrtime.bigint();
      try {
        await partDataFn(params);
        const durMs = Number(process.hrtime.bigint() - pStart) / 1_000_000;
        pDurations.push(durMs);
        pSpan.setAttribute("benchmark.duration_ms", durMs);
        pSpan.setStatus({ code: SpanStatusCode.OK });
      } finally { pSpan.end(); }
    }

    const [uPlan, pPlan] = await Promise.all([
      explainUnpart(params),
      explainPart(params),
    ]);

    const uAvg = avg(uDurations);
    const pAvg = avg(pDurations);
    return {
      unpartitionedDurations: uDurations,
      partitionedDurations: pDurations,
      unpartitionedAvgMs: uAvg,
      partitionedAvgMs: pAvg,
      pctChange: uAvg === 0 ? 0 : Math.round(((uAvg - pAvg) / uAvg) * 10000) / 100,
      unpartitionedPlan: uPlan,
      partitionedPlan: pPlan,
      bucketCount,
    };
  }

  private getFns(granularity: GranularityKey): {
    dataFn: RunFn;
    explainUnpart: ExplainFn;
    explainPart: ExplainFn;
  } {
    const map: Record<GranularityKey, { dataFn: RunFn; explainUnpart: ExplainFn; explainPart: ExplainFn }> = {
      hourly: {
        dataFn: (p) => granularHourlyUnpartitioned.run(p, this.client),
        explainUnpart: (p) => explainGranularHourlyUnpartitioned.run(p, this.client),
        explainPart: (p) => explainGranularHourlyPartitioned.run(p, this.client),
      },
      daily: {
        dataFn: (p) => granularDailyUnpartitioned.run(p, this.client),
        explainUnpart: (p) => explainGranularDailyUnpartitioned.run(p, this.client),
        explainPart: (p) => explainGranularDailyPartitioned.run(p, this.client),
      },
      weekly: {
        dataFn: (p) => granularWeeklyUnpartitioned.run(p, this.client),
        explainUnpart: (p) => explainGranularWeeklyUnpartitioned.run(p, this.client),
        explainPart: (p) => explainGranularWeeklyPartitioned.run(p, this.client),
      },
      monthly: {
        dataFn: (p) => granularMonthlyUnpartitioned.run(p, this.client),
        explainUnpart: (p) => explainGranularMonthlyUnpartitioned.run(p, this.client),
        explainPart: (p) => explainGranularMonthlyPartitioned.run(p, this.client),
      },
      yearly: {
        dataFn: (p) => granularYearlyUnpartitioned.run(p, this.client),
        explainUnpart: (p) => explainGranularYearlyUnpartitioned.run(p, this.client),
        explainPart: (p) => explainGranularYearlyPartitioned.run(p, this.client),
      },
    };
    return map[granularity];
  }

  private getPartFn(granularity: GranularityKey): RunFn {
    const map: Record<GranularityKey, RunFn> = {
      hourly: (p) => granularHourlyPartitioned.run(p, this.client),
      daily: (p) => granularDailyPartitioned.run(p, this.client),
      weekly: (p) => granularWeeklyPartitioned.run(p, this.client),
      monthly: (p) => granularMonthlyPartitioned.run(p, this.client),
      yearly: (p) => granularYearlyPartitioned.run(p, this.client),
    };
    return map[granularity];
  }
}

function avg(vals: number[]) {
  return vals.length === 0 ? 0 : vals.reduce((s, v) => s + v, 0) / vals.length;
}
