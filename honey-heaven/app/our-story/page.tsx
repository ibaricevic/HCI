import type { Metadata } from "next";
import Image from "next/image";
import Timeline from "@/components/our-story/Timeline";
import SectionHeading from "@/components/common/SectionHeading";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Three generations of the Barić family keeping bees in Istria, Croatia — how Honey Heaven started, and how our honey is made from hive to jar.",
};

const familyMembers = [
  {
    name: "Josip Barić",
    role: "Head Beekeeper, 2nd generation",
    bio: "Took over the apiary from his father in the early 2000s and has since tripled the number of hives, while keeping every harvest hand-extracted.",
    image: "https://picsum.photos/seed/josip-baric/400/400",
  },
  {
    name: "Mia Barić",
    role: "Production & Recipes",
    bio: "Runs the processing and bottling side of the farm, and writes most of what ends up on our journal — recipes included.",
    image: "https://picsum.photos/seed/mia-baric/400/400",
  },
  {
    name: "Petra Barić",
    role: "Visits & Workshops",
    bio: "The newest generation, back from studying tourism management, now hosts every farm tour and beekeeping workshop we run.",
    image: "https://picsum.photos/seed/petra-baric/400/400",
  },
];

export default function OurStoryPage() {
  return (
    <div>
      {/* Hero */}
      <section className="honeycomb-bg bg-honey-cream-dark py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-honey-indigo">
            Our Story
          </span>
          <h1 className="mt-3 font-serif text-4xl font-bold text-honey-brown sm:text-5xl">
            Three generations, one apiary in Istria
          </h1>
          <p className="mt-4 text-lg text-honey-brown-light/90">
            Honey Heaven has never been anything other than a family farm —
            just a slightly bigger one than when my grandfather started it.
          </p>
        </div>
      </section>

      {/* Family history */}
      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              src="https://picsum.photos/seed/honey-heaven-history/800/600"
              alt="An old wooden beehive box from the original apiary, still in use"
              fill
              sizes="(min-width: 1024px) 480px, 90vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col gap-4 text-honey-brown-light/90">
            <p>
              My grandfather kept a dozen hives behind his house in a small
              village outside Poreč, mostly for the family and a few
              neighbors. There was no shop, no labels — just jars passed
              around and refilled.
            </p>
            <p>
              My father grew that into something closer to a proper farm:
              more hives, a small processing room, and eventually a stall at
              the local market. He&apos;s the one who started moving colonies
              seasonally — first to the lavender fields, later to the
              chestnut forests further inland — chasing whatever was in
              bloom.
            </p>
            <p>
              Today we run close to a hundred hives across Istria and
              Dalmatia, still by hand, still as a family. Nothing here is
              automated or outsourced — every jar you buy from us has been
              through the hands of someone whose name is on this page.
            </p>
          </div>
        </div>
      </section>

      {/* Production process timeline */}
      <section className="honeycomb-bg bg-honey-cream-dark py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="From hive to jar"
            title="How our honey is made"
            description="The same four steps, every harvest, for three generations."
          />
          <div className="mt-10">
            <Timeline />
          </div>
        </div>
      </section>

      {/* Meet the family */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Meet the family"
          title="Who's actually behind the jars"
          align="center"
          className="mx-auto"
        />
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {familyMembers.map((member) => (
            <div
              key={member.name}
              className="flex flex-col items-center gap-3 rounded-2xl border border-honey-cream-dark bg-white p-6 text-center"
            >
              <div className="relative h-24 w-24 overflow-hidden rounded-full">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </div>
              <h3 className="font-serif text-lg font-semibold text-honey-brown">
                {member.name}
              </h3>
              <p className="text-xs font-semibold uppercase tracking-wide text-honey-indigo">
                {member.role}
              </p>
              <p className="text-sm text-honey-brown-light/90">{member.bio}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
