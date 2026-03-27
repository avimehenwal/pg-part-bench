import { trace, type Tracer } from "@opentelemetry/api";

export function getBenchmarkTracer(): Tracer {
  return trace.getTracer("pg-benchmark", "1.0.0");
}
