import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function AboutTeaser() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
        <div className="relative order-2 aspect-[4/3] w-full overflow-hidden rounded-2xl lg:order-1">
          <Image
            src="https://picsum.photos/seed/honey-heaven-family/900/700"
            alt="The Barić family tending to hives at their apiary in Istria"
            fill
            sizes="(min-width: 1024px) 540px, 90vw"
            className="object-cover"
          />
        </div>
        <div className="order-1 flex flex-col gap-4 lg:order-2">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-honey-indigo">
            About us
          </span>
          <h2 className="font-serif text-3xl font-semibold text-honey-brown sm:text-4xl">
            Three generations, one apiary.
          </h2>
          <p className="text-base text-honey-brown-light/90 sm:text-lg">
            Honey Heaven started with a handful of hives my grandfather kept
            behind his house in Istria. Today the family still tends every
            colony by hand, moving them between the acacia valleys, lavender
            fields and chestnut forests as the seasons turn — the same way
            he taught my father, and my father taught me.
          </p>
          <Link
            href="/our-story"
            className="inline-flex w-fit items-center gap-2 font-semibold text-honey-indigo hover:underline"
          >
            Read our full story
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
