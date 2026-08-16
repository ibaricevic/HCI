import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
}

/** Consistent eyebrow + serif title + description used to open most sections. */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "items-center text-center mx-auto" : "items-start text-left";

  return (
    <div className={`flex max-w-2xl flex-col gap-3 ${alignment} ${className}`}>
      {eyebrow && (
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-honey-indigo">
          {eyebrow}
        </span>
      )}
      <h2 className="font-serif text-3xl font-semibold text-honey-brown sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="text-base text-honey-brown-light/90 sm:text-lg">{description}</p>
      )}
    </div>
  );
}
