import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import NewsletterSignup from "@/components/home/NewsletterSignup";
import { blogPosts } from "@/lib/data/blog";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Beekeeping stories, honey recipes and notes from the hive — the Honey Heaven journal.",
};

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function BlogPage() {
  const posts = [...blogPosts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
  const [featured, ...rest] = posts;

  return (
    <div>
      <section className="honeycomb-bg bg-honey-cream-dark py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-honey-indigo">
            From our journal
          </span>
          <h1 className="mt-3 font-serif text-4xl font-bold text-honey-brown sm:text-5xl">
            Stories from the apiary
          </h1>
          <p className="mt-4 text-lg text-honey-brown-light/90">
            Beekeeping notes, honey education and recipes from our own kitchen.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Featured post */}
        <Link
          href={`/blog/${featured.slug}`}
          className="group grid grid-cols-1 gap-6 overflow-hidden rounded-2xl border border-honey-cream-dark bg-white shadow-sm transition-shadow hover:shadow-md md:grid-cols-2"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-honey-cream-dark md:aspect-auto">
            <Image
              src={featured.coverImage}
              alt={featured.title}
              fill
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <div className="flex flex-col justify-center gap-3 p-6 sm:p-10">
            <span className="w-fit rounded-full bg-honey-amber/20 px-3 py-1 text-xs font-semibold text-honey-brown">
              {featured.category}
            </span>
            <p className="text-xs text-honey-brown-light/60">
              {formatDate(featured.date)} · {featured.readTime}
            </p>
            <h2 className="font-serif text-2xl font-semibold text-honey-brown sm:text-3xl">
              {featured.title}
            </h2>
            <p className="text-honey-brown-light/90">{featured.excerpt}</p>
            <span className="mt-2 inline-flex w-fit items-center gap-2 font-semibold text-honey-indigo">
              Read more →
            </span>
          </div>
        </Link>

        {/* Recent posts */}
        <h3 className="mt-16 font-serif text-2xl font-semibold text-honey-brown">
          More from the journal
        </h3>
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-honey-cream-dark bg-white shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-honey-cream-dark">
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  fill
                  sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 90vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col gap-2 p-5">
                <span className="w-fit rounded-full bg-honey-amber/20 px-2.5 py-1 text-xs font-semibold text-honey-brown">
                  {post.category}
                </span>
                <h4 className="font-serif text-lg font-semibold leading-snug text-honey-brown">
                  {post.title}
                </h4>
                <p className="line-clamp-2 flex-1 text-sm text-honey-brown-light/90">
                  {post.excerpt}
                </p>
                <p className="text-xs text-honey-brown-light/60">
                  {formatDate(post.date)} · {post.readTime}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <NewsletterSignup />
    </div>
  );
}
