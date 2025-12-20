"use client";

import { useState } from "react";

export default function ShareButton() {
  const [copied, setCopied] = useState(false);

  async function handleShare() {
    try {
      const url = window.location.href;

      // Try native share on mobile
      
      if (navigator.share) {
        
        await navigator.share({ title: document.title, url });
        return;
      }

      // Fallback: copy link
      await navigator.clipboard.writeText(url);
      setCopied(true);

      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      // Last fallback if clipboard fails
      alert("Could not share automatically. Please copy the URL from the address bar.");
    }
  }

  return (
    <button
      className="inline-flex items-center gap-2 border rounded px-3 py-1 hover:bg-gray-50"
      onClick={handleShare}
      type="button"
    >
      🔗 {copied ? "Copied!" : "Share"}
    </button>
  );
}
