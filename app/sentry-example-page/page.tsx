"use client";

import * as Sentry from "@sentry/nextjs";
import { useState } from "react";

class SentryExampleFrontendError extends Error {
  constructor(message: string | undefined) {
    super(message);
    this.name = "SentryExampleFrontendError";
  }
}

export default function SentryExamplePage() {
  const [hasSentError, setHasSentError] = useState(false);
  const [isConnected, setIsConnected] = useState(true);

  async function getSentryData() {
    await Sentry.startSpan(
      {
        name: "Example Frontend Span",
        op: "test",
      },
      async () => {
        const res = await fetch("/api/sentry-example-api");
        if (!res.ok) {
          setIsConnected(false);
        }
      },
    );
    throw new SentryExampleFrontendError(
      "This error is raised on the frontend of the example page.",
    );
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: "16px",
        padding: "24px",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <h1 style={{ fontSize: "24px", fontWeight: 600 }}>Sentry Example Page</h1>
      <p style={{ maxWidth: "520px", textAlign: "center" }}>
        Click the button below to trigger a frontend error and a sample API
        request. Check your Sentry Issues page after it runs.
      </p>

      <button
        type="button"
        onClick={async () => {
          setHasSentError(true);
          await getSentryData();
        }}
        style={{
          padding: "12px 20px",
          borderRadius: "8px",
          border: "none",
          background: "#362d59",
          color: "white",
          cursor: "pointer",
          fontSize: "14px",
        }}
      >
        Throw Sample Error
      </button>

      {hasSentError && !isConnected && (
        <p style={{ color: "#b42318" }}>
          The frontend error was triggered, but the backend API route did not
          respond. Check the dev server logs.
        </p>
      )}

      <p style={{ fontSize: "12px", opacity: 0.8 }}>
        Make sure <code>NEXT_PUBLIC_SENTRY_DSN</code> is set in{" "}
        <code>.env.local</code>.
      </p>
    </main>
  );
}
