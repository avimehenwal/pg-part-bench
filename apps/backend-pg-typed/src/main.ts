import "./tracing/instrumentation";
import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { loadEnvFiles } from "./common/env";

async function bootstrap() {
  loadEnvFiles();

  const app = await NestFactory.create(AppModule, {
    cors: true,
  });

  const port = Number(process.env.API_PORT ?? 4000);
  await app.listen(port);
  console.log(`Benchmark API listening on port ${port}`);
}

bootstrap().catch((error) => {
  console.error("API startup failed:", error);
  process.exit(1);
});
