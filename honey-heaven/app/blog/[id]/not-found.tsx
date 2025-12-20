import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16 text-center">
      <h1 className="text-3xl font-serif text-amber-900">Post not found</h1>
      <p className="mt-3 text-gray-600">
        This post doesn’t exist, or the API did not respond.
      </p>

      <Link
        href="/blog"
        className="inline-block mt-6 bg-amber-500 text-white px-5 py-2 rounded hover:bg-amber-600"
      >
        Back to Blog
      </Link>
    </div>
  );
}
