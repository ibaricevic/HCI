import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ShareButton from "@/components/shareButton";

type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

type User = {
  id: number;
  name: string;
};

async function getPost(id: string): Promise<Post | null> {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) return null;

  const data = (await res.json()) as Partial<Post>;
  if (!data?.id || !data?.title || !data?.body) return null;

  return data as Post;
}

async function getUser(userId: number): Promise<User | null> {
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`, {
    cache: "no-store",
  });

  if (!res.ok) return null;
  return res.json();
}

async function getRelatedPosts(userId: number, currentPostId: number): Promise<Post[]> {
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/posts?userId=${userId}`,
    { cache: "no-store" }
  );

  if (!res.ok) return [];
  const posts = (await res.json()) as Post[];
  return posts.filter((p) => p.id !== currentPostId).slice(0, 3);
}

function fakeDateFromId(id: number) {
  const base = new Date("2024-02-01T12:00:00.000Z");
  base.setDate(base.getDate() + (id % 45));
  return base.toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  // ✅ Next.js 16 fix: params is a Promise
  const { id } = await params;

  const post = await getPost(id);
  if (!post) return notFound();

  const author = await getUser(post.userId);
  const related = await getRelatedPosts(post.userId, post.id);

  const displayDate = fakeDateFromId(post.id);
  const authorName = author?.name ?? "Honey Heaven Team";

  return (
    <article className="max-w-4xl mx-auto px-6 py-10">
      {/* Back */}
      <Link href="/blog" className="text-sm text-amber-700 hover:underline">
        ← Back to Blog
      </Link>

      {/* Meta row */}
      <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-gray-600">
        <span className="text-xs bg-amber-100 text-amber-800 px-2 py-1 rounded">
          Beekeeping Stories
        </span>

        <span className="flex items-center gap-2">
          <span aria-hidden>🗓</span>
          <span>{displayDate}</span>
        </span>

        <span className="text-gray-400">•</span>
        <span>By {authorName}</span>
      </div>

      {/* Title */}
      <h1 className="mt-4 text-4xl md:text-5xl font-serif leading-tight text-amber-900">
        {post.title}
      </h1>

      <hr className="my-6" />

      {/* Share */}
      <div className="flex items-center gap-3 text-sm text-gray-600">
        <span>Share:</span>
        <ShareButton />
      </div>

      {/* Hero image */}
      <div className="mt-6">
        <Image
          src={`https://picsum.photos/1200/650?random=${post.id}`}
          alt={post.title}
          width={1200}
          height={650}
          className="rounded-lg w-full object-cover"
          priority
        />
      </div>

      {/* Content */}
      <div className="mt-8 text-gray-700 leading-relaxed whitespace-pre-line">
        {post.body}
      </div>

      {/* About author */}
      <div className="mt-10 border rounded-lg p-6 bg-white shadow-sm">
        <h2 className="text-lg font-serif text-amber-900 mb-2">About the Author</h2>
        <p className="text-sm text-gray-700">
          <span className="font-semibold">{authorName}</span> shares stories and tips from life at Honey Heaven —
          from seasonal hive checks to sustainable farm living.
        </p>
      </div>

      {/* Related posts */}
      <div className="mt-16 text-center">
        <h3 className="text-2xl font-serif text-amber-900">Related Posts</h3>
        <p className="text-sm text-gray-600 mt-2">Check out more articles on our blog</p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 text-left">
          {related.map((rp) => (
            <Link
              key={rp.id}
              href={`/blog/${rp.id}`}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition"
            >
              <Image
                src={`https://picsum.photos/800/500?random=${rp.id}`}
                alt={rp.title}
                width={800}
                height={500}
                className="w-full h-[180px] object-cover"
              />
              <div className="p-4">
                <div className="text-xs bg-amber-100 text-amber-800 inline-block px-2 py-1 rounded">
                  Beekeeping Stories
                </div>
                <h4 className="mt-2 font-semibold text-gray-900 line-clamp-2">
                  {rp.title}
                </h4>
                <p className="mt-2 text-sm text-gray-600 line-clamp-2">
                  {rp.body}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-8">
          <Link
            href="/blog"
            className="inline-block bg-amber-500 text-white px-5 py-2 rounded hover:bg-amber-600"
          >
            View All Posts
          </Link>
        </div>
      </div>
    </article>
  );
}
