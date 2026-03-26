import { Module } from "@nestjs/common";
import { DatabaseModule } from "./database/database.module";
import { BenchmarkController } from "./benchmark/benchmark.controller";
import { BenchmarkService } from "./benchmark/benchmark.service";
import { HealthController } from "./health/health.controller";
import { BenchmarkRepository } from "./repositories/benchmark.repository";
import { SampleRepository } from "./repositories/sample.repository";
import { ScenariosRepository } from "./repositories/scenarios.repository";
import { ScenariosService } from "./scenarios/scenarios.service";
import { ScenariosController } from "./scenarios/scenarios.controller";

@Module({
  imports: [DatabaseModule],
  controllers: [BenchmarkController, ScenariosController, HealthController],
  providers: [
    BenchmarkService,
    BenchmarkRepository,
    SampleRepository,
    ScenariosRepository,
    ScenariosService,
  ],
})
export class AppModule {}
