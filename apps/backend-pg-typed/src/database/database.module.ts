import { Global, Inject, Module, OnApplicationShutdown } from "@nestjs/common";
import { ConfigType } from "@nestjs/config";
import { Client } from "pg";
import { PG_CLIENT } from "./database.constants";
import { environmentConfig } from "../config/environment.config";

@Global()
@Module({
  providers: [
    {
      provide: PG_CLIENT,
      inject: [environmentConfig.KEY],
      useFactory: async (environment: ConfigType<typeof environmentConfig>) => {
        const client = new Client({ connectionString: environment.databaseUrl });
        await client.connect();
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
