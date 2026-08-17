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
          alt={`${name} — product photo`}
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
              className={`clip-hex relative h-20 w-20 shrink-0 overflow-hidden transition-opacity ${
                index === activeIndex
                  ? "opacity-100 ring-2 ring-honey-indigo"
                  : "opacity-60 hover:opacity-100"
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
