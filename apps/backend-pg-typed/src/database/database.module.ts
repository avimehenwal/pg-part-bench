import { Global, Inject, Module, OnApplicationShutdown } from "@nestjs/common";
import { Client } from "pg";
import { PG_CLIENT } from "./database.constants";

@Global()
@Module({
  providers: [
    {
      provide: PG_CLIENT,
      useFactory: async () => {
        const client = new Client({ connectionString: process.env.DATABASE_URL });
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
