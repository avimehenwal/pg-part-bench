import { Controller, Get } from "@nestjs/common";
import { SampleRepository } from "../sample/sample.repository";
import { TraceMethod } from "../tracing/trace-method.decorator";

@Controller("api")
export class HealthController {
  constructor(private readonly sampleRepository: SampleRepository) {}

  @TraceMethod("controller.health")
  @Get("health")
  async health() {
    const tables = await this.sampleRepository.getTablesInPublicSchema();
    return { ok: true, tables };
  }
}
