import { metrics } from "@opentelemetry/api";

const meter = metrics.getMeter("pg-benchmark-observability", "1.0.0");

export const requestCounter = meter.createCounter("http.server.request.count", {
  description: "Total number of incoming HTTP requests",
});

export const dbQueryCounter = meter.createCounter("db.query.count", {
  description: "Total number of PostgreSQL queries executed",
});

export const dbQueryDurationMs = meter.createHistogram("db.query.duration.ms", {
  unit: "ms",
  description: "PostgreSQL query duration in milliseconds",
});

export const queryPlanCollectionCounter = meter.createCounter("db.query_plan.collection.count", {
  description: "Total number of asynchronous query plan collection attempts",
});

export const queryPlanCollectionDurationMs = meter.createHistogram("db.query_plan.collection.duration.ms", {
  unit: "ms",
  description: "Asynchronous EXPLAIN (FORMAT JSON) collection duration in milliseconds",
});
