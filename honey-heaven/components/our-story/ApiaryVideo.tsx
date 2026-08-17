"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";

/**
 * Real footage, but the source file is ~23MB — far too heavy to autoplay or
 * even preload on page load without hurting the "fast-loading" requirement.
 * We ship a lightweight poster image instead and only fetch the video once
 * the visitor deliberately asks to see it.
 */
export default function ApiaryVideo() {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black shadow-lg">
        <video
          src="/videos/day-at-the-apiary.mp4"
          controls
          autoPlay
          playsInline
          className="h-full w-full"
        >
          Sorry, your browser doesn&apos;t support embedded video.
        </video>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      className="group relative aspect-video w-full overflow-hidden rounded-2xl shadow-lg"
      aria-label="Play video: a day at the apiary"
    >
      <Image
        src="/images/farm/beekeeper-family.jpg"
        alt=""
        fill
        sizes="(min-width: 1024px) 900px, 90vw"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-honey-brown/30 transition-colors group-hover:bg-honey-brown/40" />
      <span className="clip-hex absolute inset-0 m-auto flex h-20 w-20 items-center justify-center bg-white text-honey-indigo shadow-xl transition-transform group-hover:scale-110">
        <Play className="h-7 w-7 translate-x-0.5 fill-current" aria-hidden="true" />
      </span>
      <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-honey-brown">
        Watch the video
      </span>
    </button>
  );
}
