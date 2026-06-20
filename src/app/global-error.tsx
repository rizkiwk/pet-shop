"use client";

import { useEffect } from "react";

/**
 * Last-resort fallback if the root layout itself crashes. It replaces the whole
 * document, so it ships its own <html>/<body> with inline styles.
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "system-ui, sans-serif",
          background: "#fbfaf7",
          color: "#334155",
          textAlign: "center",
          padding: "2rem",
        }}
      >
        <h1 style={{ fontSize: "1.75rem", color: "#0f172a", margin: 0 }}>
          Something went wrong
        </h1>
        <p style={{ marginTop: "0.75rem", maxWidth: "28rem" }}>
          The page failed to load. Please try again.
        </p>
        <button
          type="button"
          onClick={reset}
          style={{
            marginTop: "1.5rem",
            border: "none",
            borderRadius: "9999px",
            background: "#0d9488",
            color: "#fff",
            padding: "0.75rem 1.5rem",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Try again
        </button>
      </body>
    </html>
  );
}
