"use client";

import React from "react";
import { FadeUp } from "@/components/animations/FadeUp";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  label?: string;
  className?: string;
  center?: boolean;
}

export function SectionHeading({
  title,
  subtitle,
  label,
  className = "",
  center = true,
}: SectionHeadingProps) {
  return (
    <FadeUp className={cn("mb-12 flex flex-col gap-4", center ? "items-center text-center" : "items-start text-left", className)}>
      {label && (
        <span className="eyebrow">
          {label}
        </span>
      )}
      <h2 className="max-w-[14ch] text-3xl font-bold leading-[1.02] text-[var(--fg)] md:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "max-w-2xl text-sm leading-7 text-[var(--muted-color)] md:text-base",
            center ? "mx-auto" : "mx-0"
          )}
        >
          {subtitle}
        </p>
      )}
      <div className={cn("section-divider", center ? "mt-2" : "ml-0 mt-1")} />
    </FadeUp>
  );
}

export default SectionHeading;
