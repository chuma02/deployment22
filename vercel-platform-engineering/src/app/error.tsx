"use client";

import { useEffect } from "react";
import * as Sentry from "@sentry/nextjs";

export default function Error({
  error,
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application boundary error:", error);
    Sentry.captureException(error, {
      tags: {
        boundary: "app-global"
      },
      extra: {
        digest: error.digest
      }
    });
  }, [error]);

  return (
    <main>
      <h1>Service Degraded</h1>
      <p>We could not complete your request. Operations has been notified.</p>
      <button onClick={reset}>Retry</button>
    </main>
  );
}
