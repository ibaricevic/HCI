import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, Clock, ArrowLeft } from "lucide-react";
import ShareButton from "@/components/shareButton";
import Reveal from "@/components/common/Reveal";
import ClickToPlayVideo from "@/components/common/ClickToPlayVideo";
import { blogPosts, getBlogPostBySlug, getRelatedPosts } from "@/lib/data/blog";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return { title: "Post not found" };

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { images: [{ url: post.coverImage }] },
  };
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const related = getRelatedPosts(post);

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/blog"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-honey-indigo hover:underline"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Journal
      </Link>

      <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-honey-brown-light/85">
        <span className="rounded-full bg-honey-amber/20 px-2.5 py-1 text-xs font-semibold text-honey-brown">
          {post.category}
        </span>
        <span className="flex items-center gap-1.5">
          <CalendarDays className="h-4 w-4" aria-hidden="true" />
          {formatDate(post.date)}
        </span>
        <span className="flex items-center gap-1.5">
          <Clock className="h-4 w-4" aria-hidden="true" />
          {post.readTime}
        </span>
        <span aria-hidden="true">·</span>
        <span>By {post.author}</span>
      </div>

      <h1 className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight text-honey-brown sm:text-5xl">
        {post.title}
      </h1>

      <hr className="my-6 border-honey-brown/10" />

      <div className="flex items-center gap-3 text-sm text-honey-brown-light/85">
        <span>Share:</span>
        <ShareButton />
      </div>

      <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden rounded-2xl bg-honey-cream-dark">
        <Image
          src={post.coverImage}
          alt={post.title}
          fill
          priority
          sizes="(min-width: 1024px) 800px, 90vw"
          className="object-cover"
        />
      </div>

      <div className="mt-8 flex flex-col gap-4 text-base leading-relaxed text-honey-brown-light/90">
        {post.content.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
        {post.video && (
          <figure className="my-2">
            <ClickToPlayVideo
              src={post.video.src}
              poster={post.video.poster}
              posterAlt={post.video.caption}
              label="Watch the video"
            />
            <figcaption className="mt-2 text-sm text-honey-brown-light/85">
              {post.video.caption}
            </figcaption>
          </figure>
        )}
      </div>

      <div className="mt-10 rounded-2xl border border-honey-brown/10 bg-white p-6">
        <h2 className="font-display text-lg font-semibold text-honey-brown">
          About the Author
        </h2>
        <p className="mt-2 text-sm text-honey-brown-light/90">
          <span className="font-semibold text-honey-brown">{post.author}</span> is part of
          the family behind Honey Heaven, writing about beekeeping and life at the apiary in
          Istria.
        </p>
      </div>

      {related.length > 0 && (
        <div className="mt-16">
          <h3 className="font-display text-2xl font-semibold text-honey-brown">
            Related Posts
          </h3>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((relatedPost, index) => (
              <Reveal key={relatedPost.slug} delay={index * 80}>
                <Link
                  href={`/blog/${relatedPost.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-honey-brown/10 bg-white shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-honey-cream-dark">
                    <Image
                      src={relatedPost.coverImage}
                      alt={relatedPost.title}
                      fill
                      sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 90vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <span className="w-fit rounded-full bg-honey-amber/20 px-2.5 py-1 text-xs font-semibold text-honey-brown">
                      {relatedPost.category}
                    </span>
                    <h4 className="mt-2 font-display font-semibold leading-snug text-honey-brown">
                      {relatedPost.title}
                    </h4>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      )}

      <div className="mt-10 text-center">
        <Link
          href="/blog"
          className="inline-block rounded-full bg-honey-indigo px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-honey-indigo/90"
        >
          View All Posts
        </Link>
      </div>
    </article>
  );
}
