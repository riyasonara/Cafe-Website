"use client";

import React from "react";
import { Clock, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { CAFE_LOCATION } from "@/config/location";

export function GoogleMapEmbed() {
  return (
    <section className="page-section page-section--tight">
      <div className="site-container">
        <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr] items-stretch">
          <div className="surface-panel overflow-hidden h-full">
            <div className="h-[450px] lg:h-full">
              <iframe
                src={CAFE_LOCATION.mapEmbedUrl}
                className="w-full h-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`${CAFE_LOCATION.name} location on Google Maps`}
              />
            </div>
          </div>

          <div className="surface-panel surface-panel--glass flex flex-col justify-between gap-6 p-6 md:p-8">
            <div className="flex flex-col gap-4">
              <span className="eyebrow">
                <MapPin size={14} />
                Find Us
              </span>
              <h2 className="text-3xl md:text-4xl text-[var(--fg)]">
                Visit {CAFE_LOCATION.name}
              </h2>
              <p className="max-w-md text-sm leading-7 text-[var(--muted-color)] md:text-base">
                We&apos;re on the corner downtown, a short walk from the
                station, with plenty of room for coffee meetings, quiet work,
                and weekend visits.
              </p>
            </div>

            <div className="grid gap-3 text-sm text-[var(--fg)]">
              <div className="flex gap-3 rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] px-4 py-3">
                <MapPin
                  className="mt-0.5 shrink-0 text-[var(--brand)]"
                  size={16}
                />
                <span>{CAFE_LOCATION.address}</span>
              </div>
              <div className="flex gap-3 rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] px-4 py-3">
                <Phone
                  className="mt-0.5 shrink-0 text-[var(--brand)]"
                  size={16}
                />
                <a
                  href={`tel:${CAFE_LOCATION.phone}`}
                  className="hover:text-[var(--brand)] transition-colors"
                >
                  {CAFE_LOCATION.phone}
                </a>
              </div>
              <div className="flex gap-3 rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] px-4 py-3">
                <Mail
                  className="mt-0.5 shrink-0 text-[var(--brand)]"
                  size={16}
                />
                <a
                  href={`mailto:${CAFE_LOCATION.email}`}
                  className="hover:text-[var(--brand)] transition-colors"
                >
                  {CAFE_LOCATION.email}
                </a>
              </div>
              <div className="flex gap-3 rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] px-4 py-3">
                <Clock
                  className="mt-0.5 shrink-0 text-[var(--brand)]"
                  size={16}
                />
                <span>Mon - Fri: {CAFE_LOCATION.hours.weekdays}</span>
              </div>
              <div className="flex gap-3 rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] px-4 py-3">
                <Clock
                  className="mt-0.5 shrink-0 text-[var(--brand)]"
                  size={16}
                />
                <span>Sat - Sun: {CAFE_LOCATION.hours.weekends}</span>
              </div>
            </div>

            <Button
              href={CAFE_LOCATION.googleMapsUrl}
              variant="secondary"
              className="w-full justify-center"
            >
              Open in Google Maps
              <ExternalLink size={14} />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default GoogleMapEmbed;
