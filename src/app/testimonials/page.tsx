import React from "react";
import { Quote } from "lucide-react";
import { PageTransition } from "@/components/animations/PageTransition";
import { StaggerChildren } from "@/components/animations/StaggerChildren";
import { FadeUp } from "@/components/animations/FadeUp";
import { testimonials } from "@/data/testimonials";
import { StarRating } from "@/components/ui/StarRating";
import { Card } from "@/components/ui/Card";
import { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { PAGE_HERO_IMAGES } from "@/lib/images";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";

export const metadata: Metadata = {
  title: "Reviews & Testimonials",
  description: "Read reviews and experiences shared by Velvet Roast regulars about our specialty coffee extraction and cozy workspace atmosphere.",
};

export default function TestimonialsPage() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="Sanctuary"
        title="Guest Reviews"
        description="We are proud of our community relationships. Read the feedback left by our regular remote workers, coffee connoisseurs, and pastry lovers."
        image={PAGE_HERO_IMAGES.testimonials}
      />

      {/* Testimonials Grid */}
      <section className="py-20 px-4 md:px-8 bg-[var(--bg)] min-h-[60vh]">
        <div className="container mx-auto max-w-7xl">
          <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((item) => (
              <FadeUp key={item.id} y={30} className="h-full">
                <Card className="flex flex-col h-full gap-5 p-8 relative justify-between hover:bg-[var(--surface-hover)]">
                  {/* Quote decoration */}
                  <Quote size={32} className="absolute right-6 top-6 text-[var(--color-caramel)]/10" />
                  
                  <div className="flex flex-col gap-4">
                    {/* Star Rating */}
                    <StarRating rating={item.rating} />
                    
                    {/* Review text */}
                    <p className="text-xs md:text-sm text-[var(--fg)] leading-relaxed italic">
                      &quot;{item.review}&quot;
                    </p>
                  </div>

                  {/* Profile info footer */}
                  <div className="flex items-center gap-3 border-t border-[var(--border-color)] pt-4 mt-4">
                    <div className="relative w-10 h-10 rounded-full overflow-hidden border border-[var(--color-caramel)]/20">
                    <ResponsiveImage
                      src={item.avatar}
                      alt={item.name}
                      fill
                        sizes="40px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-col">
                      <h4 className="font-heading font-semibold text-sm text-[var(--fg)]">
                        {item.name}
                      </h4>
                      {item.role && (
                        <span className="text-[10px] text-[var(--muted-color)] mt-0.5">
                          {item.role} &bull; {item.location}
                        </span>
                      )}
                    </div>
                  </div>
                </Card>
              </FadeUp>
            ))}
          </StaggerChildren>
        </div>
      </section>
    </PageTransition>
  );
}
