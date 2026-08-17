import Link from "next/link";
import { Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="honeycomb-bg flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center gap-4 bg-honey-cream-dark px-4 text-center">
      <span className="clip-hex flex h-16 w-16 items-center justify-center bg-honey-amber/15">
        <Compass className="h-7 w-7 text-honey-brown" aria-hidden="true" />
      </span>
      <h1 className="font-display text-3xl font-bold text-honey-brown sm:text-4xl">
        Page not found
      </h1>
      <p className="max-w-sm text-honey-brown-light/80">
        We couldn&apos;t find the page you&apos;re looking for. It may have moved, or the
        link might be out of date.
      </p>
      <div className="mt-2 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-full bg-honey-indigo px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-honey-indigo/90"
        >
          Back to Home
        </Link>
        <Link
          href="/shop"
          className="rounded-full border-2 border-honey-brown/20 bg-white/60 px-6 py-3 text-sm font-semibold text-honey-brown transition-colors hover:bg-white"
        >
          Visit the Shop
        </Link>
      </div>
    </div>
  );
}
