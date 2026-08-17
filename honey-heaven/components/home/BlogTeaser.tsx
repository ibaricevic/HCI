import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading";
import Reveal from "@/components/common/Reveal";
import { blogPosts } from "@/lib/data/blog";

export default function BlogTeaser() {
  const posts = blogPosts.slice(0, 3);

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading title="Stories from the apiary" />
        <Link
          href="/blog"
          className="group inline-flex items-center gap-1.5 text-sm font-semibold text-honey-indigo hover:underline"
        >
          Visit the journal
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post, index) => (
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
                <h3 className="font-display text-lg font-semibold leading-snug text-honey-brown">
                  {post.title}
                </h3>
                <p className="line-clamp-2 flex-1 text-sm text-honey-brown-light/90">
                  {post.excerpt}
                </p>
                <p className="batch-stamp text-[11px] text-honey-brown-light/85">
                  {new Date(post.date).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}{" "}
                  · {post.readTime}
                </p>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
