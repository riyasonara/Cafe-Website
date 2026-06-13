"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ZoomIn } from "lucide-react";
import { PageTransition } from "@/components/animations/PageTransition";
import { galleryImages } from "@/data/gallery";
import { PageHero } from "@/components/ui/PageHero";
import { PAGE_HERO_IMAGES } from "@/lib/images";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const categories = [
    { id: "all", label: "All Photos" },
    { id: "interior", label: "Interior" },
    { id: "drinks", label: "Drinks" },
    { id: "food", label: "Bakery & Food" },
    { id: "barista", label: "Brewing Process" }
  ];

  const filteredImages = activeCategory === "all"
    ? galleryImages
    : galleryImages.filter(img => img.category === activeCategory);

  return (
    <PageTransition>
      <PageHero
        eyebrow="Visual Gallery"
        title="Captured Moments"
        description="Peek inside our micro-roastery, cozy lounge benches, micro-foamed latte pours, and fresh butter pastries."
        image={PAGE_HERO_IMAGES.gallery}
      />

      {/* Grid Display */}
      <section className="py-20 px-4 md:px-8 bg-[var(--bg)] min-h-[60vh]">
        <div className="container mx-auto max-w-7xl">
          {/* Categories Tab Row */}
          <div className="flex flex-wrap justify-center items-center gap-2 mb-12 border-b border-[var(--border-color)] pb-6 max-w-2xl mx-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? "bg-[var(--color-caramel)] text-[var(--button-primary-fg)] shadow-md"
                    : "bg-[var(--surface)] text-[var(--fg)] border border-[var(--border-color)] hover:bg-[var(--surface-hover)]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Masonry Columns */}
          <motion.div
            layout
            className="masonry-grid"
          >
            <AnimatePresence mode="popLayout">
              {filteredImages.map((img) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  key={img.id}
                  onClick={() => setLightboxImage(img.src)}
                  className="group relative overflow-hidden rounded-2xl bg-[var(--panel-dark)] border border-[var(--border-color)] cursor-pointer shadow-[var(--card-shadow)] hover:shadow-[var(--card-shadow-hover)] transition-all duration-300"
                >
                  <div className="relative w-full" style={{ aspectRatio: `${img.width} / ${img.height}` }}>
                    <ResponsiveImage
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      className="transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-[var(--scrim-strong)] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="p-3 rounded-full bg-[var(--on-media-bg)] text-[var(--on-media)] border border-[var(--on-media-border)] backdrop-blur-sm transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <ZoomIn size={18} />
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxImage && (
          <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.9 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxImage(null)}
              className="absolute inset-0 bg-[var(--scrim-strong)] backdrop-blur-sm"
            />
            
            {/* Expanded Image container */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-4xl w-full max-h-[85vh] overflow-hidden rounded-2xl border border-[var(--on-media-border)] z-10 shadow-2xl flex items-center justify-center"
            >
              <button
                onClick={() => setLightboxImage(null)}
                className="absolute top-4 right-4 p-2.5 rounded-full bg-[var(--scrim)] border border-[var(--on-media-border)] text-[var(--on-media)] hover:bg-[var(--scrim-strong)] transition-colors z-20 cursor-pointer"
                aria-label="Close Lightbox"
              >
                <X size={20} />
              </button>
              
              <div className="relative w-full h-[75vh]">
                <ResponsiveImage
                  src={lightboxImage}
                  alt="Expanded gallery photo"
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
