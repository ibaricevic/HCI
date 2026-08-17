import { Leaf, Home, Sprout, MapPin } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading";
import Reveal from "@/components/common/Reveal";

const secondaryReasons = [
  {
    icon: Leaf,
    title: "100% Natural",
    description:
      "Never heated above hive temperature, never blended with syrup — just honey, filtered and jarred.",
  },
  {
    icon: Sprout,
    title: "Sustainable & Bee-Friendly",
    description:
      "We leave enough honey in every hive for the colony to winter on, and never treat with harsh chemicals.",
  },
  {
    icon: MapPin,
    title: "Local to Croatia",
    description:
      "Harvested across Istria and Dalmatia — from acacia valleys to lavender fields on Hvar.",
  },
];

export default function WhyOurHoney() {
  return (
    <section className="honeycomb-bg bg-honey-cream-dark py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Honey the way it used to be made"
          align="center"
          className="mx-auto"
        />

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-5 lg:items-stretch">
          {/* The core claim gets the room to breathe, not an equal-sized box. */}
          <Reveal className="lg:col-span-2">
            <div className="flex h-full flex-col justify-center gap-4 rounded-2xl border border-honey-brown/10 bg-white p-8 lg:p-10">
              <div className="clip-hex flex h-14 w-14 items-center justify-center bg-honey-amber/20">
                <Home className="h-7 w-7 text-honey-brown" aria-hidden="true" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-honey-brown">
                Family-Run, Three Generations
              </h3>
              <p className="text-base text-honey-brown-light/90">
                Every hive is tended by hand by the same family — no outside labor,
                nothing automated or outsourced. My grandfather taught my father,
                and my father taught me.
              </p>
            </div>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-3">
            <div className="flex h-full flex-col divide-y divide-honey-cream-dark rounded-2xl border border-honey-brown/10 bg-white">
              {secondaryReasons.map((reason) => (
                <div key={reason.title} className="flex items-start gap-4 p-6">
                  <div className="clip-hex flex h-10 w-10 shrink-0 items-center justify-center bg-honey-amber/20">
                    <reason.icon className="h-5 w-5 text-honey-brown" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-honey-brown">
                      {reason.title}
                    </h3>
                    <p className="mt-1 text-sm text-honey-brown-light/90">
                      {reason.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
