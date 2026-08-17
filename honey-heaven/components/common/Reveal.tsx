"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  as?: "div" | "li";
  variant?: "up" | "scale" | "left" | "right";
  /** Stagger delay in ms — pass index * 80 or similar from a .map(). */
  delay?: number;
  className?: string;
}

/**
 * Scroll-triggered reveal, driven by IntersectionObserver rather than a
 * motion library: cheap, works with Server Components as children, and
 * respects prefers-reduced-motion globally via app/globals.css. Adds
 * `is-visible` once the element enters the viewport and never removes it
 * (a one-shot entrance, not a scrub effect).
 */
export default function Reveal({
  children,
  as = "div",
  variant = "up",
  delay = 0,
  className = "",
}: RevealProps) {
  const ref = useRef<HTMLDivElement & HTMLLIElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // If the browser has no IntersectionObserver, just show the content.
    if (typeof IntersectionObserver === "undefined") {
      node.classList.add("is-visible");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            window.setTimeout(() => node.classList.add("is-visible"), delay);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [delay]);

  if (as === "li") {
    return (
      <li ref={ref} data-reveal={variant} className={className}>
        {children}
      </li>
    );
  }

  return (
    <div ref={ref} data-reveal={variant} className={className}>
      {children}
    </div>
  );
}
