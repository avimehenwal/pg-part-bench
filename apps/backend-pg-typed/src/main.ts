import "reflect-metadata";
import { ConfigType } from "@nestjs/config";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { environmentConfig } from "./config/environment.config";

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    cors: true,
  });
  app.enableShutdownHooks();

  const environment = app.get<ConfigType<typeof environmentConfig>>(environmentConfig.KEY);

  await app.listen(environment.apiPort);
  console.log(`Benchmark API listening on port ${environment.apiPort}`);
}

bootstrap().catch((error) => {
  console.error("API startup failed:", error);
  process.exit(1);
});
