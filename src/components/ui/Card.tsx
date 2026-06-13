"use client";

import React from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className = "", hover = true }: CardProps) {
  const baseClasses =
    "surface-panel rounded-[var(--radius-md)] p-6 transition-all duration-300 md:p-7";
  
  if (hover) {
    return (
      <motion.div
        className={cn(baseClasses, "hover:-translate-y-1.5 hover:shadow-[var(--card-shadow-hover)]", className)}
        whileHover={{ y: -4 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    );
  }

  return <div className={cn(baseClasses, className)}>{children}</div>;
}

export default Card;
