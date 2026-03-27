import { Injectable } from "@nestjs/common";
import { BenchmarkRepository } from "./benchmark.repository";
import { SampleRepository } from "../sample/sample.repository";
import { TraceMethod } from "../tracing/trace-method.decorator";

@Injectable()
export class BenchmarkService {
  constructor(
    private readonly benchmarkRepository: BenchmarkRepository,
    private readonly sampleRepository: SampleRepository,
  ) {}

  @TraceMethod("service.benchmark")
  async getBenchmark(params: {
    deviceId: number;
    windowHours: number;
    runs: number;
    toTs?: string;
  }) {
    const boundsRows = await this.sampleRepository.getTimeBounds();
    const maxTime = boundsRows[0]?.max_time;
    const fallbackToTs = maxTime ? new Date(maxTime) : new Date("2026-01-07T00:00:00Z");
    const toTs = params.toTs ? new Date(params.toTs) : fallbackToTs;
    const fromTs = new Date(toTs.getTime() - params.windowHours * 3600 * 1000);

    const queryParams = {
      deviceId: params.deviceId,
      fromTs,
      toTs,
    };

    const [unpartitionedAgg, partitionedAgg, unpartitionedPlan, partitionedPlan] =
      await Promise.all([
        this.benchmarkRepository.getHourlyAveragesUnpartitioned(queryParams),
        this.benchmarkRepository.getHourlyAveragesPartitioned(queryParams),
        this.benchmarkRepository.explainHourlyAveragesUnpartitioned(queryParams),
        this.benchmarkRepository.explainHourlyAveragesPartitioned(queryParams),
      ]);

    const benchmark = await this.benchmarkRepository.runBenchmarkRounds(queryParams, params.runs);

    return {
      request: {
        deviceId: params.deviceId,
        fromTs,
        toTs,
        runs: params.runs,
        windowHours: params.windowHours,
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
    };
  }
}
