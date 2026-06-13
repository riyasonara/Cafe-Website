"use client";

import React from "react";
import { motion } from "motion/react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerChildren } from "@/components/animations/StaggerChildren";
import { FadeUp } from "@/components/animations/FadeUp";
import { SOCIAL_LINKS } from "@/lib/constants";
import { IMAGES } from "@/lib/images";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";

export function InstagramPreview() {
  const images = [
    { src: IMAGES.interior, alt: "Cozy café interior seating" },
    { src: IMAGES.espresso, alt: "Espresso pour close-up" },
    { src: IMAGES.croissant, alt: "Freshly baked warm croissants" },
    { src: IMAGES.cappuccino, alt: "Micro-foamed rosette latte art" },
    { src: IMAGES.avocadoToast, alt: "Sourdough avocado toast breakfast" },
    { src: IMAGES.coldBrew, alt: "Crystal glass filled cold brew coffee" },
  ];

  return (
    <section className="py-24 px-4 md:px-8 bg-[var(--surface)] border-b border-[var(--border-color)]">
      <div className="container mx-auto max-w-7xl">
        <SectionHeading
          title="Share Your Crafted Moments"
          subtitle="Tag your photos with #VelvetRoast on Instagram to get featured on our page and stand a chance to win a free monthly brewing lot."
          label="Instagram Feed"
        />

        <StaggerChildren className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {images.map((img, idx) => (
            <FadeUp key={idx} y={20} className="group aspect-square relative overflow-hidden rounded-2xl bg-[var(--panel-dark)]">
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full h-full cursor-pointer"
              >
                <ResponsiveImage
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                  className="transition-transform duration-700 ease-out group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-[var(--scrim-strong)] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    className="rounded-full border border-[var(--on-media-border)] bg-[var(--on-media-bg)] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[var(--on-media)] backdrop-blur-sm"
                  >
                    View Post
                  </motion.div>
                </div>
              </a>
            </FadeUp>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}

export default InstagramPreview;
