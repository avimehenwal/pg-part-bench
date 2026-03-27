import { Controller, Get } from "@nestjs/common";
import { SampleRepository } from "../sample/sample.repository";

@Controller("api")
export class HealthController {
  constructor(private readonly sampleRepository: SampleRepository) {}

  @Get("health")
  async health() {
    const tables = await this.sampleRepository.getTablesInPublicSchema();
    return { ok: true, tables };
  }
}
