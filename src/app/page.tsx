import React from "react";
import { PageTransition } from "@/components/animations/PageTransition";
import { Hero } from "@/components/sections/home/Hero";
import { FeaturedDrinks } from "@/components/sections/home/FeaturedDrinks";
import { BrandStory } from "@/components/sections/home/BrandStory";
import { Statistics } from "@/components/sections/home/Statistics";
import { TestimonialsCarousel } from "@/components/sections/home/TestimonialsCarousel";
import { InstagramPreview } from "@/components/sections/home/InstagramPreview";
import { NewsletterCTA } from "@/components/sections/home/NewsletterCTA";

export default function Home() {
  return (
    <PageTransition>
      <Hero />
      <FeaturedDrinks />
      <BrandStory />
      <Statistics />
      <TestimonialsCarousel />
      <InstagramPreview />
      <NewsletterCTA />
    </PageTransition>
  );
}
