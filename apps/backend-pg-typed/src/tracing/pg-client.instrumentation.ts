import { SpanStatusCode } from "@opentelemetry/api";
import { Client } from "pg";
import { getBenchmarkTracer } from "./instrumentation";
import { captureQueryForAsyncExplain, getRequestId } from "./request-context";
import { dbQueryCounter, dbQueryDurationMs } from "./observability";

type QueryArgs = unknown[];

export function instrumentPgClient(client: Client) {
  const originalQuery = client.query.bind(client) as (...args: QueryArgs) => Promise<unknown>;

  (client as unknown as { query: (...args: QueryArgs) => Promise<unknown> }).query = async (
    ...args: QueryArgs
  ) => {
    const tracer = getBenchmarkTracer();
    const { text, valuesCount } = normalizeQuery(args);
    const startedAt = process.hrtime.bigint();

    return tracer.startActiveSpan("repository.query", async (span) => {
      span.setAttribute("db.system", "postgresql");
      span.setAttribute("db.operation", inferOperation(text));
      span.setAttribute("db.statement.preview", text.slice(0, 256));
      span.setAttribute("db.query.values_count", valuesCount);

      const requestId = getRequestId();
      if (requestId) {
        span.setAttribute("app.request_id", requestId);
      }

      try {
        const result = await originalQuery(...args);
        const durationMs = Number(process.hrtime.bigint() - startedAt) / 1_000_000;

        dbQueryCounter.add(1, {
          operation: inferOperation(text),
        });
        dbQueryDurationMs.record(durationMs, {
          operation: inferOperation(text),
        });

        if (shouldCollectPlan(text)) {
          captureQueryForAsyncExplain({ text, values: extractValues(args) });
        }

        span.setAttribute("db.query.duration_ms", durationMs);
        span.setStatus({ code: SpanStatusCode.OK });
        return result;
      } catch (error) {
        span.recordException(error as Error);
        span.setStatus({ code: SpanStatusCode.ERROR, message: String(error) });
        throw error;
      } finally {
        span.end();
      }
    });
  };
}

function normalizeQuery(args: QueryArgs): { text: string; valuesCount: number } {
  if (typeof args[0] === "string") {
    const text = args[0];
    const values = Array.isArray(args[1]) ? args[1] : [];
    return {
      text,
      valuesCount: values.length,
    };
  }

  const config = (args[0] ?? {}) as { text?: string; values?: unknown[] };
  const text = config.text ?? "";
  const values = Array.isArray(config.values) ? config.values : [];
  return {
    text,
    valuesCount: values.length,
  };
}

function extractValues(args: QueryArgs): unknown[] {
  if (typeof args[0] === "string") {
    return Array.isArray(args[1]) ? args[1] : [];
  }

  const config = (args[0] ?? {}) as { values?: unknown[] };
  return Array.isArray(config.values) ? config.values : [];
}

function inferOperation(queryText: string): string {
  const trimmed = queryText.trim().toUpperCase();
  if (trimmed.startsWith("SELECT")) return "SELECT";
  if (trimmed.startsWith("INSERT")) return "INSERT";
  if (trimmed.startsWith("UPDATE")) return "UPDATE";
  if (trimmed.startsWith("DELETE")) return "DELETE";
  if (trimmed.startsWith("COPY")) return "COPY";
  if (trimmed.startsWith("EXPLAIN")) return "EXPLAIN";
  return "OTHER";
}

function shouldCollectPlan(queryText: string): boolean {
  const normalized = queryText.trim().toUpperCase();
  return normalized.startsWith("SELECT") && !normalized.startsWith("SELECT COUNT(*)::TEXT AS COUNT");
}
