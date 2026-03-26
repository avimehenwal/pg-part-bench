import { Module } from "@nestjs/common";
import { DatabaseModule } from "./database/database.module";
import { BenchmarkController } from "./benchmark/benchmark.controller";
import { BenchmarkService } from "./benchmark/benchmark.service";
import { HealthController } from "./health/health.controller";
import { BenchmarkRepository } from "./repositories/benchmark.repository";
import { SampleRepository } from "./repositories/sample.repository";

@Module({
  imports: [DatabaseModule],
  controllers: [BenchmarkController, HealthController],
  providers: [BenchmarkService, BenchmarkRepository, SampleRepository],
})
export class AppModule {}
