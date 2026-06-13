"use client";

import React from "react";
import { ArrowRight, Star } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeUp } from "@/components/animations/FadeUp";
import { StaggerChildren } from "@/components/animations/StaggerChildren";
import { Button } from "@/components/ui/Button";
import { IMAGES } from "@/lib/images";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";

interface DrinkCardProps {
  name: string;
  description: string;
  price: number;
  image: string;
  tag: string;
}

const featuredDrinksList: DrinkCardProps[] = [
  {
    name: "Velvet Latte",
    description: "Espresso combined with steamed milk, Madagascar vanilla, and edible gold flakes.",
    price: 5.50,
    image: IMAGES.latte,
    tag: "Signature"
  },
  {
    name: "Caramel Cappuccino",
    description: "Equal parts espresso, steamed milk, and foam, topped with organic caramel drizzle.",
    price: 5.00,
    image: IMAGES.cappuccino,
    tag: "Bestseller"
  },
  {
    name: "Cold Brew Reserve",
    description: "Slow-steeped for 20 hours in cold water, delivering a rich chocolate finish.",
    price: 5.00,
    image: IMAGES.coldBrew,
    tag: "Crafted"
  },
  {
    name: "Mocha Delight",
    description: "Single-origin espresso blended with 72% dark cocoa and whipped chocolate foam.",
    price: 5.50,
    image: IMAGES.mocha,
    tag: "Indulgence"
  }
];

export function FeaturedDrinks() {
  return (
    <section className="py-24 px-4 md:px-8 bg-[var(--bg)] border-b border-[var(--border-color)]">
      <div className="container mx-auto max-w-7xl">
        <SectionHeading
          title="Featured Craft Creations"
          subtitle="Savor the taste of our most popular award-winning beverages, meticulously prepared by certified specialty baristas."
          label="Our Favorites"
        />

        <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12">
          {featuredDrinksList.map((drink, index) => (
            <FadeUp key={index} y={30} className="group h-full">
              <div className="flex flex-col h-full rounded-3xl border border-[var(--border-color)] bg-[var(--surface)] overflow-hidden shadow-[var(--card-shadow)] hover:shadow-[var(--card-shadow-hover)] transition-all duration-500 group-hover:-translate-y-2">
                {/* Image Section */}
                <div className="relative aspect-square overflow-hidden bg-zinc-900">
                  <ResponsiveImage
                    src={drink.image}
                    alt={drink.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Tag */}
                  <span className="absolute top-4 left-4 bg-[var(--color-caramel)] dark:text-white text-neutral-900 text-[10px] font-semibold uppercase tracking-widest px-3 py-1 rounded-full border border-white/10 dark:border-white/10 border-neutral-900/10 shadow-md">
                    {drink.tag}
                  </span>
                </div>

                {/* Details Section */}
                <div className="p-6 flex flex-col flex-grow justify-between gap-4">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-heading font-bold text-xl text-[var(--fg)] group-hover:text-[var(--color-caramel)] transition-colors">
                        {drink.name}
                      </h3>
                      <span className="font-heading font-bold text-lg text-[var(--color-caramel)]">
                        ${drink.price.toFixed(2)}
                      </span>
                    </div>
                    <p className="text-xs md:text-sm text-[var(--muted-color)] leading-relaxed line-clamp-2">
                      {drink.description}
                    </p>
                  </div>
                  
                  <div className="flex items-center justify-between border-t border-[var(--border-color)] pt-4 mt-auto">
                    <div className="flex items-center gap-1 text-[var(--color-caramel)] text-xs font-semibold uppercase tracking-wider">
                      <Star size={14} className="fill-[var(--color-caramel)]" />
                      <span>4.9 (120+ reviews)</span>
                    </div>
                  </div>
                </div>
              </div>
            </FadeUp>
          ))}
        </StaggerChildren>

        <div className="flex justify-center mt-12">
          <Button href="/menu" variant="outline">
            View Full Menu
            <ArrowRight size={16} className="ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}

export default FeaturedDrinks;
