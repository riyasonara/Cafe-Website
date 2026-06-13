import React from "react";
import { PageTransition } from "@/components/animations/PageTransition";
import { AboutHero } from "@/components/sections/about/AboutHero";
import { Timeline } from "@/components/sections/about/Timeline";
import { MissionValues } from "@/components/sections/about/MissionValues";
import { TeamMembers } from "@/components/sections/about/TeamMembers";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Our Story & Roastery",
  description: "Learn about the legacy of Velvet Roast specialty coffee. Explore our roastery timeline, team, and sustainable direct-trade sourcing values.",
};

export default function AboutPage() {
  return (
    <PageTransition>
      <AboutHero />
      <MissionValues />
      <Timeline />
      <TeamMembers />
    </PageTransition>
  );
}
