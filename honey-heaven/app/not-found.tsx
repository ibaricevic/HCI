import Link from "next/link";
import { Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="honeycomb-bg flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center gap-4 bg-honey-cream-dark px-4 text-center">
      <Compass className="h-12 w-12 text-honey-brown-light/40" aria-hidden="true" />
      <h1 className="font-serif text-3xl font-bold text-honey-brown sm:text-4xl">
        Page not found
      </h1>
      <p className="max-w-sm text-honey-brown-light/80">
        We couldn&apos;t find the page you&apos;re looking for. It may have moved, or the
        link might be out of date.
      </p>
      <div className="mt-2 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-lg bg-honey-indigo px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-honey-indigo/90"
        >
          Back to Home
        </Link>
        <Link
          href="/shop"
          className="rounded-lg border-2 border-honey-brown/20 bg-white/60 px-6 py-3 text-sm font-semibold text-honey-brown transition-colors hover:bg-white"
        >
          Visit the Shop
        </Link>
      </div>
    </div>
  );
}
