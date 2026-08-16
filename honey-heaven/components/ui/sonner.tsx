"use client";

import { Toaster as Sonner, type ToasterProps } from "sonner";

// Honey Heaven has a single warm/light theme (no dark mode toggle), so this
// wrapper skips next-themes entirely and just fixes the toaster to "light".
const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      theme="light"
      className="toaster group"
      style={
        {
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "var(--border)",
        } as React.CSSProperties
      }
      {...props}
    />
  );
};

export { Toaster };
