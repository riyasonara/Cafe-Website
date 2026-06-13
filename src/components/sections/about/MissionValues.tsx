"use client";

import React from "react";
import { Heart, Compass, ShieldCheck } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerChildren } from "@/components/animations/StaggerChildren";
import { FadeUp } from "@/components/animations/FadeUp";
import { Card } from "@/components/ui/Card";

export function MissionValues() {
  const values = [
    {
      icon: <Heart size={28} className="text-[var(--color-caramel)]" />,
      title: "Our Mission",
      description: "To create cozy, welcoming environments that foster human connection while extracting the absolute finest flavor potential from every specialty lot."
    },
    {
      icon: <Compass size={28} className="text-[var(--color-caramel)]" />,
      title: "Our Vision",
      description: "To lead the third-wave coffee industry in direct-trade fairness, supporting sustainable agroforestry practices that enrich farming ecosystems."
    },
    {
      icon: <ShieldCheck size={28} className="text-[var(--color-caramel)]" />,
      title: "Core Values",
      description: "Sourcing transparency, strict barista extraction parameters, and zero-waste composting pipelines that honor the bean from root to cup."
    }
  ];

  return (
    <section className="py-24 px-4 md:px-8 bg-[var(--bg)] border-b border-[var(--border-color)]">
      <div className="container mx-auto max-w-7xl">
        <SectionHeading
          title="What Guides Us Daily"
          subtitle="Specialty coffee is a chain of custody. We take our responsibility in that chain seriously, observing ethical sourcing and culinary precision."
          label="Values"
        />

        <StaggerChildren className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((val, idx) => (
            <FadeUp key={idx} y={30} className="h-full">
              <Card className="flex flex-col gap-5 p-8 h-full justify-between hover:bg-[var(--surface-hover)]">
                <div className="flex flex-col gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-[var(--color-caramel)]/10 flex items-center justify-center border border-[var(--color-caramel)]/20">
                    {val.icon}
                  </div>
                  <h3 className="font-heading font-bold text-xl text-[var(--fg)]">
                    {val.title}
                  </h3>
                  <p className="text-xs md:text-sm text-[var(--muted-color)] leading-relaxed">
                    {val.description}
                  </p>
                </div>
              </Card>
            </FadeUp>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}

export default MissionValues;
