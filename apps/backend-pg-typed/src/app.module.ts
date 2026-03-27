import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { DatabaseModule } from "./database/database.module";
import { BenchmarkController } from "./benchmark/benchmark.controller";
import { BenchmarkService } from "./benchmark/benchmark.service";
import { HealthController } from "./health/health.controller";
import { BenchmarkRepository } from "./repositories/benchmark.repository";
import { SampleRepository } from "./repositories/sample.repository";
import { ScenariosRepository } from "./repositories/scenarios.repository";
import { ScenariosService } from "./scenarios/scenarios.service";
import { ScenariosController } from "./scenarios/scenarios.controller";
import { GranularBenchmarkRepository } from "./repositories/granular_benchmark.repository";
import { GranularBenchmarkService } from "./granular/granular_benchmark.service";
import { GranularBenchmarkController } from "./granular/granular_benchmark.controller";
import {
  environmentConfig,
  getEnvFilePaths,
  validateEnvironmentVariables,
} from "./config/environment.config";
import { TracingModule } from "./tracing/tracing.module";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      expandVariables: true,
      envFilePath: getEnvFilePaths(),
      load: [environmentConfig],
      validate: validateEnvironmentVariables,
    }),
    TracingModule,
    DatabaseModule,
  ],
  controllers: [BenchmarkController, ScenariosController, GranularBenchmarkController, HealthController],
  providers: [
    BenchmarkService,
    BenchmarkRepository,
    SampleRepository,
    ScenariosRepository,
    ScenariosService,
    GranularBenchmarkRepository,
    GranularBenchmarkService,
  ],
})
export class AppModule {}
