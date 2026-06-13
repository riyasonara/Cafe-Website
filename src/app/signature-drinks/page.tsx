"use client";

import React from "react";
import { Coffee, Layers } from "lucide-react";
import { PageTransition } from "@/components/animations/PageTransition";
import { FadeUp } from "@/components/animations/FadeUp";
import { ParallaxImage } from "@/components/animations/ParallaxImage";
import { signatureDrinks } from "@/data/signature-drinks";
import { PageHero } from "@/components/ui/PageHero";
import { PAGE_HERO_IMAGES } from "@/lib/images";

export default function SignatureDrinksPage() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="The Masterpieces"
        title="Signature Craft Drinks"
        description="Our baristas push boundaries with seasonal custom infusions, combining premium single-origin extraction with organic flavor notes."
        image={PAGE_HERO_IMAGES.signatureDrinks}
      />

      {/* alternating layout drink stories */}
      <section className="py-24 px-4 md:px-8 bg-[var(--bg)]">
        <div className="container mx-auto max-w-6xl flex flex-col gap-24 md:gap-32">
          {signatureDrinks.map((drink, index) => {
            const isEven = index % 2 === 0;
            return (
              <div
                key={drink.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
              >
                {/* Image Section */}
                <div
                  className={`lg:col-span-6 h-[380px] md:h-[480px] ${
                    isEven ? "" : "lg:order-last"
                  }`}
                >
                  <ParallaxImage
                    src={drink.image}
                    alt={drink.name}
                    speed={0.12}
                    width={800}
                    height={1000}
                    className="shadow-xl"
                  />
                </div>

                {/* Details Section */}
                <div className="lg:col-span-6 flex flex-col gap-5">
                  <FadeUp y={25}>
                    <span className="text-xs font-semibold uppercase tracking-widest text-[var(--color-caramel)]">
                      {drink.tagline}
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold font-heading text-[var(--fg)] mt-1 mb-3">
                      {drink.name}
                    </h2>
                    
                    {/* Color Accent Line */}
                    <div
                      className="h-1 w-24 rounded-full mb-6"
                      style={{ backgroundColor: drink.color }}
                    />
                    
                    <p className="text-sm md:text-base text-[var(--fg)] font-medium leading-relaxed mb-4">
                      {drink.description}
                    </p>
                    
                    {/* Story card block */}
                    <div className="border-l-2 border-[var(--color-caramel)]/40 pl-4 py-1.5 mb-6 bg-[var(--surface-hover)]/30 pr-4 rounded-r-xl">
                      <h4 className="font-heading font-semibold text-sm mb-1 text-[var(--fg)] flex items-center gap-2">
                        <Coffee size={14} className="text-[var(--color-caramel)]" />
                        The Story Behind the Cup
                      </h4>
                      <p className="text-xs text-[var(--muted-color)] leading-relaxed italic">
                        &quot;{drink.story}&quot;
                      </p>
                    </div>

                    {/* Ingredients list */}
                    <div>
                      <h4 className="font-heading font-semibold text-sm mb-3 text-[var(--fg)] flex items-center gap-2">
                        <Layers size={14} className="text-[var(--color-caramel)]" />
                        Key Ingredients
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {drink.ingredients.map((ing) => (
                          <span
                            key={ing}
                            className="text-[10px] md:text-xs font-medium text-[var(--fg)] border border-[var(--border-color)] bg-[var(--surface)] px-3 py-1 rounded-full shadow-sm"
                          >
                            {ing}
                          </span>
                        ))}
                      </div>
                    </div>
                  </FadeUp>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </PageTransition>
  );
}
