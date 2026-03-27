import path from "path";
import { registerAs } from "@nestjs/config";

const defaultOtelTracesEndpoint = "http://localhost:4318/v1/traces";
const validNodeEnvironments = ["development", "production", "test"] as const;

type NodeEnvironment = (typeof validNodeEnvironments)[number];

type EnvSource = Partial<Record<string, unknown>>;

export interface AppEnvironment {
  nodeEnv: NodeEnvironment;
  apiPort: number;
  databaseUrl: string;
  otelTracesEndpoint: string;
}

export const environmentConfig = registerAs("environment", (): AppEnvironment =>
  parseEnvironment(process.env));

export function getEnvFilePaths(): string[] {
  const packageRoot = path.resolve(__dirname, "../..");
  const workspaceRoot = path.resolve(packageRoot, "../..");
  const envFilePaths = [
    path.join(packageRoot, ".env.local"),
    path.join(workspaceRoot, ".env.local"),
  ];

  if ((process.env.NODE_ENV ?? "development") === "production") {
    envFilePaths.push(
      path.join(packageRoot, ".env.production"),
      path.join(workspaceRoot, ".env.production"),
    );
  }

  return envFilePaths;
}

export function validateEnvironmentVariables(config: Record<string, unknown>) {
  parseEnvironment(config);
  return config;
}

function parseEnvironment(source: EnvSource): AppEnvironment {
  const nodeEnv = parseNodeEnvironment(source.NODE_ENV);
  const apiPort = parsePort(source.API_PORT);
  const databaseUrl = requireString(source.DATABASE_URL, "DATABASE_URL");
  const otelTracesEndpoint = pickOptionalString(
    source.OTEL_EXPORTER_OTLP_TRACES_ENDPOINT,
    source.OTEL_EXPORTER_OTLP_ENDPOINT,
  ) ?? defaultOtelTracesEndpoint;

  return {
    nodeEnv,
    apiPort,
    databaseUrl,
    otelTracesEndpoint,
  };
}

function parseNodeEnvironment(value: unknown): NodeEnvironment {
  const normalizedValue = optionalString(value) ?? "development";

  if (validNodeEnvironments.includes(normalizedValue as NodeEnvironment)) {
    return normalizedValue as NodeEnvironment;
  }

  throw new Error(
    `Invalid NODE_ENV value "${String(value)}". Expected one of: ${validNodeEnvironments.join(", ")}`,
  );
}

function parsePort(value: unknown): number {
  const normalizedValue = optionalString(value);

  if (normalizedValue === undefined) {
    return 4000;
  }

  const parsedValue = Number(normalizedValue);
  if (!Number.isInteger(parsedValue) || parsedValue <= 0) {
    throw new Error(`Invalid API_PORT value "${normalizedValue}". Expected a positive integer.`);
  }

  return parsedValue;
}

function requireString(value: unknown, key: string): string {
  const normalizedValue = optionalString(value);
  if (normalizedValue !== undefined) {
    return normalizedValue;
  }

  throw new Error(`Missing required environment variable ${key}.`);
}

function pickOptionalString(...values: unknown[]): string | undefined {
  for (const value of values) {
    const normalizedValue = optionalString(value);
    if (normalizedValue !== undefined) {
      return normalizedValue;
    }
  }

  return undefined;
}

function optionalString(value: unknown): string | undefined {
  if (typeof value !== "string") {
    return undefined;
  }

  const trimmedValue = value.trim();
  return trimmedValue === "" ? undefined : trimmedValue;
}