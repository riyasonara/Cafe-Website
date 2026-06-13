"use client";

import React from "react";
import { AnimatedCounter } from "@/components/animations/AnimatedCounter";
import { StaggerChildren } from "@/components/animations/StaggerChildren";
import { FadeUp } from "@/components/animations/FadeUp";
import { IMAGES } from "@/lib/images";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";

export function Statistics() {
  const stats = [
    {
      target: 50000,
      suffix: "+",
      label: "Happy Customers",
      description: "Coffee lovers served daily since 2010"
    },
    {
      target: 15,
      suffix: "",
      label: "Years Experience",
      description: "Perfecting extraction science & roasting profiles"
    },
    {
      target: 25,
      suffix: "+",
      label: "Signature Drinks",
      description: "Rotating award-winning custom formulations"
    },
    {
      target: 4.9,
      suffix: "",
      label: "Average Rating",
      description: "Rated on Google Reviews and Tripadvisor",
      isFloat: true
    }
  ];

  return (
    <section className="relative overflow-hidden border-b border-[color:var(--footer-fg)]/8 bg-[var(--panel-dark)] px-4 py-20 text-[var(--footer-fg)] md:px-8">
      {/* Subtle background overlay */}
      <div className="absolute inset-0 z-0">
        <ResponsiveImage
          src={IMAGES.barista}
          alt="Coffee bar background"
          fill
          plain
          sizes="100vw"
          className="opacity-10"
        />
      </div>
      
      <div className="container mx-auto max-w-7xl relative z-10">
        <StaggerChildren className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <FadeUp key={index} y={30} className="group">
              <div className="flex h-full flex-col items-center justify-center rounded-3xl border border-[color:var(--footer-fg)]/8 bg-white/[0.02] p-8 text-center backdrop-blur-sm transition-all duration-300 hover:border-[color:var(--footer-fg)]/12 hover:bg-white/[0.04]">
                {/* Number */}
                <div className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-[var(--color-caramel)] mb-3 group-hover:scale-105 transition-transform duration-300">
                  {stat.isFloat ? (
                    <span>
                      4.9
                    </span>
                  ) : (
                    <AnimatedCounter target={stat.target} suffix={stat.suffix} />
                  )}
                </div>
                {/* Label */}
                <h3 className="mb-2 text-base font-semibold uppercase tracking-wide text-[var(--footer-fg)] md:text-lg">
                  {stat.label}
                </h3>
                {/* Description */}
                <p className="max-w-[200px] text-xs leading-relaxed text-[var(--footer-fg)] opacity-60">
                  {stat.description}
                </p>
              </div>
            </FadeUp>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}

export default Statistics;
