"use client";

import { useState } from "react";
import Image from "next/image";

export default function ProductGallery({
  images,
  name,
}: {
  images: string[];
  name: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="flex flex-col gap-3">
      <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-honey-cream-dark">
        <Image
          src={images[activeIndex]}
          alt={name}
          fill
          priority
          sizes="(min-width: 1024px) 520px, 90vw"
          className="object-cover"
        />
      </div>
      {images.length > 1 && (
        <div className="flex gap-3" role="tablist" aria-label={`${name} gallery`}>
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              role="tab"
              aria-selected={index === activeIndex}
              aria-label={`Show image ${index + 1} of ${images.length}`}
              onClick={() => setActiveIndex(index)}
              className={`relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 transition-colors ${
                index === activeIndex
                  ? "border-honey-indigo"
                  : "border-transparent hover:border-honey-cream-dark"
              }`}
            >
              <Image src={image} alt="" fill sizes="80px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
