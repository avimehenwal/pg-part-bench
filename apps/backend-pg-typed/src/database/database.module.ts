import { Global, Inject, Module, OnApplicationShutdown } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { Client } from "pg";
import { PG_CLIENT } from "./database.constants";
import { EnvironmentVariables } from "../config/env.validation";
import { instrumentPgClient } from "../tracing/pg-client.instrumentation";

@Global()
@Module({
  providers: [
    {
      provide: PG_CLIENT,
      inject: [ConfigService],
      useFactory: async (configService: ConfigService<EnvironmentVariables, true>) => {
        const connectionString = configService.getOrThrow("DATABASE_URL", { infer: true });
        const client = new Client({ connectionString });
        await client.connect();
        instrumentPgClient(client);
        return client;
      },
    },
  ],
  exports: [PG_CLIENT],
})
export class DatabaseModule implements OnApplicationShutdown {
  constructor(@Inject(PG_CLIENT) private readonly client: Client) {}

  async onApplicationShutdown() {
    await this.client.end();
  }
}
