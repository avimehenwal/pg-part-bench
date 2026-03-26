import { NodeSDK } from "@opentelemetry/sdk-node";
import { BatchSpanProcessor } from "@opentelemetry/sdk-trace-base";
import { OTLPTraceExporter } from "@opentelemetry/exporter-trace-otlp-http";
import { resourceFromAttributes } from "@opentelemetry/resources";
import { ATTR_SERVICE_NAME, ATTR_SERVICE_VERSION } from "@opentelemetry/semantic-conventions";
import { trace, type Tracer } from "@opentelemetry/api";

const otlpTraceExporter = new OTLPTraceExporter({
  url: process.env.OTEL_EXPORTER_OTLP_TRACES_ENDPOINT
    ?? process.env.OTEL_EXPORTER_OTLP_ENDPOINT
    ?? "http://localhost:4318/v1/traces",
});

const sdk = new NodeSDK({
  resource: resourceFromAttributes({
    [ATTR_SERVICE_NAME]: "pg-benchmark-api",
    [ATTR_SERVICE_VERSION]: "1.0.0",
  }),
  spanProcessors: [new BatchSpanProcessor(otlpTraceExporter)],
});

sdk.start();

process.on("SIGTERM", () => {
  sdk.shutdown().catch((err) => console.error("OTEL shutdown error", err));
});

export function getBenchmarkTracer(): Tracer {
  return trace.getTracer("pg-benchmark", "1.0.0");
}
