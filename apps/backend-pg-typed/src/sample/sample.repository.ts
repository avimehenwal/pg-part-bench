import { Inject, Injectable } from "@nestjs/common";
import { Client } from "pg";
import { getTablesInPublicSchema, getTimeBounds } from "../types/sample.repo.types";
import { PG_CLIENT } from "../database/database.constants";
import { TraceMethod } from "../tracing/trace-method.decorator";

@Injectable()
export class SampleRepository {
  constructor(@Inject(PG_CLIENT) private readonly client: Client) {}

  @TraceMethod("repository.sample.tables")
  getTablesInPublicSchema() {
    return getTablesInPublicSchema.run(undefined, this.client);
  }

  @TraceMethod("repository.sample.bounds")
  getTimeBounds() {
    return getTimeBounds.run(undefined, this.client);
  }
}
