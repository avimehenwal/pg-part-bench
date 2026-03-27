import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { DatabaseModule } from "./database/database.module";
import { BenchmarkController } from "./benchmark/benchmark.controller";
import { BenchmarkService } from "./benchmark/benchmark.service";
import { BenchmarkRepository } from "./benchmark/benchmark.repository";
import { HealthController } from "./health/health.controller";
import { ScenariosService } from "./scenarios/scenarios.service";
import { ScenariosController } from "./scenarios/scenarios.controller";
import { ScenariosRepository } from "./scenarios/scenarios.repository";
import { GranularBenchmarkService } from "./granular/granular_benchmark.service";
import { GranularBenchmarkController } from "./granular/granular_benchmark.controller";
import { GranularBenchmarkRepository } from "./granular/granular_benchmark.repository";
import { TracingModule } from "./tracing/tracing.module";
import { environmentValidationSchema } from "./config/env.validation";
import { SampleRepository } from "./sample/sample.repository";
import { SeedController } from "./seed/seed.controller";
import { SeedService } from "./seed/seed.service";
import { SeedRepository } from "./seed/seed.repository";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      expandVariables: true,
      envFilePath: ".env.local",
      validationSchema: environmentValidationSchema,
      validationOptions: {
        abortEarly: false,
      },
    }),
    TracingModule,
    DatabaseModule,
  ],
  controllers: [
    BenchmarkController,
    ScenariosController,
    GranularBenchmarkController,
    HealthController,
    SeedController,
  ],
  providers: [
    BenchmarkService,
    BenchmarkRepository,
    SampleRepository,
    SeedService,
    SeedRepository,
    ScenariosRepository,
    ScenariosService,
    GranularBenchmarkRepository,
    GranularBenchmarkService,
  ],
})
export class AppModule {}
