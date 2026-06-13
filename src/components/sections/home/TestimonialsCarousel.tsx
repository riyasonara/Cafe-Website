"use client";

import React, { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StarRating } from "@/components/ui/StarRating";
import { testimonials } from "@/data/testimonials";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";

export function TestimonialsCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center" }, [
    Autoplay({ delay: 5000, stopOnInteraction: false })
  ]);
  const [prevBtnEnabled, setPrevBtnEnabled] = useState(false);
  const [nextBtnEnabled, setNextBtnEnabled] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((index: number) => emblaApi && emblaApi.scrollTo(index), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
    setPrevBtnEnabled(emblaApi.canScrollPrev());
    setNextBtnEnabled(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const sync = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
      setPrevBtnEnabled(emblaApi.canScrollPrev());
      setNextBtnEnabled(emblaApi.canScrollNext());
      setScrollSnaps(emblaApi.scrollSnapList());
    };
    const rafId = window.requestAnimationFrame(sync);
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      window.cancelAnimationFrame(rafId);
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  // Limit carousel items to 6 for home page
  const homeTestimonials = testimonials.slice(0, 6);

  return (
    <section className="py-24 px-4 md:px-8 bg-[var(--bg)] border-b border-[var(--border-color)] overflow-hidden">
      <div className="container mx-auto max-w-6xl relative">
        <SectionHeading
          title="Loved by Coffee Purists"
          subtitle="Read the reviews and experiences left by our regulars who find sanctuary in our craft beans and lounge layout."
          label="Testimonials"
        />

        {/* Embla Viewport */}
        <div className="overflow-hidden cursor-grab active:cursor-grabbing px-4" ref={emblaRef}>
          <div className="flex gap-6">
            {homeTestimonials.map((item) => (
              <div
                key={item.id}
                className="flex-shrink-0 w-full md:w-[600px] bg-[var(--surface)] border border-[var(--border-color)] rounded-3xl p-8 md:p-10 shadow-[var(--card-shadow)] relative flex flex-col gap-6"
              >
                {/* Quote Icon overlay */}
                <Quote size={40} className="absolute right-8 top-8 text-[var(--color-caramel)]/10" />

                {/* Rating */}
                <StarRating rating={item.rating} />

                {/* Content */}
                <p className="text-sm md:text-base text-[var(--fg)] leading-relaxed italic">
                  &quot;{item.review}&quot;
                </p>

                {/* Profile detail */}
                <div className="flex items-center gap-4 mt-auto border-t border-[var(--border-color)] pt-6">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden border border-[var(--color-caramel)]/20">
                    <ResponsiveImage
                      src={item.avatar}
                      alt={item.name}
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-col">
                    <h4 className="font-heading font-semibold text-base text-[var(--fg)]">
                      {item.name}
                    </h4>
                    {item.role && (
                      <span className="text-xs text-[var(--muted-color)]">
                        {item.role} &bull; {item.location}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Carousel Control Arrows */}
        <div className="flex items-center justify-between mt-10 px-4">
          {/* Dots */}
          <div className="flex items-center gap-2">
            {scrollSnaps.map((_, index) => (
              <button
                key={index}
                onClick={() => scrollTo(index)}
                className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                  index === selectedIndex
                    ? "bg-[var(--color-caramel)] w-6"
                    : "bg-[var(--border-color)] hover:bg-[var(--color-caramel)]/50"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={scrollPrev}
              disabled={!prevBtnEnabled}
              className="p-3 rounded-full border border-[var(--border-color)] hover:border-[var(--color-caramel)] bg-[var(--surface)] text-[var(--fg)] hover:text-[var(--color-caramel)] disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer shadow-sm"
              aria-label="Previous slide"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={scrollNext}
              disabled={!nextBtnEnabled}
              className="p-3 rounded-full border border-[var(--border-color)] hover:border-[var(--color-caramel)] bg-[var(--surface)] text-[var(--fg)] hover:text-[var(--color-caramel)] disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer shadow-sm"
              aria-label="Next slide"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default TestimonialsCarousel;
