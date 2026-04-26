import { env } from "@/lib/env";

export async function register() {
  if (env.OTEL_EXPORTER_OTLP_ENDPOINT) {
    console.log("OpenTelemetry exporter enabled for", env.NEXT_PUBLIC_ENVIRONMENT);
  }
}
