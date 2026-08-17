import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import NewsletterSignup from "@/components/home/NewsletterSignup";
import Reveal from "@/components/common/Reveal";
import { blogPosts } from "@/lib/data/blog";

export const metadata: Metadata = {
  title: "Journal — Beekeeping Stories & Honey Education",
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
          <h1 className="font-display text-4xl font-bold tracking-tight text-honey-brown sm:text-5xl">
            From Our Journal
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
          className="group grid grid-cols-1 gap-6 overflow-hidden rounded-2xl border border-honey-brown/10 bg-white shadow-sm transition-shadow hover:shadow-md md:grid-cols-2"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-honey-cream-dark md:aspect-auto">
            <Image
              src={featured.coverImage}
              alt={featured.title}
              fill
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <div className="flex flex-col justify-center gap-3 p-6 sm:p-10">
            <span className="w-fit rounded-full bg-honey-amber/20 px-3 py-1 text-xs font-semibold text-honey-brown">
              {featured.category}
            </span>
            <p className="batch-stamp text-xs text-honey-brown-light/85">
              {formatDate(featured.date)} · {featured.readTime}
            </p>
            <h2 className="font-display text-2xl font-semibold text-honey-brown sm:text-3xl">
              {featured.title}
            </h2>
            <p className="text-honey-brown-light/90">{featured.excerpt}</p>
            <span className="mt-2 inline-flex w-fit items-center gap-2 font-semibold text-honey-indigo">
              Read more →
            </span>
          </div>
        </Link>

        {/* Recent posts */}
        <h3 className="mt-16 font-display text-2xl font-semibold text-honey-brown">
          More from the journal
        </h3>
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((post, index) => (
            <Reveal key={post.slug} delay={index * 80}>
              <Link
                href={`/blog/${post.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-honey-brown/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-honey-cream-dark">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 90vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-2 p-5">
                  <span className="w-fit rounded-full bg-honey-amber/20 px-2.5 py-1 text-xs font-semibold text-honey-brown">
                    {post.category}
                  </span>
                  <h4 className="font-display text-lg font-semibold leading-snug text-honey-brown">
                    {post.title}
                  </h4>
                  <p className="line-clamp-2 flex-1 text-sm text-honey-brown-light/90">
                    {post.excerpt}
                  </p>
                  <p className="batch-stamp text-[11px] text-honey-brown-light/85">
                    {formatDate(post.date)} · {post.readTime}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>

      <NewsletterSignup />
    </div>
  );
}
