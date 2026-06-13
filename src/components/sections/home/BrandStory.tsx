"use client";

import React from "react";
import { ArrowRight, Check } from "lucide-react";
import { IMAGES } from "@/lib/images";
import { ParallaxImage } from "@/components/animations/ParallaxImage";
import { FadeUp } from "@/components/animations/FadeUp";
import { Button } from "@/components/ui/Button";

export function BrandStory() {
  const highlights = [
    "Direct-Trade Sourcing from Gesha & Colombia",
    "Small-Batch Roasting profiles curated weekly",
    "Eco-Friendly Composting and 100% biodegradable cups",
    "Artisanal fresh pastries baked daily by Paris-trained pastry chef",
  ];

  return (
    <section className="py-24 px-4 md:px-8 bg-[var(--surface)] border-b border-[var(--border-color)] overflow-hidden">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Image with Parallax */}
          <div className="lg:col-span-6 h-[400px] w-full md:h-[550px]">
            <ParallaxImage
              src={IMAGES.interior}
              alt="Inside our artisanal coffee roasting facility"
              speed={0.15}
              className="shadow-2xl"
            />
          </div>

          {/* Right Column: Copy & Details */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <span className="text-xs font-semibold uppercase tracking-widest text-[var(--color-caramel)]">
              Our Story
            </span>
            <h2 className="text-3xl md:text-5xl font-bold font-heading text-[var(--fg)] leading-tight">
              Belief in Quality Sourced from the Roots
            </h2>
            <div className="section-divider ml-0 mt-2 mb-4" />
            
            <p className="text-sm md:text-base text-[var(--muted-color)] leading-relaxed">
              Founded in 2010 with a vision of creating a warm cinematic space for coffee appreciation, Velvet Roast bridges the gap between global growers and local coffee lovers. We partner directly with farmers, paying far above fair-trade minimums to support sustainable shade-grown practices.
            </p>
            <p className="text-sm md:text-base text-[var(--muted-color)] leading-relaxed">
              Each cup you drink is the result of meticulous roasting, precise water calibration, and absolute dedication to the craft.
            </p>

            <ul className="flex flex-col gap-3.5 my-4">
              {highlights.map((highlight, index) => (
                <FadeUp key={index} delay={index * 0.15} y={15} className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-5 h-5 rounded-full bg-[var(--color-caramel)]/15 border border-[var(--color-caramel)]/30 flex items-center justify-center text-[var(--color-caramel)]">
                    <Check size={12} className="stroke-[3]" />
                  </div>
                  <span className="text-xs md:text-sm font-medium text-[var(--fg)]">
                    {highlight}
                  </span>
                </FadeUp>
              ))}
            </ul>

            <div className="mt-4">
              <Button href="/about" variant="primary">
                Read Brand Story
                <ArrowRight size={16} className="ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BrandStory;
