"use client";

import { useEffect } from "react";
import Link from "next/link";
import { TriangleAlert } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // In a real deployment this would report to an error-tracking service.
    console.error(error);
  }, [error]);

  return (
    <div className="honeycomb-bg flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center gap-4 bg-honey-cream-dark px-4 text-center">
      <TriangleAlert className="h-12 w-12 text-honey-brown-light/40" aria-hidden="true" />
      <h1 className="font-serif text-3xl font-bold text-honey-brown sm:text-4xl">
        Something went wrong
      </h1>
      <p className="max-w-sm text-honey-brown-light/80">
        Sorry about that — an unexpected error occurred. Try again, or head back to the
        homepage.
      </p>
      <div className="mt-2 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="rounded-lg bg-honey-indigo px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-honey-indigo/90"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="rounded-lg border-2 border-honey-brown/20 bg-white/60 px-6 py-3 text-sm font-semibold text-honey-brown transition-colors hover:bg-white"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
