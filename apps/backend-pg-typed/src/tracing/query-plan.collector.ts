import { Inject, Injectable } from "@nestjs/common";
import { Client } from "pg";
import { PG_CLIENT } from "../database/database.constants";
import { CapturedQuery } from "./request-context";
import { queryPlanCollectionCounter, queryPlanCollectionDurationMs } from "./observability";

interface QueryPlanContext {
  method: string;
  route: string;
  statusCode: number;
}

const maxPlansPerRequest = 3;

@Injectable()
export class QueryPlanCollector {
  constructor(@Inject(PG_CLIENT) private readonly client: Client) {}

  collectAsync(queries: CapturedQuery[], context: QueryPlanContext) {
    if (queries.length === 0) {
      return;
    }

    setImmediate(() => {
      void this.collect(queries, context);
    });
  }

  private async collect(queries: CapturedQuery[], context: QueryPlanContext) {
    const selectedQueries = queries.slice(0, maxPlansPerRequest);

    for (const query of selectedQueries) {
      const startedAt = process.hrtime.bigint();
      queryPlanCollectionCounter.add(1, {
        method: context.method,
        route: context.route,
      });

      try {
        const explainSql = `EXPLAIN (FORMAT JSON) ${stripTrailingSemicolon(query.text)}`;
        await this.client.query(explainSql, query.values);

        const durationMs = Number(process.hrtime.bigint() - startedAt) / 1_000_000;
        queryPlanCollectionDurationMs.record(durationMs, {
          method: context.method,
          route: context.route,
          status_code: String(context.statusCode),
          outcome: "success",
        });
      } catch {
        const durationMs = Number(process.hrtime.bigint() - startedAt) / 1_000_000;
        queryPlanCollectionDurationMs.record(durationMs, {
          method: context.method,
          route: context.route,
          status_code: String(context.statusCode),
          outcome: "error",
        });
      }
    }
  }
}

function stripTrailingSemicolon(query: string): string {
  return query.trim().replace(/;+$/, "");
}
