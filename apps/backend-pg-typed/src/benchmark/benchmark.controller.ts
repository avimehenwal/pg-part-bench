import { BadRequestException, Controller, Get, Query } from "@nestjs/common";
import { BenchmarkService } from "./benchmark.service";
import { TraceMethod } from "../tracing/trace-method.decorator";

@Controller("api")
export class BenchmarkController {
  constructor(private readonly benchmarkService: BenchmarkService) {}

  @TraceMethod("controller.benchmark")
  @Get("benchmark")
  async benchmark(
    @Query("deviceId") deviceIdRaw?: string,
    @Query("windowHours") windowHoursRaw?: string,
    @Query("runs") runsRaw?: string,
    @Query("toTs") toTs?: string,
  ) {
    const deviceId = Number(deviceIdRaw ?? 1);
    const windowHours = Number(windowHoursRaw ?? 24);
    const runs = Number(runsRaw ?? 5);

    if (!Number.isFinite(deviceId) || !Number.isFinite(windowHours) || !Number.isFinite(runs)) {
      throw new BadRequestException("deviceId, windowHours, and runs must be numeric values");
    }

    if (toTs && Number.isNaN(Date.parse(toTs))) {
      throw new BadRequestException("toTs must be a valid ISO timestamp");
    }

    return this.benchmarkService.getBenchmark({
      deviceId,
      windowHours,
      runs,
      toTs,
    });
  }
}
