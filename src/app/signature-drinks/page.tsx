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
        <div className="container mx-auto max-w-6xl flex flex-col gap-32 md:gap-40">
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
                <div className="lg:col-span-6">
                  <FadeUp y={25}>
                    <div className="flex flex-col gap-10">
                      {/* Header */}
                      <div>
                        <span className="text-xs font-semibold uppercase tracking-widest text-[var(--color-caramel)]">
                          {drink.tagline}
                        </span>

                        <h2 className="text-3xl md:text-4xl font-bold font-heading text-[var(--fg)] mt-3 mb-5">
                          {drink.name}
                        </h2>

                        {/* Accent Line */}
                        <div
                          className="h-1 w-24 rounded-full"
                          style={{ backgroundColor: drink.color }}
                        />
                      </div>

                      {/* Description */}
                      <div>
                        <p className="text-base text-[var(--fg)] font-medium leading-relaxed">
                          {drink.description}
                        </p>
                      </div>

                      {/* Story Card */}
                      <div className="border-l-2 border-[var(--color-caramel)]/40 bg-[var(--surface-hover)]/30 rounded-r-xl px-5 py-5">
                        <div className="flex flex-col gap-4">
                          <h4 className="font-heading font-semibold text-base text-[var(--fg)] flex items-center gap-2">
                            <Coffee
                              size={16}
                              className="text-[var(--color-caramel)]"
                            />
                            The Story Behind the Cup
                          </h4>

                          <p className="text-sm text-[var(--muted-color)] leading-relaxed italic">
                            &quot;{drink.story}&quot;
                          </p>
                        </div>
                      </div>

                      {/* Ingredients */}
                      <div className="flex flex-col gap-4">
                        <h4 className="font-heading font-semibold text-base text-[var(--fg)] flex items-center gap-2">
                          <Layers
                            size={16}
                            className="text-[var(--color-caramel)]"
                          />
                          Key Ingredients
                        </h4>

                        <div className="flex flex-wrap gap-3">
                          {drink.ingredients.map((ing) => (
                            <span
                              key={ing}
                              className="text-xs font-medium text-[var(--fg)]
        border border-[var(--border-color)]
        bg-[var(--surface)]
        px-4 py-2 rounded-full shadow-sm"
                            >
                              {ing}
                            </span>
                          ))}
                        </div>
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
