import type { Metadata } from "next";
import Image from "next/image";
import Timeline from "@/components/our-story/Timeline";
import SectionHeading from "@/components/common/SectionHeading";
import Reveal from "@/components/common/Reveal";
import ClickToPlayVideo from "@/components/common/ClickToPlayVideo";
import { Home, FlaskConical, Compass } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Story — Three Generations of Beekeeping",
  description:
    "Three generations of the Barić family keeping bees in Istria, Croatia — how Honey Heaven started, and how our honey is made from hive to jar.",
};

const familyRoles = [
  {
    name: "Josip Barić",
    role: "Head Beekeeper, 2nd generation",
    bio: "Took over the apiary from his father in the early 2000s and has since tripled the number of hives, while keeping every harvest hand-extracted.",
    icon: Home,
  },
  {
    name: "Mia Barić",
    role: "Production & Recipes",
    bio: "Runs the processing and bottling side of the farm, and writes most of what ends up on our journal — recipes included.",
    icon: FlaskConical,
  },
  {
    name: "Petra Barić",
    role: "Visits & Workshops",
    bio: "The newest generation, back from studying tourism management, now hosts every farm tour and beekeeping workshop we run.",
    icon: Compass,
  },
];

export default function OurStoryPage() {
  return (
    <div>
      {/* Hero */}
      <section className="honeycomb-bg bg-honey-cream-dark py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl font-bold tracking-tight text-honey-brown sm:text-5xl">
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
          <Reveal variant="left">
            <div className="clip-hex-tall relative aspect-[3/4] overflow-hidden">
              <Image
                src="/images/farm/beekeeper-family.jpg"
                alt="The Barić family working together at their apiary in Istria"
                fill
                sizes="(min-width: 1024px) 480px, 90vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal variant="right" className="flex flex-col gap-4 text-honey-brown-light/90">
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
          </Reveal>
        </div>
      </section>

      {/* Production process timeline */}
      <section className="honeycomb-bg bg-honey-cream-dark py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="From hive to jar"
            description="The same four steps, every harvest, for three generations."
          />
          <div className="mt-10">
            <Timeline />
          </div>
        </div>
      </section>

      {/* A day at the apiary — real footage */}
      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          title="See a day at the apiary"
          description="A short look at what a normal working day with the hives actually looks like."
        />
        <div className="mt-8">
          <ClickToPlayVideo
            src="/videos/day-at-the-apiary.mp4"
            poster="/images/farm/beekeeper-family.jpg"
            label="Watch the video"
          />
        </div>
      </section>

      {/* Meet the family */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          title="Who's actually behind the jars"
          align="center"
          className="mx-auto"
        />
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {familyRoles.map((member, index) => (
            <Reveal key={member.name} delay={index * 90}>
              <div className="flex h-full flex-col items-center gap-3 rounded-2xl border border-honey-brown/10 bg-white p-6 text-center">
                <div className="clip-hex flex h-16 w-16 items-center justify-center bg-honey-amber/20">
                  <member.icon className="h-7 w-7 text-honey-brown" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-semibold text-honey-brown">
                  {member.name}
                </h3>
                <p className="text-xs font-semibold uppercase tracking-wide text-honey-indigo">
                  {member.role}
                </p>
                <p className="text-sm text-honey-brown-light/90">{member.bio}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
