import React from "react";
import { PageTransition } from "@/components/animations/PageTransition";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "Review the Terms and Conditions for Velvet Roast cafe bookings, event registrations, and website use.",
};

export default function TermsPage() {
  return (
    <PageTransition>
      <section className="py-24 px-4 md:px-8 bg-[var(--bg)] min-h-[70vh]">
        <div className="container mx-auto max-w-3xl">
          <div className="bg-[var(--surface)] border border-[var(--border-color)] rounded-3xl p-8 md:p-12 shadow-[var(--card-shadow)] text-[var(--fg)]">
            <h1 className="font-heading font-bold text-3xl md:text-4xl mb-6 border-b border-[var(--border-color)] pb-3">
              Terms &amp; Conditions
            </h1>
            <p className="text-xs text-[var(--muted-color)] mb-8">Last Updated: June 11, 2026</p>
            
            <div className="space-y-6 text-sm md:text-base leading-relaxed text-[var(--fg)]">
              <section className="space-y-3">
                <h2 className="font-heading font-bold text-xl">1. Acceptance of Terms</h2>
                <p className="text-[var(--muted-color)] text-sm">
                  By accessing our website and using our online reservation or application systems, you agree to comply with and be bound by these terms.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-heading font-bold text-xl">2. Reservations and Cancellations</h2>
                <p className="text-[var(--muted-color)] text-sm">
                  Table bookings are held for a maximum of 15 minutes past the scheduled time. If you need to cancel or modify your reservation, please contact us at least 2 hours in advance.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-heading font-bold text-xl">3. Conduct at Workshops</h2>
                <p className="text-[var(--muted-color)] text-sm">
                  We expect all participants attending our Coffee Cupping or Latte Art masterclasses to observe safety regulations and respect the guides and other guests.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-heading font-bold text-xl">4. Intellectual Property</h2>
                <p className="text-[var(--muted-color)] text-sm">
                  All digital assets, logo typography, coffee formulations, and site layouts are the exclusive property of Velvet Roast and cannot be repurposed without consent.
                </p>
              </section>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
