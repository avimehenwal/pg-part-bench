import { Inject, Injectable } from "@nestjs/common";
import { Client } from "pg";
import { getTablesInPublicSchema, getTimeBounds } from "../types/sample.repo.types";
import { PG_CLIENT } from "../database/database.constants";

@Injectable()
export class SampleRepository {
  constructor(@Inject(PG_CLIENT) private readonly client: Client) {}

  getTablesInPublicSchema() {
    return getTablesInPublicSchema.run(undefined, this.client);
  }

  getTimeBounds() {
    return getTimeBounds.run(undefined, this.client);
  }
}
