"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/common/SectionHeading";
import Reveal from "@/components/common/Reveal";
import { testimonials } from "@/lib/data/testimonials";

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function TestimonialCarousel() {
  const [api, setApi] = useState<CarouselApi>();
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  useEffect(() => {
    if (!api) return;
    const update = () => {
      setCanScrollPrev(api.canScrollPrev());
      setCanScrollNext(api.canScrollNext());
    };
    update();
    api.on("select", update);
    api.on("reInit", update);
    return () => {
      api.off("select", update);
      api.off("reInit", update);
    };
  }, [api]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading title="What our customers say" />
        <div className="hidden gap-2 sm:flex">
          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            className="rounded-full border-honey-brown/20"
            onClick={() => api?.scrollPrev()}
            disabled={!canScrollPrev}
            aria-label="Previous testimonials"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            className="rounded-full border-honey-brown/20"
            onClick={() => api?.scrollNext()}
            disabled={!canScrollNext}
            aria-label="Next testimonials"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <Reveal className="mt-8">
        <Carousel setApi={setApi} opts={{ align: "start", dragFree: true }} className="w-full">
          <CarouselContent>
            {testimonials.map((testimonial) => (
              <CarouselItem
                key={testimonial.id}
                className="basis-[85%] sm:basis-1/2 lg:basis-1/3"
              >
                <figure className="flex h-full flex-col gap-4 rounded-2xl border border-honey-brown/10 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
                  <div className="flex" aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < testimonial.rating
                            ? "fill-honey-amber text-honey-amber"
                            : "fill-none text-honey-cream-dark"
                        }`}
                      />
                    ))}
                    <span className="sr-only">{testimonial.rating} out of 5 stars</span>
                  </div>
                  <blockquote className="flex-1 text-sm text-honey-brown-light/90">
                    &ldquo;{testimonial.quote}&rdquo;
                  </blockquote>
                  <figcaption className="flex items-center gap-3">
                    <div
                      className="clip-hex flex h-10 w-10 shrink-0 items-center justify-center bg-honey-indigo/10 font-display text-xs font-bold text-honey-indigo"
                      aria-hidden="true"
                    >
                      {initials(testimonial.name)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-honey-brown">
                        {testimonial.name}
                      </p>
                      {testimonial.location && (
                        <p className="text-xs text-honey-brown-light/85">
                          {testimonial.location}
                        </p>
                      )}
                    </div>
                  </figcaption>
                </figure>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </Reveal>
    </section>
  );
}
