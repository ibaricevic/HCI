import Image from "next/image";
import Link from "next/link";

type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

async function getPosts(): Promise<Post[]> {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
    cache: "no-store",
  });

  if (!res.ok) return [];
  return res.json();
}

export default async function BlogPage() {
  const posts = await getPosts();

  if (!posts.length) {
    return (
      <section className="max-w-6xl mx-auto px-6 py-14">
        <h1 className="text-3xl font-serif text-amber-900">Our Blog</h1>
        <p className="mt-2 text-gray-600">No posts found.</p>
      </section>
    );
  }

  const featured = posts[0];
  const recent = posts.slice(1, 7);

  return (
    <section className="px-6 py-12 max-w-7xl mx-auto">
      {/* Header */}
      <header className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-serif text-amber-900 mb-2">
          Our Blog
        </h1>
        <p className="text-gray-600 max-w-xl mx-auto">
          Stories, recipes, and tips from the world of beekeeping and
          sustainable living
        </p>
      </header>

      {/* Category tabs (visual only, like screenshot) */}
      <div className="flex flex-wrap gap-3 justify-center mb-10 text-sm">
        {["All Posts", "Beekeeping Stories", "Recipes & Wellness", "Environmental Tips"].map(
          (tab) => (
            <span
              key={tab}
              className={`px-4 py-2 rounded-full border ${
                tab === "All Posts"
                  ? "bg-white shadow-sm"
                  : "bg-transparent text-gray-700"
              }`}
            >
              {tab}
            </span>
          )
        )}
      </div>

      {/* Featured Post */}
      <div className="bg-white rounded-lg shadow-md grid md:grid-cols-2 gap-6 mb-16 p-6">
        <Image
          src={`https://picsum.photos/900/600?random=${featured.id}`}
          alt="Featured blog"
          width={900}
          height={600}
          className="rounded-lg object-cover w-full h-auto"
          priority
        />

        <div className="flex flex-col justify-center">
          <span className="text-xs bg-amber-100 text-amber-800 px-2 py-1 rounded w-fit">
            Beekeeping Stories
          </span>

          <p className="text-xs text-gray-500 mt-3">March 15, 2024</p>

          <h2 className="text-2xl md:text-3xl font-semibold mt-2 mb-3 text-amber-900">
            {featured.title}
          </h2>

          <p className="text-gray-600 mb-5">
            {featured.body.slice(0, 140)}...
          </p>

          <Link
            href={`/blog/${featured.id}`}
            className="inline-flex items-center gap-2 bg-amber-500 text-white px-4 py-2 rounded hover:bg-amber-600 w-fit"
          >
            Read More <span aria-hidden>→</span>
          </Link>
        </div>
      </div>

      {/* Recent Posts */}
      <h3 className="text-2xl font-serif text-center mb-8 text-amber-900">
        Recent Posts
      </h3>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {recent.map((post) => (
          <article
            key={post.id}
            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition"
          >
            <Image
              src={`https://picsum.photos/800/500?random=${post.id}`}
              alt={post.title}
              width={800}
              height={500}
              className="object-cover w-full h-[200px]"
            />

            <div className="p-4">
              <span className="text-xs bg-amber-100 text-amber-800 px-2 py-1 rounded">
                Recipes & Wellness
              </span>

              <p className="text-xs text-gray-500 mt-2">March 10, 2024</p>

              <h4 className="font-semibold mt-2 mb-2 text-gray-900 line-clamp-2">
                {post.title}
              </h4>

              <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                {post.body}
              </p>

              <Link
                href={`/blog/${post.id}`}
                className="text-amber-700 text-sm font-medium hover:underline"
              >
                Read More →
              </Link>
            </div>
          </article>
        ))}
      </div>

      {/* Newsletter section like screenshot */}
      <div className="mt-20 text-center">
        <h3 className="text-2xl font-serif text-amber-900">Never Miss a Post</h3>
        <p className="text-sm text-gray-600 mt-2 max-w-md mx-auto">
          Subscribe to our newsletter for the latest beekeeping tips, recipes,
          and farm updates
        </p>

        <button className="mt-6 bg-amber-500 text-white px-5 py-2 rounded hover:bg-amber-600">
          Subscribe Now
        </button>
      </div>
    </section>
  );
}
