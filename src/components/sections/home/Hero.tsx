"use client";

import React from "react";
import { motion } from "motion/react";
import { Coffee, ArrowRight } from "lucide-react";
import { TextReveal } from "@/components/animations/TextReveal";
import { FadeUp } from "@/components/animations/FadeUp";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { FloatingElement } from "@/components/animations/FloatingElement";
import { Button } from "@/components/ui/Button";
import { IMAGES } from "@/lib/images";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";

export function Hero() {
  return (
    <section className="relative min-h-[calc(100vh-80px)] flex items-center justify-center overflow-hidden bg-[var(--panel-dark)] px-4 md:px-8 py-20 select-none">
      {/* Background Image & Gradient overlay */}
      <div className="absolute inset-0 z-0">
        <ResponsiveImage
          src={IMAGES.hero}
          alt="Velvet Roast interior with coffee and pastries"
          fill
          priority
          plain
          sizes="100vw"
          className="scale-105 opacity-40"
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_top,var(--hero-overlay),var(--hero-overlay-soft),transparent)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--hero-overlay),transparent,var(--hero-overlay))]" />
      </div>

      {/* Floating Coffee Beans (Decorative) */}
      <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden hidden md:block">
        <FloatingElement className="absolute top-[15%] left-[10%]" duration={7} distance={20} delay={0.2}>
          <div className="flex h-12 w-12 rotate-12 items-center justify-center rounded-full border border-[var(--decor-border)] bg-[var(--decor-bg)] text-[var(--decor-fg)]">
            <Coffee size={24} />
          </div>
        </FloatingElement>
        <FloatingElement className="absolute bottom-[20%] left-[15%]" duration={9} distance={15} delay={1}>
          <div className="flex h-8 w-8 -rotate-45 items-center justify-center rounded-full border border-[var(--decor-border)] bg-[var(--decor-bg)] text-[var(--decor-fg-muted)]">
            <Coffee size={16} />
          </div>
        </FloatingElement>
        <FloatingElement className="absolute top-[25%] right-[12%]" duration={8} distance={25} delay={0.5}>
          <div className="flex h-10 w-10 rotate-45 items-center justify-center rounded-full border border-[var(--decor-border)] bg-[var(--decor-bg)] text-[var(--decor-fg-muted)]">
            <Coffee size={20} />
          </div>
        </FloatingElement>
        <FloatingElement className="absolute bottom-[25%] right-[18%]" duration={6} distance={18} delay={1.5}>
          <div className="flex h-14 w-14 -rotate-12 items-center justify-center rounded-full border border-[var(--decor-border)] bg-[var(--decor-bg)] text-[var(--decor-fg)]">
            <Coffee size={28} />
          </div>
        </FloatingElement>
      </div>

      {/* Hero Content */}
      <div className="relative z-20 text-center max-w-4xl flex flex-col items-center">
        {/* Intro pill */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[var(--color-caramel)]/30 bg-[var(--color-caramel)]/10 text-[var(--color-caramel)] text-xs font-semibold tracking-widest uppercase mb-8"
        >
          <Coffee size={14} className="animate-pulse" />
          <span>Award Winning Espresso Bar</span>
        </motion.div>

        {/* Animated Heading */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-heading text-[var(--on-media)] leading-[1.15] tracking-wide mb-6">
          <TextReveal text="Experience Coffee" delay={0.2} />
          <br />
          <TextReveal text="Beyond Ordinary" className="text-gradient" delay={0.5} />
        </h1>

        {/* Subtitle */}
        <FadeUp delay={1.2} duration={0.8} y={30}>
          <p className="text-[var(--on-media-muted)] text-base md:text-xl font-normal leading-relaxed max-w-2xl mb-12">
            Handcrafted beverages, organic single-origin roasts, and unforgettable warm moments baked fresh daily.
          </p>
        </FadeUp>

        {/* Action Buttons */}
        <FadeUp delay={1.5} duration={0.8} y={30}>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <MagneticButton>
              <Button href="/menu" size="lg" className="shadow-xl">
                Explore Menu
                <ArrowRight size={16} className="ml-1.5" />
              </Button>
            </MagneticButton>
            <MagneticButton>
              <Button href="/reservations" variant="media" size="lg">
                Reserve Table
              </Button>
            </MagneticButton>
          </div>
        </FadeUp>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 0.5, y: 0 }}
        transition={{
          opacity: { delay: 2, duration: 0.5 },
          y: { repeat: Infinity, repeatType: "reverse", duration: 1.2, ease: "easeInOut" },
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none text-[var(--on-media-subtle)] text-xs uppercase tracking-widest"
      >
        <div className="w-5 h-9 rounded-full border border-[var(--on-media-border)] flex justify-center p-1">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-1.5 h-1.5 rounded-full bg-[var(--on-media)]"
          />
        </div>
        <span>Scroll</span>
      </motion.div>
    </section>
  );
}

export default Hero;
