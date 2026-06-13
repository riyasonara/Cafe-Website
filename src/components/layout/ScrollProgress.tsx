"use client";

import React from "react";
import { motion, useScroll } from "motion/react";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[var(--color-caramel)] to-[var(--color-gold)] z-[60] origin-left"
      style={{ scaleX: scrollYProgress }}
    />
  );
}

export default ScrollProgress;
