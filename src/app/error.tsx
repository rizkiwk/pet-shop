"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw, Home } from "lucide-react";

/** Catches unexpected errors in a page so the whole app never goes blank. */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log to your monitoring service here (Sentry, etc.) in production.
    console.error(error);
  }, [error]);

  return (
    <div className="container-x flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-rose-100 text-rose-600">
        <AlertTriangle className="h-10 w-10" />
      </div>
      <h1 className="mt-6 text-3xl font-extrabold tracking-tight sm:text-4xl">
        Something went wrong
      </h1>
      <p className="mt-4 max-w-md text-lg text-slate-500">
        Sorry about that — an unexpected error occurred. You can try again or head
        back home.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button type="button" onClick={reset} className="btn-primary">
          <RotateCcw className="h-4 w-4" />
          Try again
        </button>
        <Link href="/" className="btn-secondary">
          <Home className="h-4 w-4" />
          Back home
        </Link>
      </div>
    </div>
  );
}
