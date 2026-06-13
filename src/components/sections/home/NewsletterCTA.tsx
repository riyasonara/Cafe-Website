"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { newsletterSchema, NewsletterFormData } from "@/lib/schemas";
import { FadeUp } from "@/components/animations/FadeUp";
import { Button } from "@/components/ui/Button";
import { IMAGES } from "@/lib/images";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";

export function NewsletterCTA() {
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

  return (
    <section className="relative overflow-hidden bg-[var(--panel-dark)] px-4 py-24 text-[var(--footer-fg)] md:px-8">
      {/* Background decoration */}
      <div className="absolute inset-0 z-0">
        <ResponsiveImage
          src={IMAGES.interior}
          alt="Coffee lounge background"
          fill
          plain
          sizes="100vw"
          className="opacity-5"
        />
      </div>
      <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-[var(--brand)]/10 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-[var(--brand)]/10 blur-[100px]" />

      <div className="container mx-auto max-w-4xl relative z-10 text-center flex flex-col items-center gap-6">
        <FadeUp y={20} className="w-full flex flex-col items-center gap-4">
          <span className="eyebrow">
            Join the Club
          </span>
          <h2 className="text-3xl font-bold leading-tight text-[var(--footer-fg)] md:text-5xl">
            Elevate Your Coffee Ritual
          </h2>
          <div className="section-divider my-2" />
          <p className="mb-6 max-w-xl text-sm leading-relaxed opacity-70 md:text-base">
            Sign up to receive early notifications on limited single-origin lot arrivals, reservations openings, and exclusive barista recipes.
          </p>
        </FadeUp>

        <FadeUp y={20} delay={0.2} className="w-full max-w-md">
          {isSubmitted ? (
            <div className="flex items-center gap-3 rounded-2xl border border-[var(--success-border)] bg-[var(--success-bg)] p-5 text-[var(--success-text)] text-left shadow-lg">
              <CheckCircle2 size={24} className="flex-shrink-0" />
              <div>
                <h4 className="mb-1 text-sm font-semibold text-[var(--footer-fg)]">Subscription Successful!</h4>
                <p className="text-xs opacity-90">Welcome to Velvet Roast. Keep an eye on your inbox for coffee goodness.</p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col sm:flex-row gap-3 w-full">
              <div className="flex-grow flex flex-col items-start gap-1">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  {...register("email")}
                  className="w-full rounded-full border border-[var(--border-color)] bg-white/5 px-6 py-3.5 text-sm text-[var(--footer-fg)] shadow-inner placeholder:text-[var(--footer-fg)]/30 focus:border-[var(--brand)] focus:outline-none"
                />
              </div>
              <Button type="submit" disabled={isSubmitting} className="flex-shrink-0 cursor-pointer">
                Subscribe
                <ArrowRight size={16} className="ml-2" />
              </Button>
            </form>
          )}
          {errors.email && (
            <p className="mt-2 pl-6 text-left text-xs text-[var(--danger-text)]">{errors.email.message}</p>
          )}
        </FadeUp>
      </div>
    </section>
  );
}

export default NewsletterCTA;
