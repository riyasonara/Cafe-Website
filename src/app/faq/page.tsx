import React from "react";
import { PageTransition } from "@/components/animations/PageTransition";
import { Accordion } from "@/components/ui/Accordion";
import { faqs } from "@/data/faq";
import { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { PAGE_HERO_IMAGES } from "@/lib/images";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Find answers to questions about Velvet Roast takeaway options, tables reservations, vegan food choices, private corporate bookings, and internet amenities.",
};

export default function FAQPage() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="Inquiries"
        title="Common Inquiries"
        description="Got questions? We have answers. Review our policies on table bookings, ingredient sourcing, workspaces, and event hosting."
        image={PAGE_HERO_IMAGES.faq}
      />

      {/* Accordion container */}
      <section className="py-20 px-4 md:px-8 bg-[var(--bg)] min-h-[60vh] flex items-center justify-center">
        <div className="container mx-auto max-w-3xl">
          <div className="bg-[var(--surface)] border border-[var(--border-color)] rounded-3xl p-6 md:p-8 shadow-[var(--card-shadow)]">
            <h2 className="font-heading font-bold text-2xl text-[var(--fg)] mb-8 border-b border-[var(--border-color)] pb-3">
              General Policies
            </h2>
            <Accordion items={faqs} />
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
