import { Home, Sun, Filter, Package, type LucideIcon } from "lucide-react";
import Reveal from "@/components/common/Reveal";

interface TimelineStep {
  icon: LucideIcon;
  title: string;
  description: string;
  season: string;
  /** Seasonal accent token (app/globals.css) — the light shift the direction
   * contract names, carried through the hive-to-jar story. */
  accent: string;
}

const steps: TimelineStep[] = [
  {
    icon: Home,
    title: "Apiary",
    season: "Spring",
    accent: "var(--season-spring)",
    description:
      "Every colony is inspected as the almond and cherry blossoms open — checking the queen, cleaning frames, and adding supers before the first bloom.",
  },
  {
    icon: Sun,
    title: "Harvest",
    season: "Summer",
    accent: "var(--season-summer)",
    description:
      "Frames are pulled by hand once capped, moving hives between acacia valleys, lavender fields and chestnut forests as each variety comes into bloom.",
  },
  {
    icon: Filter,
    title: "Processing",
    season: "Late Summer",
    accent: "var(--season-late-summer)",
    description:
      "Honey is uncapped and slowly cold-extracted, then rested and strained through a coarse filter — never heated, never rushed.",
  },
  {
    icon: Package,
    title: "Packaging",
    season: "Year-Round",
    accent: "var(--season-year-round)",
    description:
      "Jarred, labeled and boxed by hand at the farm, a batch at a time, ready for the shop or to travel to a market stall.",
  },
];

export default function Timeline() {
  return (
    <div className="relative">
      <div
        className="absolute left-6 top-6 bottom-6 hidden w-px bg-honey-brown/15 sm:block"
        aria-hidden="true"
      />
      <ol className="flex flex-col gap-8">
        {steps.map((step, index) => (
          <Reveal as="li" key={step.title} delay={index * 100} className="relative flex gap-5 sm:gap-6">
            <div
              className="clip-hex relative z-10 flex h-12 w-12 shrink-0 items-center justify-center"
              style={{ backgroundColor: `color-mix(in srgb, ${step.accent} 25%, transparent)` }}
            >
              <step.icon className="h-5 w-5 text-honey-brown" aria-hidden="true" />
            </div>
            <div className="pb-2">
              <div className="flex items-baseline gap-3">
                <h3 className="font-display text-xl font-semibold text-honey-brown">
                  {step.title}
                </h3>
                <span
                  className="batch-stamp rounded-full px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide"
                  style={{
                    backgroundColor: `color-mix(in srgb, ${step.accent} 18%, transparent)`,
                    color: "var(--color-honey-brown)",
                  }}
                >
                  {step.season}
                </span>
              </div>
              <p className="mt-1 max-w-xl text-sm text-honey-brown-light/90">
                {step.description}
              </p>
            </div>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}
