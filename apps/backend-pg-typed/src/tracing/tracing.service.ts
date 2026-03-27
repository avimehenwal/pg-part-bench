import { Injectable, OnApplicationBootstrap, OnApplicationShutdown } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { OTLPTraceExporter } from "@opentelemetry/exporter-trace-otlp-http";
import { resourceFromAttributes } from "@opentelemetry/resources";
import { NodeSDK } from "@opentelemetry/sdk-node";
import { BatchSpanProcessor } from "@opentelemetry/sdk-trace-base";
import { ATTR_SERVICE_NAME, ATTR_SERVICE_VERSION } from "@opentelemetry/semantic-conventions";
import { EnvironmentVariables } from "../config/env.validation";

const defaultOtelTracesEndpoint = "http://localhost:4318/v1/traces";

@Injectable()
export class TracingService implements OnApplicationBootstrap, OnApplicationShutdown {
  private sdk: NodeSDK | undefined;

  constructor(private readonly configService: ConfigService<EnvironmentVariables, true>) {}

  async onApplicationBootstrap() {
    if (this.sdk !== undefined) {
      return;
    }

    const otelTracesEndpoint = this.configService.get("OTEL_EXPORTER_OTLP_TRACES_ENDPOINT", { infer: true })
      ?? this.configService.get("OTEL_EXPORTER_OTLP_ENDPOINT", { infer: true })
      ?? defaultOtelTracesEndpoint;

    const exporter = new OTLPTraceExporter({
      url: otelTracesEndpoint,
    });

    this.sdk = new NodeSDK({
      resource: resourceFromAttributes({
        [ATTR_SERVICE_NAME]: "pg-benchmark-api",
        [ATTR_SERVICE_VERSION]: "1.0.0",
      }),
      spanProcessors: [new BatchSpanProcessor(exporter)],
    });

    await Promise.resolve(this.sdk.start());
  }

  async onApplicationShutdown() {
    if (this.sdk === undefined) {
      return;
    }

    try {
      await this.sdk.shutdown();
    } catch (error) {
      console.error("OTEL shutdown error", error);
    }
  }
}