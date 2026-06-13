"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { PageTransition } from "@/components/animations/PageTransition";
import { contactSchema, ContactFormData } from "@/lib/schemas";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { CONTACT_INFO } from "@/lib/constants";
import { Phone, Mail, MapPin, Clock, CheckCircle2, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { PAGE_HERO_IMAGES } from "@/lib/images";
import { GoogleMapEmbed } from "@/components/ui/GoogleMapEmbed";
import { SocialLinks } from "@/components/ui/SocialLinks";

export default function ContactPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async () => {
    // Simulate API request
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitted(true);
    reset();
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <PageTransition>
      <PageHero
        eyebrow="Inquiries"
        title="Get In Touch"
        description="Reach out with questions on private lounge hire, retail custom beans grinding, or simple feedback."
        image={PAGE_HERO_IMAGES.contact}
      />

      {/* Info grids & Forms */}
      <section className="py-20 px-4 md:px-8 bg-[var(--bg)]">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            
            {/* Left Column: Contact details */}
            <div className="lg:col-span-5 flex flex-col gap-8">
              <div className="flex flex-col gap-2">
                <span className="text-xs font-semibold uppercase tracking-widest text-[var(--color-caramel)]">
                  Contact Details
                </span>
                <h2 className="font-heading font-bold text-2xl md:text-3xl text-[var(--fg)]">
                  Velvet Roast Downtown
                </h2>
                <div className="section-divider ml-0 my-3" />
              </div>

              {/* Info details */}
              <div className="flex flex-col gap-5 text-sm">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-[var(--color-caramel)]/10 border border-[var(--color-caramel)]/20 text-[var(--color-caramel)]">
                    <Phone size={18} />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-[var(--fg)] uppercase tracking-wider text-[10px] text-left">Phone</span>
                    <a href={`tel:${CONTACT_INFO.phone}`} className="text-[var(--fg)] hover:text-[var(--color-caramel)] transition-colors mt-0.5">
                      {CONTACT_INFO.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-[var(--color-caramel)]/10 border border-[var(--color-caramel)]/20 text-[var(--color-caramel)]">
                    <Mail size={18} />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-[var(--fg)] uppercase tracking-wider text-[10px] text-left">Email</span>
                    <a href={`mailto:${CONTACT_INFO.email}`} className="text-[var(--fg)] hover:text-[var(--color-caramel)] transition-colors mt-0.5">
                      {CONTACT_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-[var(--color-caramel)]/10 border border-[var(--color-caramel)]/20 text-[var(--color-caramel)]">
                    <MapPin size={18} />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-[var(--fg)] uppercase tracking-wider text-[10px] text-left">Address</span>
                    <span className="text-[var(--fg)] mt-0.5">{CONTACT_INFO.address}</span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-[var(--color-caramel)]/10 border border-[var(--color-caramel)]/20 text-[var(--color-caramel)]">
                    <Clock size={18} />
                  </div>
                  <div className="flex flex-col text-[var(--fg)]">
                    <span className="font-bold uppercase tracking-wider text-[10px] text-[var(--muted-color)] text-left">Hours</span>
                    <span className="mt-0.5">Mon - Fri: {CONTACT_INFO.hours.weekdays}</span>
                    <span>Sat - Sun: {CONTACT_INFO.hours.weekends}</span>
                  </div>
                </div>
              </div>

              {/* Social icons row */}
              <div className="flex flex-col gap-3.5 border-t border-[var(--border-color)] pt-6">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--muted-color)]">Find Us Online</span>
                <SocialLinks />
              </div>
            </div>

            {/* Right Column: Form */}
            <div className="lg:col-span-7">
              <Card className="p-8 md:p-10 shadow-2xl">
                <h3 className="font-heading font-bold text-2xl text-[var(--fg)] mb-6 border-b border-[var(--border-color)] pb-3">
                  Send Message
                </h3>

                {isSubmitted ? (
                  <div className="flex items-center gap-3 bg-emerald-950/40 border border-emerald-900/40 rounded-2xl p-5 text-emerald-400">
                    <CheckCircle2 size={24} className="flex-shrink-0" />
                    <div>
                      <h4 className="font-heading font-semibold text-sm mb-1 dark:text-white text-neutral-900">Message Sent!</h4>
                      <p className="text-xs text-emerald-400/80">Thank you for contacting Velvet Roast. We will review your message and reply within 24 hours.</p>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Name */}
                      <Input
                        label="Full Name"
                        placeholder="E.g., Charlotte Vance"
                        {...register("name")}
                        error={errors.name?.message}
                      />
                      {/* Email */}
                      <Input
                        label="Email Address"
                        type="email"
                        placeholder="E.g., hello@domain.com"
                        {...register("email")}
                        error={errors.email?.message}
                      />
                    </div>
                    {/* Subject */}
                    <Input
                      label="Subject"
                      placeholder="E.g., Catering / Coffee Sourcing Query..."
                      {...register("subject")}
                      error={errors.subject?.message}
                    />
                    {/* Message */}
                    <Textarea
                      label="Your Message"
                      placeholder="Type your question or feedback..."
                      {...register("message")}
                      error={errors.message?.message}
                    />

                    <div className="flex justify-end pt-4">
                      <Button type="submit" disabled={isSubmitting} className="w-full md:w-auto cursor-pointer">
                        {isSubmitting ? "Sending..." : "Send Message"}
                        <ArrowRight size={16} className="ml-2" />
                      </Button>
                    </div>
                  </form>
                )}
              </Card>
            </div>

          </div>
        </div>
      </section>

      <GoogleMapEmbed />
    </PageTransition>
  );
}
