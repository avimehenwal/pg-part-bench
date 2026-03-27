import "reflect-metadata";
import { ConfigService } from "@nestjs/config";
import { NestFactory } from "@nestjs/core";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import { AppModule } from "./app.module";
import { EnvironmentVariables } from "./config/env.validation";

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    cors: true,
  });
  app.enableShutdownHooks();

  const configService = app.get<ConfigService<EnvironmentVariables, true>>(ConfigService);
  const apiPort = configService.getOrThrow("API_PORT", { infer: true });

  const swaggerConfig = new DocumentBuilder()
    .setTitle("PG Typed Demo API")
    .setDescription("Benchmark API for partitioned vs unpartitioned PostgreSQL workloads")
    .setVersion("1.0.0")
    .build();
  const swaggerDocument = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup("api/docs", app, swaggerDocument, {
    jsonDocumentUrl: "api/docs-json",
  });

  await app.listen(apiPort);
  console.log(`Benchmark API listening on port ${apiPort}`);
}

bootstrap().catch((error) => {
  console.error("API startup failed:", error);
  process.exit(1);
});
