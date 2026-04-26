import { z } from "zod";

const isProduction = process.env.NODE_ENV === "production";
const isBuildPhase = process.env.NEXT_PHASE === "phase-production-build";

function readEnv(name: string, fallback: string): string {
  const value = process.env[name];
  if (value && value.length > 0) {
    return value;
  }

  // Keep strict requirements in production while making local builds predictable.
  if (isProduction && !isBuildPhase) {
    return "";
  }

  return fallback;
}

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  NEXT_PUBLIC_ENVIRONMENT: z.enum(["development", "staging", "production"]),
  APP_NAME: z.string().min(3),
  NEXT_PUBLIC_APP_URL: z.string().url(),
  API_BASE_URL: z.string().url(),
  SENTRY_DSN: z.string().optional(),
  OTEL_EXPORTER_OTLP_ENDPOINT: z.string().optional(),
  FEATURE_CANARY_ROLLOUT: z.string().default("0"),
  TENANT_ISOLATION_MODE: z.enum(["row-level", "schema-isolated"])
});

const parsed = envSchema.safeParse({
  NODE_ENV: process.env.NODE_ENV,
  NEXT_PUBLIC_ENVIRONMENT: readEnv("NEXT_PUBLIC_ENVIRONMENT", "development"),
  APP_NAME: readEnv("APP_NAME", "Enterprise Deployment Platform"),
  NEXT_PUBLIC_APP_URL: readEnv("NEXT_PUBLIC_APP_URL", "http://localhost:3000"),
  API_BASE_URL: readEnv("API_BASE_URL", "http://localhost:3000/api"),
  SENTRY_DSN: process.env.SENTRY_DSN,
  OTEL_EXPORTER_OTLP_ENDPOINT: process.env.OTEL_EXPORTER_OTLP_ENDPOINT,
  FEATURE_CANARY_ROLLOUT: process.env.FEATURE_CANARY_ROLLOUT,
  TENANT_ISOLATION_MODE: readEnv("TENANT_ISOLATION_MODE", "row-level")
});

if (!parsed.success) {
  console.error("Invalid environment configuration", parsed.error.flatten().fieldErrors);
  throw new Error("Environment validation failed");
}

export const env = parsed.data;
