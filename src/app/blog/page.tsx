import React from "react";
import Link from "next/link";
import { PageTransition } from "@/components/animations/PageTransition";
import { StaggerChildren } from "@/components/animations/StaggerChildren";
import { FadeUp } from "@/components/animations/FadeUp";
import { blogPosts } from "@/data/blog-posts";
import { Badge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { PAGE_HERO_IMAGES } from "@/lib/images";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";

export const metadata: Metadata = {
  title: "Coffee Chronicles Blog",
  description: "Read our specialty coffee blog covering espresso extraction science, direct-trade sourcing, manual brewing guides, and coffee culture.",
};

export default function BlogPage() {
  // Take the first post as the featured post
  const featuredPost = blogPosts[0];
  const gridPosts = blogPosts.slice(1);

  return (
    <PageTransition>
      <PageHero
        eyebrow="Chronicles"
        title="Coffee Chronicles"
        description="Explore articles written by our roasters and head baristas, detailing brewing methodologies, roasting chemistry, and sustainability."
        image={PAGE_HERO_IMAGES.blog}
      />

      {/* Featured Post Hero */}
      {featuredPost && (
        <section className="py-16 px-4 md:px-8 bg-[var(--bg)] border-b border-[var(--border-color)]">
          <div className="container mx-auto max-w-7xl">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-[var(--color-caramel)] mb-6 px-2">
              Featured Post
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-[var(--surface)] border border-[var(--border-color)] rounded-3xl p-6 md:p-8 shadow-[var(--card-shadow)]">
              {/* Photo */}
              <div className="lg:col-span-7 h-[300px] md:h-[450px] relative overflow-hidden rounded-2xl bg-zinc-950">
                <ResponsiveImage
                  src={featuredPost.featuredImage}
                  alt={featuredPost.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover transition-transform duration-700 hover:scale-102"
                  priority
                />
              </div>

              {/* Details */}
              <div className="lg:col-span-5 flex flex-col gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {featuredPost.tags.map(t => (
                    <Badge key={t} variant="outline">{t}</Badge>
                  ))}
                </div>
                
                <h3 className="font-heading font-bold text-2xl md:text-3xl text-[var(--fg)] hover:text-[var(--color-caramel)] transition-colors leading-tight">
                  <Link href={`/blog/${featuredPost.slug}`}>
                    {featuredPost.title}
                  </Link>
                </h3>
                
                <p className="text-xs md:text-sm text-[var(--muted-color)] leading-relaxed line-clamp-3">
                  {featuredPost.excerpt}
                </p>

                {/* Meta details */}
                <div className="flex items-center gap-4 text-xs text-[var(--muted-color)] border-t border-[var(--border-color)] pt-4 mt-2">
                  <div className="flex items-center gap-1.5">
                    <Calendar size={14} />
                    <span>{formatDate(featuredPost.date)}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock size={14} />
                    <span>{featuredPost.readTime}</span>
                  </div>
                </div>

                {/* Author profile */}
                <div className="flex items-center justify-between gap-4 mt-2">
                  <div className="flex items-center gap-3">
                    <div className="relative w-10 h-10 rounded-full overflow-hidden border border-[var(--color-caramel)]/25">
                      <ResponsiveImage
                        src={featuredPost.author.avatar}
                        alt={featuredPost.author.name}
                        fill
                        sizes="40px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm font-semibold text-[var(--fg)]">{featuredPost.author.name}</span>
                      <span className="text-[10px] text-[var(--muted-color)]">{featuredPost.author.role}</span>
                    </div>
                  </div>
                  
                  <Link
                    href={`/blog/${featuredPost.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--color-caramel)] hover:text-[var(--color-gold)] transition-colors"
                  >
                    Read Post
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Grid Posts */}
      <section className="py-20 px-4 md:px-8 bg-[var(--bg)]">
        <div className="container mx-auto max-w-7xl">
          <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {gridPosts.map((post) => (
              <FadeUp key={post.slug} y={30} className="group flex flex-col h-full bg-[var(--surface)] border border-[var(--border-color)] rounded-2xl overflow-hidden shadow-[var(--card-shadow)] hover:shadow-[var(--card-shadow-hover)] transition-all duration-300">
                {/* Photo */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-900">
                  <ResponsiveImage
                    src={post.featuredImage}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-103"
                  />
                </div>

                {/* Details */}
                <div className="p-6 flex flex-col flex-grow justify-between gap-4">
                  <div className="flex flex-col gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {post.tags.slice(0, 2).map(t => (
                        <Badge key={t} variant="outline" className="text-[9px] px-2 py-0.5">{t}</Badge>
                      ))}
                    </div>
                    <h3 className="font-heading font-bold text-xl text-[var(--fg)] group-hover:text-[var(--color-caramel)] transition-colors leading-snug line-clamp-2">
                      <Link href={`/blog/${post.slug}`}>
                        {post.title}
                      </Link>
                    </h3>
                    <p className="text-xs text-[var(--muted-color)] leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="flex flex-col gap-4 border-t border-[var(--border-color)] pt-4 mt-auto">
                    {/* Meta row */}
                    <div className="flex items-center gap-4 text-[10px] text-[var(--muted-color)] font-medium">
                      <div className="flex items-center gap-1">
                        <Calendar size={12} />
                        <span>{formatDate(post.date)}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock size={12} />
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                    
                    {/* Author profile */}
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-2">
                        <div className="relative w-8 h-8 rounded-full overflow-hidden border border-[var(--color-caramel)]/20">
                          <ResponsiveImage
                            src={post.author.avatar}
                            alt={post.author.name}
                            fill
                            sizes="32px"
                            className="object-cover"
                          />
                        </div>
                        <div className="flex flex-col">
                          <span className="text-xs font-semibold text-[var(--fg)] leading-none">{post.author.name}</span>
                          <span className="text-[9px] text-[var(--muted-color)] mt-0.5">{post.author.role}</span>
                        </div>
                      </div>
                      
                      <Link
                        href={`/blog/${post.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[var(--color-caramel)] hover:text-[var(--color-gold)] transition-colors"
                      >
                        Read
                        <ArrowRight size={12} />
                      </Link>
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
