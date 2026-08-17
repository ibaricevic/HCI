import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/common/Reveal";

export default function AboutTeaser() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
        <Reveal variant="left" className="order-2 lg:order-1">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
            <Image
              src="/images/farm/beekeeper-family.jpg"
              alt="The Honey Heaven family tending to hives at their apiary in Istria"
              fill
              sizes="(min-width: 1024px) 540px, 90vw"
              className="object-cover"
            />
            <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 shadow-sm">
              <span className="clip-hex h-2.5 w-2.5 bg-honey-indigo" aria-hidden="true" />
              <span className="batch-stamp text-[11px] font-medium text-honey-brown">
                3RD GENERATION · POREČ, ISTRIA
              </span>
            </div>
          </div>
        </Reveal>
        <Reveal variant="right" className="order-1 lg:order-2">
          <div className="flex flex-col gap-4">
            <h2 className="font-display text-3xl font-semibold text-honey-brown sm:text-4xl">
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
              className="group inline-flex w-fit items-center gap-2 font-semibold text-honey-indigo hover:underline"
            >
              Read our full story
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
