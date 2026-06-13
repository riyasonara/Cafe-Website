"use client";

import React from "react";
import { motion } from "motion/react";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";
import { IMAGES } from "@/lib/images";

export default function NotFound() {
  return (
    <div className="relative min-h-[70vh] flex flex-col items-center justify-center overflow-hidden bg-[var(--panel-dark)] text-[var(--on-media)] px-4 text-center select-none py-16">
      <div className="absolute inset-0 z-0">
        <ResponsiveImage
          src={IMAGES.interior}
          alt=""
          fill
          plain
          sizes="100vw"
          className="opacity-20"
          aria-hidden
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--panel-dark)]/80 via-[var(--panel-dark)]/90 to-[var(--panel-dark)]" />
      </div>

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 flex flex-col items-center gap-6"
      >
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="flex items-center justify-center p-4 rounded-full bg-white/5 border border-white/10"
        >
          <Logo variant="mark" theme="dark" href={null} />
        </motion.div>

        <h1 className="font-heading font-bold text-6xl md:text-8xl text-[var(--on-media)] mt-4">
          404
        </h1>

        <div className="h-1 w-20 bg-[var(--color-caramel)] rounded-full my-2" />

        <h2 className="font-heading font-bold text-xl md:text-2xl text-[var(--on-media)]">
          Spilled Cup / Page Not Found
        </h2>

        <p className="text-sm text-[var(--on-media-muted)] max-w-sm leading-relaxed mb-6">
          It looks like this brewing cycle was interrupted. The page you are looking for has been moved, removed, or never existed.
        </p>

        <Button href="/" variant="primary" size="md">
          <ArrowLeft size={16} className="mr-1.5" />
          Back to Home
        </Button>
      </motion.div>
    </div>
  );
}
