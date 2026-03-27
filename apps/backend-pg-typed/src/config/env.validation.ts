import Joi from "joi";

export interface EnvironmentVariables {
  NODE_ENV: "development" | "production" | "test";
  API_PORT: number;
  DATABASE_URL: string;
  OTEL_EXPORTER_OTLP_TRACES_ENDPOINT?: string;
  OTEL_EXPORTER_OTLP_ENDPOINT?: string;
  OTEL_EXPORTER_OTLP_METRICS_ENDPOINT?: string;
  SEED_CSV_PATH?: string;
}

export const environmentValidationSchema = Joi.object<EnvironmentVariables>({
  NODE_ENV: Joi.string().valid("development", "production", "test").default("development"),
  API_PORT: Joi.number().integer().positive().default(4000),
  DATABASE_URL: Joi.string().uri({ scheme: ["postgresql", "postgres"] }).required(),
  OTEL_EXPORTER_OTLP_TRACES_ENDPOINT: Joi.string().uri().optional(),
  OTEL_EXPORTER_OTLP_ENDPOINT: Joi.string().uri().optional(),
  OTEL_EXPORTER_OTLP_METRICS_ENDPOINT: Joi.string().uri().optional(),
  SEED_CSV_PATH: Joi.string().trim().optional(),
});