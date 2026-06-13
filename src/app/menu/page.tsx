"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { PageTransition } from "@/components/animations/PageTransition";
import { menuItems, menuCategories } from "@/data/menu";
import { Badge } from "@/components/ui/Badge";
import { formatPrice } from "@/lib/utils";
import { PageHero } from "@/components/ui/PageHero";
import { PAGE_HERO_IMAGES } from "@/lib/images";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filteredItems = activeCategory === "all"
    ? menuItems
    : menuItems.filter(item => item.category === activeCategory);

  return (
    <PageTransition>
      <PageHero
        eyebrow="The Selection"
        title="Our Cafe Menu"
        description="Savor our freshly pulled double shots, handcrafted slow brews, seasonal cold blends, organic teas, and pastries baked daily."
        image={PAGE_HERO_IMAGES.menu}
      />

      {/* Filter Tabs & Menu Grid */}
      <section className="py-20 px-4 md:px-8 bg-[var(--bg)] min-h-[60vh]">
        <div className="container mx-auto max-w-7xl">
          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center items-center gap-2 mb-16 border-b border-[var(--border-color)] pb-6 max-w-3xl mx-auto">
            <button
              onClick={() => setActiveCategory("all")}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                activeCategory === "all"
                  ? "bg-[var(--color-caramel)] dark:text-white text-neutral-900 shadow-md"
                  : "bg-[var(--surface)] text-[var(--fg)] border border-[var(--border-color)] hover:bg-[var(--surface-hover)]"
              }`}
            >
              All Items
            </button>
            {menuCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? "bg-[var(--color-caramel)] dark:text-white text-neutral-900 shadow-md"
                    : "bg-[var(--surface)] text-[var(--fg)] border border-[var(--border-color)] hover:bg-[var(--surface-hover)]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Menu Items Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  key={item.id}
                  className="group rounded-2xl overflow-hidden border border-[var(--border-color)] bg-[var(--surface)] shadow-[var(--card-shadow)] hover:shadow-[var(--card-shadow-hover)] transition-all duration-300 flex flex-col"
                >
                  {/* Photo area */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-900">
                    <ResponsiveImage
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    
                    {/* Badge overlays */}
                    <div className="absolute top-4 left-4 flex flex-col gap-1.5 z-10">
                      {item.isBestseller && (
                        <Badge variant="caramel">Bestseller</Badge>
                      )}
                      {item.isNew && (
                        <Badge variant="default" className="bg-[var(--panel-dark)] text-[var(--on-media)]">New</Badge>
                      )}
                    </div>
                  </div>

                  {/* Info details */}
                  <div className="p-6 flex flex-col flex-grow justify-between gap-4">
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="font-heading font-bold text-lg text-[var(--fg)] group-hover:text-[var(--color-caramel)] transition-colors">
                          {item.name}
                        </h3>
                        <span className="font-heading font-bold text-base text-[var(--color-caramel)]">
                          {formatPrice(item.price)}
                        </span>
                      </div>
                      <p className="text-xs md:text-sm text-[var(--muted-color)] leading-relaxed line-clamp-2">
                        {item.description}
                      </p>
                    </div>
                    
                    {/* Dietary Tags if present */}
                    {item.tags && item.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 border-t border-[var(--border-color)] pt-4 mt-auto">
                        {item.tags.map(t => (
                          <span key={t} className="text-[10px] uppercase font-semibold text-[var(--muted-color)] bg-[var(--surface-hover)] px-2.5 py-0.5 rounded-md border border-[var(--border-color)]">
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}
