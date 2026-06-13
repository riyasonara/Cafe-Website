"use client";

import React from "react";
import { motion } from "motion/react";
import { TextReveal } from "@/components/animations/TextReveal";
import { FadeUp } from "@/components/animations/FadeUp";
import { IMAGES } from "@/lib/images";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";

export function AboutHero() {
  return (
    <section className="relative py-28 md:py-36 px-4 md:px-8 bg-[var(--panel-dark)] text-[var(--on-media)] overflow-hidden select-none">
      {/* Background Image Overlay */}
      <div className="absolute inset-0 z-0">
        <ResponsiveImage
          src={IMAGES.interior}
          alt="Velvet Roast coffee lounge interior"
          fill
          priority
          plain
          sizes="100vw"
          className="scale-105 opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--panel-dark)] via-[var(--panel-dark)]/80 to-transparent" />
      </div>

      <div className="container mx-auto max-w-4xl relative z-10 text-center flex flex-col items-center gap-6">
        <motion.span
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 0.8, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-xs font-semibold uppercase tracking-widest text-[var(--color-caramel)]"
        >
          Discover Velvet Roast
        </motion.span>
        <h1 className="text-4xl md:text-6xl font-bold font-heading text-[var(--on-media)] leading-tight">
          <TextReveal text="Our Legacy & Craft" />
        </h1>
        <div className="section-divider my-2" />
        <FadeUp delay={0.6} y={20}>
          <p className="max-w-xl text-[var(--on-media-muted)] text-sm md:text-base leading-relaxed">
            From a humble coffee cart in 2010 to a sanctuary of specialty coffee lovers today, explore the team, timeline, and philosophy driving our brewing culture.
          </p>
        </FadeUp>
      </div>
    </section>
  );
}

export default AboutHero;
