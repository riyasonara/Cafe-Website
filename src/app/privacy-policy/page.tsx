import React from "react";
import { PageTransition } from "@/components/animations/PageTransition";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Review the Privacy Policy for Velvet Roast, explaining how we protect, store, and utilize user details collected through reservations and newsletters.",
};

export default function PrivacyPolicyPage() {
  return (
    <PageTransition>
      <section className="py-24 px-4 md:px-8 bg-[var(--bg)] min-h-[70vh]">
        <div className="container mx-auto max-w-3xl">
          <div className="bg-[var(--surface)] border border-[var(--border-color)] rounded-3xl p-8 md:p-12 shadow-[var(--card-shadow)] text-[var(--fg)]">
            <h1 className="font-heading font-bold text-3xl md:text-4xl mb-6 border-b border-[var(--border-color)] pb-3">
              Privacy Policy
            </h1>
            <p className="text-xs text-[var(--muted-color)] mb-8">Last Updated: June 11, 2026</p>
            
            <div className="space-y-6 text-sm md:text-base leading-relaxed text-[var(--fg)]">
              <section className="space-y-3">
                <h2 className="font-heading font-bold text-xl">1. Information We Collect</h2>
                <p className="text-[var(--muted-color)] text-sm">
                  We collect information you provide directly to us when making reservations, signing up for newsletters, or applying for careers. This details include your name, email, phone number, booking timestamps, and any custom notes you leave.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-heading font-bold text-xl">2. How We Use Details</h2>
                <p className="text-[var(--muted-color)] text-sm">
                  We utilize your details to process bookings, send newsletters, confirm corporate event arrangements, and improve our specialty services. We do not sell or lease your personal data to third parties.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-heading font-bold text-xl">3. Cookies</h2>
                <p className="text-[var(--muted-color)] text-sm">
                  We use cookies to analyze web traffic, track theme selections (light/dark mode), and remember your preferences to deliver a cohesive browsing experience.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-heading font-bold text-xl">4. Data Security</h2>
                <p className="text-[var(--muted-color)] text-sm">
                  We take industry-standard measures to safeguard your personal details against unauthorized access, alterations, or disclosures.
                </p>
              </section>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
