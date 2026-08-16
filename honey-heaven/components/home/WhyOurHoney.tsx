import { Leaf, Home, Sprout, MapPin } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading";

const reasons = [
  {
    icon: Leaf,
    title: "100% Natural",
    description:
      "Never heated above hive temperature, never blended with syrup — just honey, filtered and jarred.",
  },
  {
    icon: Home,
    title: "Family-Run",
    description:
      "Every hive is tended by hand by the same family, three generations running, no outside labor.",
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
          eyebrow="Why our honey"
          title="Honey the way it used to be made"
          align="center"
          className="mx-auto"
        />
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="flex flex-col items-center gap-3 rounded-2xl bg-white p-6 text-center shadow-sm"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-honey-amber/20">
                <reason.icon className="h-6 w-6 text-honey-brown" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-lg font-semibold text-honey-brown">
                {reason.title}
              </h3>
              <p className="text-sm text-honey-brown-light/90">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
