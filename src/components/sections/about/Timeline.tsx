"use client";

import React from "react";
import { FadeUp } from "@/components/animations/FadeUp";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface TimelineItem {
  year: string;
  title: string;
  description: string;
}

const timelineData: TimelineItem[] = [
  {
    year: "2010",
    title: "The Humble Spark",
    description: "Elena Rodriguez starts Velvet Roast as a single-cart espresso stand in the financial district, serving premium beans roasted in her garage on weekends."
  },
  {
    year: "2015",
    title: "Flagship Coffee Lounge",
    description: "We open our doors to our first official brick-and-mortar storefront downtown, integrating wood-accented aesthetics and a specialized brewing room."
  },
  {
    year: "2020",
    title: "Signature Roasting Facility",
    description: "Velvet Roast expands operations with a dedicated micro-roastery. We introduce direct-trade partnerships with sustainable farms in Ethiopia and Colombia."
  },
  {
    year: "2025",
    title: "National Award Recognition",
    description: "Honored with the 'Best Specialty Espresso Bar' award. We launch our interactive digital platforms and barista workshops to share the brewing craft."
  }
];

export function Timeline() {
  return (
    <section className="py-24 px-4 md:px-8 bg-[var(--surface)] border-b border-[var(--border-color)] overflow-hidden">
      <div className="container mx-auto max-w-5xl">
        <SectionHeading
          title="Our Journey Over Time"
          subtitle="Explore the milestones, risks, and expansions that shaped our identity from a simple street cart to a premium specialty coffee roastery."
          label="History"
        />

        {/* Timeline Path */}
        <div className="relative border-l border-[var(--border-color)] md:border-l-0 md:before:absolute md:before:top-0 md:before:bottom-0 md:before:left-1/2 md:before:-translate-x-1/2 md:before:w-[1px] md:before:bg-[var(--border-color)] flex flex-col gap-16 md:gap-24 pl-8 md:pl-0 mt-16">
          {timelineData.map((item, index) => {
            const isEven = index % 2 === 0;
            return (
              <div
                key={item.year}
                className={`relative flex flex-col md:grid md:grid-cols-2 gap-8 items-center ${
                  isEven ? "md:text-right" : ""
                }`}
              >
                {/* Timeline Node Ring */}
                <div className="absolute left-[-37px] md:left-1/2 md:-translate-x-1/2 top-2 w-4 h-4 rounded-full border-2 border-[var(--color-caramel)] bg-[var(--surface)] z-10" />

                {/* Content side */}
                <div
                  className={`flex flex-col gap-2 ${
                    isEven ? "md:col-start-1" : "md:col-start-2 order-2 md:order-none"
                  }`}
                >
                  <FadeUp delay={0.1} y={20}>
                    <span className="font-heading font-bold text-3xl md:text-4xl text-[var(--color-caramel)]">
                      {item.year}
                    </span>
                    <h4 className="font-heading font-bold text-lg md:text-xl text-[var(--fg)] mt-1 mb-2">
                      {item.title}
                    </h4>
                    <p className="text-xs md:text-sm text-[var(--muted-color)] leading-relaxed max-w-md md:mx-auto lg:mx-0">
                      {item.description}
                    </p>
                  </FadeUp>
                </div>

                {/* Empty side for layout on desktop */}
                <div className="hidden md:block" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Timeline;
