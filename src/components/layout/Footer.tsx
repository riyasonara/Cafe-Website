"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, Mail, MapPin, Phone } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { newsletterSchema, NewsletterFormData } from "@/lib/schemas";
import { NAV_LINKS, SOCIAL_LINKS, CONTACT_INFO, SITE_NAME } from "@/lib/constants";
import { Logo } from "@/components/ui/Logo";
import { SocialLinks } from "@/components/ui/SocialLinks";

export function Footer() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<NewsletterFormData>({
    resolver: zodResolver(newsletterSchema),
  });

  const onSubmit = async () => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSubmitted(true);
    reset();
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const col1Links = NAV_LINKS.slice(0, 6);
  const col2Links = [
    { label: "Reservations", href: "/reservations" },
    { label: "Careers", href: "/careers" },
    { label: "FAQ", href: "/faq" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms" },
  ];

  return (
    <footer className="site-footer mt-auto border-t border-[var(--footer-border)] bg-[var(--footer-bg)] text-[var(--footer-fg)]">
      <div className="site-container py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Brand */}
          <div className="flex flex-col gap-6 lg:col-span-4">
            <Logo variant="full" theme="dark" href="/" />
            <p className="max-w-sm text-sm leading-relaxed text-[var(--footer-muted)]">
              Crafting premium espresso extraction, slow-steeped cold brews, and artisanal fresh bakery goods in a cozy, cinema-aesthetic setting.
            </p>
            <SocialLinks variant="footer" />
          </div>

          {/* Explore */}
          <div className="lg:col-span-2">
            <h4 className="footer-heading">Explore</h4>
            <ul className="flex flex-col gap-3">
              {col1Links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="footer-link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className="lg:col-span-2">
            <h4 className="footer-heading">Resources</h4>
            <ul className="flex flex-col gap-3">
              {col2Links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="footer-link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + Newsletter */}
          <div className="flex flex-col gap-8 lg:col-span-4">
            <div>
              <h4 className="footer-heading">Visit Us</h4>
              <ul className="mt-4 flex flex-col gap-3 text-sm text-[var(--footer-muted)]">
                <li className="flex items-start gap-3">
                  <MapPin size={16} className="mt-0.5 shrink-0 text-[var(--brand)]" />
                  <span>{CONTACT_INFO.address}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone size={16} className="shrink-0 text-[var(--brand)]" />
                  <a href={`tel:${CONTACT_INFO.phone}`} className="footer-link">
                    {CONTACT_INFO.phone}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail size={16} className="shrink-0 text-[var(--brand)]" />
                  <a href={`mailto:${CONTACT_INFO.email}`} className="footer-link">
                    {CONTACT_INFO.email}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Clock size={16} className="mt-0.5 shrink-0 text-[var(--brand)]" />
                  <span>
                    Mon–Fri: {CONTACT_INFO.hours.weekdays}
                    <br />
                    Sat–Sun: {CONTACT_INFO.hours.weekends}
                  </span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="footer-heading">Newsletter</h4>
              <p className="mt-3 text-sm text-[var(--footer-muted)]">
                Weekly single-origin arrivals, events, and barista secrets.
              </p>
              {isSubmitted ? (
                <div className="mt-4 flex items-center gap-2 rounded-xl border border-[var(--success-border)] bg-[var(--success-bg)] p-3.5 text-[var(--success-text)]">
                  <CheckCircle2 size={18} className="shrink-0" />
                  <span className="text-xs">Successfully subscribed.</span>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="mt-4 flex flex-col gap-2">
                  <div className="relative">
                    <input
                      type="email"
                      placeholder="Your email address"
                      {...register("email")}
                      className="footer-input w-full rounded-xl py-3 pl-4 pr-12 text-sm"
                    />
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg bg-[var(--brand)] p-2 text-[var(--button-primary-fg)] transition-colors hover:bg-[var(--brand-strong)] disabled:opacity-50"
                      aria-label="Subscribe"
                    >
                      <ArrowRight size={16} />
                    </button>
                  </div>
                  {errors.email && (
                    <p className="text-xs text-[var(--danger-text)]">{errors.email.message}</p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[var(--footer-border)] pt-8 md:flex-row">
          <p className="text-xs text-[var(--footer-muted)]">
            &copy; {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-[var(--footer-muted)]">
            <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" className="footer-link">
              @{SITE_NAME.toLowerCase().replace(" ", "")}
            </a>
            <span aria-hidden>·</span>
            <Link href="/contact" className="footer-link">
              Contact
            </Link>
            <span aria-hidden>·</span>
            <Link href="/privacy-policy" className="footer-link">
              Privacy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
