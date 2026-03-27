import { BadRequestException, Controller, Get, Query } from "@nestjs/common";
import { ScenariosService } from "./scenarios.service";
import { TraceMethod } from "../tracing/trace-method.decorator";

@Controller("api")
export class ScenariosController {
  constructor(private readonly scenariosService: ScenariosService) {}

  @TraceMethod("controller.scenarios")
  @Get("scenarios")
  async scenarios(
    @Query("deviceId") deviceIdRaw?: string,
    @Query("windowHours") windowHoursRaw?: string,
    @Query("narrowWindowHours") narrowWindowHoursRaw?: string,
    @Query("runs") runsRaw?: string,
    @Query("toTs") toTs?: string,
  ) {
    const deviceId = Number(deviceIdRaw ?? 1);
    const windowHours = Number(windowHoursRaw ?? 168); // 1 week default
    const narrowWindowHours = Number(narrowWindowHoursRaw ?? 2); // 2 h for minute bucket
    const runs = Number(runsRaw ?? 5);

    if (
      !Number.isFinite(deviceId) ||
      !Number.isFinite(windowHours) ||
      !Number.isFinite(narrowWindowHours) ||
      !Number.isFinite(runs)
    ) {
      throw new BadRequestException(
        "deviceId, windowHours, narrowWindowHours, and runs must be numeric",
      );
    }

    if (runs < 1 || runs > 20) {
      throw new BadRequestException("runs must be between 1 and 20");
    }

    if (toTs && Number.isNaN(Date.parse(toTs))) {
      throw new BadRequestException("toTs must be a valid ISO timestamp");
    }

    return this.scenariosService.runAllScenarios({
      deviceId,
      windowHours,
      narrowWindowHours,
      runs,
      toTs,
    });
  }
}
