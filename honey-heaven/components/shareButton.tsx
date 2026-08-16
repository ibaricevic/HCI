"use client";

import { useState } from "react";
import { Link2 } from "lucide-react";
import { toast } from "sonner";

export default function ShareButton() {
  const [copied, setCopied] = useState(false);

  async function handleShare() {
    try {
      const url = window.location.href;

      if (navigator.share) {
        await navigator.share({ title: document.title, url });
        return;
      }

      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      toast.error("Could not share automatically. Copy the URL from the address bar instead.");
    }
  }

  return (
    <button
      className="inline-flex items-center gap-1.5 rounded-lg border border-honey-cream-dark px-3 py-1.5 text-honey-brown transition-colors hover:bg-honey-cream"
      onClick={handleShare}
      type="button"
    >
      <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
      {copied ? "Copied!" : "Share"}
    </button>
  );
}
