import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="honeycomb-bg relative overflow-hidden bg-honey-cream-dark">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-10 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-6" style={{ animation: "hex-in 0.7s cubic-bezier(0.16,1,0.3,1) both" }}>
          <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-honey-brown sm:text-5xl lg:text-[3.4rem]">
            Raw honey, straight from our hives to your table.
          </h1>
          <p className="max-w-lg text-lg text-honey-brown-light/90">
            For three generations, our family has kept bees across Istria and
            Dalmatia — harvesting honey, propolis and royal jelly the slow
            way, with nothing added and nothing rushed.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/shop"
              className="group inline-flex items-center gap-2 rounded-full bg-honey-indigo px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-honey-indigo/90"
            >
              Shop Now
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
            <Link
              href="/our-story"
              className="inline-flex items-center gap-2 rounded-full border-2 border-honey-brown/15 bg-white/70 px-6 py-3 text-sm font-semibold text-honey-brown transition-colors hover:bg-white"
            >
              Our Story
            </Link>
          </div>
          <p className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-sm text-honey-brown-light/80">
            <span>
              <strong className="font-display font-bold text-honey-brown">~100</strong> hives, hand-tended
            </span>
            <span className="clip-hex h-1.5 w-1.5 shrink-0 bg-honey-brown/25" aria-hidden="true" />
            <span>
              <strong className="font-display font-bold text-honey-brown">6</strong> honey varieties
            </span>
            <span className="clip-hex h-1.5 w-1.5 shrink-0 bg-honey-brown/25" aria-hidden="true" />
            <span>
              <strong className="font-display font-bold text-honey-brown">0</strong> outside labor, ever
            </span>
          </p>
        </div>

        {/* Hex cluster: one tall lead cell + two supporting cells, echoing
            the comb lattice rather than a single rectangular hero photo. */}
        <div
          className="relative mx-auto grid w-full max-w-md grid-cols-2 gap-3 lg:max-w-none"
          style={{ animation: "hex-in 0.8s cubic-bezier(0.16,1,0.3,1) 0.12s both" }}
        >
          <div className="clip-hex-tall relative col-span-1 row-span-2 aspect-[3/4] w-full overflow-hidden shadow-xl">
            <Image
              src="/images/products/raw-honeycomb.jpg"
              alt="Raw honeycomb cut fresh from the hive, wax cappings still intact"
              fill
              priority
              sizes="(min-width: 1024px) 320px, 44vw"
              className="object-cover"
            />
          </div>
          <div className="clip-hex relative aspect-square w-full overflow-hidden shadow-lg">
            <Image
              src="/images/farm/beekeeper-family.jpg"
              alt="The Honey Heaven family tending hives together at the apiary"
              fill
              sizes="(min-width: 1024px) 240px, 40vw"
              className="object-cover"
            />
          </div>
          <div className="clip-hex relative aspect-square w-full overflow-hidden shadow-lg">
            <Image
              src="/images/products/lavender-honey.jpg"
              alt="A jar of lavender honey harvested from Hvar's lavender fields"
              fill
              sizes="(min-width: 1024px) 240px, 40vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
