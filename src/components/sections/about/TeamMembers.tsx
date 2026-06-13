"use client";

import React from "react";
import { ExternalLink } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerChildren } from "@/components/animations/StaggerChildren";
import { FadeUp } from "@/components/animations/FadeUp";
import { teamMembers } from "@/data/team";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";

export function TeamMembers() {
  return (
    <section className="py-24 px-4 md:px-8 bg-[var(--surface)] border-b border-[var(--border-color)]">
      <div className="container mx-auto max-w-7xl">
        <SectionHeading
          title="Meet the Craft Roasters & Baristas"
          subtitle="Behind every pulled espresso shot and daily baked croissant is a team of certified specialty professionals."
          label="Our Team"
        />

        <StaggerChildren className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member) => (
            <FadeUp key={member.id} y={30} className="group">
              <div className="flex flex-col h-full rounded-2xl overflow-hidden border border-[var(--border-color)] bg-[var(--surface)] shadow-[var(--card-shadow)] hover:shadow-[var(--card-shadow-hover)] transition-all duration-300">
                {/* Image & Social Overlay */}
                <div className="relative aspect-[4/5] overflow-hidden bg-zinc-900">
                  <ResponsiveImage
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  
                  {/* Social icons overlay on hover */}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                    {member.social.instagram && (
                      <a
                        href={member.social.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2.5 rounded-full bg-white/10 dark:text-white text-neutral-900 hover:bg-[var(--color-caramel)] border border-white/15 dark:border-white/15 border-neutral-900/15 transition-all"
                        aria-label="Instagram"
                      >
                        <ExternalLink size={16} />
                      </a>
                    )}
                    {member.social.linkedin && (
                      <a
                        href={member.social.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2.5 rounded-full bg-white/10 dark:text-white text-neutral-900 hover:bg-[var(--color-caramel)] border border-white/15 dark:border-white/15 border-neutral-900/15 transition-all"
                        aria-label="LinkedIn"
                      >
                        <ExternalLink size={16} />
                      </a>
                    )}
                    {member.social.twitter && (
                      <a
                        href={member.social.twitter}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2.5 rounded-full bg-white/10 dark:text-white text-neutral-900 hover:bg-[var(--color-caramel)] border border-white/15 dark:border-white/15 border-neutral-900/15 transition-all"
                        aria-label="Twitter"
                      >
                        <ExternalLink size={16} />
                      </a>
                    )}
                  </div>
                </div>

                {/* Info details */}
                <div className="p-6 flex flex-col gap-2">
                  <h3 className="font-heading font-bold text-lg text-[var(--fg)]">
                    {member.name}
                  </h3>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-caramel)]">
                    {member.role}
                  </span>
                  <p className="text-xs text-[var(--muted-color)] leading-relaxed mt-2">
                    {member.bio}
                  </p>
                </div>
              </div>
            </FadeUp>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}

export default TeamMembers;
