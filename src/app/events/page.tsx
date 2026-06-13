import React from "react";
import { PageTransition } from "@/components/animations/PageTransition";
import { StaggerChildren } from "@/components/animations/StaggerChildren";
import { FadeUp } from "@/components/animations/FadeUp";
import { events } from "@/data/events";
import { Clock, MapPin, Users, Ticket } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { PAGE_HERO_IMAGES } from "@/lib/images";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";

export const metadata: Metadata = {
  title: "Events & Coffee Workshops",
  description: "Join our specialty coffee events at Velvet Roast. Register for coffee cupping workshops, latte art masterclasses, sustainable brewing talks, and live jazz nights.",
};

export default function EventsPage() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="Workshops"
        title="Community Events"
        description="Join our certified baristas and coffee roasters in sensory tasting workshops, hands-on pouring classes, and cozy musical gatherings."
        image={PAGE_HERO_IMAGES.events}
      />

      {/* Events Listing */}
      <section className="py-20 px-4 md:px-8 bg-[var(--bg)] min-h-[60vh]">
        <div className="container mx-auto max-w-6xl">
          <StaggerChildren className="flex flex-col gap-12">
            {events.map((event) => (
              <FadeUp key={event.id} y={30} className="w-full">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-[var(--surface)] border border-[var(--border-color)] rounded-3xl p-5 md:p-6 shadow-[var(--card-shadow)] hover:shadow-[var(--card-shadow-hover)] transition-all duration-300">
                  {/* Photo area */}
                  <div className="lg:col-span-5 aspect-[16/10] lg:aspect-auto lg:h-full relative overflow-hidden rounded-2xl bg-zinc-950">
                    <ResponsiveImage
                      src={event.image}
                      alt={event.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover transition-transform duration-700 hover:scale-102"
                    />
                    
                    {/* Date Badge */}
                    <div className="absolute top-4 left-4 rounded-2xl border border-[var(--on-media-border)] bg-[var(--panel-dark)] px-4 py-2 flex flex-col items-center shadow-lg text-[var(--on-media)]">
                      <span className="text-sm font-heading font-bold text-[var(--color-caramel)]">
                        {new Date(event.date).getDate()}
                      </span>
                      <span className="text-[10px] font-semibold uppercase tracking-wider">
                        {new Date(event.date).toLocaleDateString("en-US", { month: "short" })}
                      </span>
                    </div>
                  </div>

                  {/* Details area */}
                  <div className="lg:col-span-7 flex flex-col justify-between gap-6 p-2">
                    <div className="flex flex-col gap-3">
                      <div className="flex flex-wrap items-center gap-4 text-xs font-semibold uppercase tracking-wider text-[var(--color-caramel)]">
                        <span className="bg-[var(--color-caramel)]/10 px-3 py-1 rounded-full border border-[var(--color-caramel)]/25">
                          {event.price || "Free Entry"}
                        </span>
                      </div>
                      <h3 className="font-heading font-bold text-2xl md:text-3xl text-[var(--fg)]">
                        {event.title}
                      </h3>
                      <p className="text-xs md:text-sm text-[var(--muted-color)] leading-relaxed">
                        {event.description}
                      </p>
                    </div>

                    {/* Metadata grids */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 border-t border-b border-[var(--border-color)] py-4 my-2 text-xs text-[var(--muted-color)]">
                      <div className="flex items-center gap-2">
                        <Clock size={16} className="text-[var(--color-caramel)]" />
                        <div className="flex flex-col">
                          <span className="font-semibold text-[var(--fg)]">Time</span>
                          <span className="text-[10px] mt-0.5">{event.time}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin size={16} className="text-[var(--color-caramel)] text-left" />
                        <div className="flex flex-col">
                          <span className="font-semibold text-[var(--fg)]">Location</span>
                          <span className="text-[10px] mt-0.5">{event.location}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users size={16} className="text-[var(--color-caramel)]" />
                        <div className="flex flex-col">
                          <span className="font-semibold text-[var(--fg)]">Capacity</span>
                          <span className="text-[10px] mt-0.5">{event.capacity} seats</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Ticket size={16} className="text-[var(--color-caramel)]" />
                        <div className="flex flex-col">
                          <span className="font-semibold text-[var(--fg)]">Admission</span>
                          <span className="text-[10px] mt-0.5">{event.price ? "Paid ticket" : "Walk-in free"}</span>
                        </div>
                      </div>
                    </div>

                    {/* Action button */}
                    <div className="flex items-center justify-between gap-4 mt-2">
                      <span className="text-[10px] md:text-xs text-[var(--muted-color)] italic">
                        * Pre-booking is required for hands-on sensory workshops.
                      </span>
                      <Button href="/reservations" size="sm" className="flex-shrink-0">
                        Book Spot
                      </Button>
                    </div>
                  </div>
                </div>
              </FadeUp>
            ))}
          </StaggerChildren>
        </div>
      </section>
    </PageTransition>
  );
}
