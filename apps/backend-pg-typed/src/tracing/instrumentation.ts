import { NodeSDK } from "@opentelemetry/sdk-node";
import { ConsoleSpanExporter, SimpleSpanProcessor } from "@opentelemetry/sdk-trace-node";
import { resourceFromAttributes } from "@opentelemetry/resources";
import { ATTR_SERVICE_NAME, ATTR_SERVICE_VERSION } from "@opentelemetry/semantic-conventions";
import { trace, type Tracer } from "@opentelemetry/api";

const sdk = new NodeSDK({
  resource: resourceFromAttributes({
    [ATTR_SERVICE_NAME]: "pg-benchmark-api",
    [ATTR_SERVICE_VERSION]: "1.0.0",
  }),
  spanProcessors: [new SimpleSpanProcessor(new ConsoleSpanExporter())],
});

sdk.start();

process.on("SIGTERM", () => {
  sdk.shutdown().catch((err) => console.error("OTEL shutdown error", err));
});

export function getBenchmarkTracer(): Tracer {
  return trace.getTracer("pg-benchmark", "1.0.0");
}
