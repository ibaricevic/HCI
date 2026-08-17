import type { ReactNode } from "react";

interface SectionHeadingProps {
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
}

/** Consistent display-face title + description used to open most sections. */
export default function SectionHeading({
  title,
  description,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "items-center text-center mx-auto" : "items-start text-left";

  return (
    <div className={`flex max-w-2xl flex-col gap-3 ${alignment} ${className}`}>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-honey-brown sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="text-base text-honey-brown-light/90 sm:text-lg">{description}</p>
      )}
    </div>
  );
}
