import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-20 text-center">
      <h1 className="font-display text-3xl font-bold text-honey-brown">Post not found</h1>
      <p className="mt-3 text-honey-brown-light/80">
        This post doesn&apos;t exist, or may have been moved.
      </p>
      <Link
        href="/blog"
        className="mt-6 inline-block rounded-full bg-honey-indigo px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-honey-indigo/90"
      >
        Back to Journal
      </Link>
    </div>
  );
}
