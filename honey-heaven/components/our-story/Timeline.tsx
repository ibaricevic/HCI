import { Home, Sun, Filter, Package, type LucideIcon } from "lucide-react";

interface TimelineStep {
  icon: LucideIcon;
  title: string;
  description: string;
  season: string;
}

const steps: TimelineStep[] = [
  {
    icon: Home,
    title: "Apiary",
    season: "Spring",
    description:
      "Every colony is inspected as the almond and cherry blossoms open — checking the queen, cleaning frames, and adding supers before the first bloom.",
  },
  {
    icon: Sun,
    title: "Harvest",
    season: "Summer",
    description:
      "Frames are pulled by hand once capped, moving hives between acacia valleys, lavender fields and chestnut forests as each variety comes into bloom.",
  },
  {
    icon: Filter,
    title: "Processing",
    season: "Late Summer",
    description:
      "Honey is uncapped and slowly cold-extracted, then rested and strained through a coarse filter — never heated, never rushed.",
  },
  {
    icon: Package,
    title: "Packaging",
    season: "Year-Round",
    description:
      "Jarred, labeled and boxed by hand at the farm, a batch at a time, ready for the shop or to travel to a market stall.",
  },
];

export default function Timeline() {
  return (
    <div className="relative">
      <div
        className="absolute left-6 top-6 bottom-6 hidden w-px bg-honey-cream-dark sm:block"
        aria-hidden="true"
      />
      <ol className="flex flex-col gap-8">
        {steps.map((step) => (
          <li key={step.title} className="relative flex gap-5 sm:gap-6">
            <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-honey-amber/20">
              <step.icon className="h-5 w-5 text-honey-brown" aria-hidden="true" />
            </div>
            <div className="pb-2">
              <div className="flex items-baseline gap-3">
                <h3 className="font-serif text-xl font-semibold text-honey-brown">
                  {step.title}
                </h3>
                <span className="text-xs font-medium text-honey-brown-light/60">
                  {step.season}
                </span>
              </div>
              <p className="mt-1 max-w-xl text-sm text-honey-brown-light/90">
                {step.description}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
