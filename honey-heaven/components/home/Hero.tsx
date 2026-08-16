import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="honeycomb-bg relative overflow-hidden bg-honey-cream-dark">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-6">
          <span className="w-fit rounded-full bg-honey-amber/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-honey-brown">
            Family-run apiary · Croatia
          </span>
          <h1 className="font-serif text-4xl font-bold leading-tight text-honey-brown sm:text-5xl lg:text-6xl">
            Raw honey, straight from our hives to your table.
          </h1>
          <p className="max-w-lg text-lg text-honey-brown-light/90">
            For three generations, our family has kept bees across Istria and
            Dalmatia — harvesting honey, propolis and royal jelly the slow way,
            with nothing added and nothing rushed.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/shop"
              className="rounded-lg bg-honey-indigo px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-honey-indigo/90"
            >
              Shop Now
            </Link>
            <Link
              href="/our-story"
              className="rounded-lg border-2 border-honey-brown/20 bg-white/60 px-6 py-3 text-sm font-semibold text-honey-brown transition-colors hover:bg-white"
            >
              Our Story
            </Link>
          </div>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-[2rem] shadow-xl lg:max-w-none">
          <Image
            src="https://picsum.photos/seed/honey-heaven-hero/900/900"
            alt="Wooden frame covered in honeycomb, fresh from the hive"
            fill
            priority
            sizes="(min-width: 1024px) 480px, 90vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
