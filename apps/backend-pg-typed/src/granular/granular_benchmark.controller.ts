import { BadRequestException, Controller, Get, Query } from "@nestjs/common";
import { GranularBenchmarkService } from "./granular_benchmark.service";
import { TraceMethod } from "../tracing/trace-method.decorator";

@Controller("api")
export class GranularBenchmarkController {
  constructor(private readonly service: GranularBenchmarkService) {}

  @TraceMethod("controller.granular")
  @Get("granular")
  async granular(
    @Query("runs") runsRaw?: string,
    @Query("toTs") toTs?: string,
  ) {
    const runs = Number(runsRaw ?? 3);

    if (!Number.isFinite(runs) || runs < 1 || runs > 15) {
      throw new BadRequestException("runs must be a number between 1 and 15");
    }

    if (toTs && Number.isNaN(Date.parse(toTs))) {
      throw new BadRequestException("toTs must be a valid ISO timestamp");
    }

    return this.service.runAll({ runs, toTs });
  }
}
