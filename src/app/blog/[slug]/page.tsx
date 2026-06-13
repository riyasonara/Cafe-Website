import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageTransition } from "@/components/animations/PageTransition";
import { Badge } from "@/components/ui/Badge";
import { blogPosts } from "@/data/blog-posts";
import { formatDate } from "@/lib/utils";
import { ArrowLeft, X, Link as LinkIcon, CalendarDays, Clock3, ExternalLink } from "lucide-react";
import { Metadata } from "next";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};
  
  return {
    title: `${post.title} | Coffee Chronicles`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.featuredImage }],
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  // Get related posts (exclude current)
  const relatedPosts = blogPosts
    .filter((p) => p.slug !== post.slug)
    .slice(0, 2);

  return (
    <PageTransition>
      {/* Article Hero Banner */}
      <section className="relative h-[50vh] md:h-[60vh] min-h-[350px] w-full bg-zinc-950 flex items-end">
        <ResponsiveImage
          src={post.featuredImage}
          alt={post.title}
          fill
          sizes="100vw"
          className="object-cover opacity-50"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f0a07] via-transparent to-black/30" />
        
        {/* Banner Details */}
        <div className="container mx-auto max-w-4xl px-4 md:px-8 pb-10 relative z-10 dark:text-white text-neutral-900 flex flex-col gap-4">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-caramel)] hover:text-white dark:hover:text-white hover:text-neutral-900 transition-colors mb-2 w-fit"
          >
            <ArrowLeft size={14} />
            Back to Blog
          </Link>
          
          <div className="flex flex-wrap gap-1.5">
            {post.tags.map(t => (
              <Badge key={t} variant="caramel" className="text-[10px]">{t}</Badge>
            ))}
          </div>
          
          <h1 className="text-3xl md:text-5xl font-bold font-heading leading-tight max-w-3xl">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-xs dark:text-white/70 text-neutral-900/70 mt-2">
            <div className="flex items-center gap-1.5">
              <CalendarDays size={14} className="text-[var(--color-caramel)]" />
              <span>{formatDate(post.date)}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock3 size={14} className="text-[var(--color-caramel)]" />
              <span>{post.readTime}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="py-16 px-4 md:px-8 bg-[var(--bg)]">
        <div className="container mx-auto max-w-4xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Share and Author details (Sticky Left side on wide screen) */}
            <div className="lg:col-span-3 lg:sticky lg:top-24 h-fit flex flex-col gap-8 border-b lg:border-b-0 border-[var(--border-color)] pb-8 lg:pb-0">
              {/* Author */}
              <div className="flex flex-row lg:flex-col items-center lg:items-start gap-4">
                <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-[var(--color-caramel)]/20 flex-shrink-0">
                  <ResponsiveImage
                    src={post.author.avatar}
                    alt={post.author.name}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-[var(--muted-color)] font-semibold uppercase tracking-wider">Written by</span>
                  <span className="text-base font-heading font-bold text-[var(--fg)] mt-0.5">{post.author.name}</span>
                  <span className="text-xs text-[var(--muted-color)]">{post.author.role}</span>
                </div>
              </div>

              {/* Share */}
              <div className="flex flex-col gap-3">
                <span className="text-xs text-[var(--muted-color)] font-semibold uppercase tracking-wider">Share Article</span>
                <div className="flex items-center gap-2">
                  <button className="p-2.5 rounded-full border border-[var(--border-color)] bg-[var(--surface)] text-[var(--fg)] hover:bg-[var(--color-caramel)] dark:hover:text-white hover:text-neutral-900 transition-colors cursor-pointer shadow-sm">
                    <ExternalLink size={16} />
                  </button>
                  <button className="p-2.5 rounded-full border border-[var(--border-color)] bg-[var(--surface)] text-[var(--fg)] hover:bg-[var(--color-caramel)] dark:hover:text-white hover:text-neutral-900 transition-colors cursor-pointer shadow-sm">
                    <X size={16} />
                  </button>
                  <button className="p-2.5 rounded-full border border-[var(--border-color)] bg-[var(--surface)] text-[var(--fg)] hover:bg-[var(--color-caramel)] dark:hover:text-white hover:text-neutral-900 transition-colors cursor-pointer shadow-sm">
                    <ExternalLink size={16} />
                  </button>
                  <button className="p-2.5 rounded-full border border-[var(--border-color)] bg-[var(--surface)] text-[var(--fg)] hover:bg-[var(--color-caramel)] dark:hover:text-white hover:text-neutral-900 transition-colors cursor-pointer shadow-sm">
                    <LinkIcon size={16} />
                  </button>
                </div>
              </div>
            </div>

            {/* Article Content paragraphs */}
            <div className="lg:col-span-9 flex flex-col gap-6 text-[var(--fg)] text-sm md:text-base leading-relaxed font-normal">
              {post.content.split("\n\n").map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="py-20 px-4 md:px-8 bg-[var(--surface)] border-t border-[var(--border-color)]">
          <div className="container mx-auto max-w-4xl">
            <h3 className="font-heading font-bold text-2xl text-[var(--fg)] mb-8 border-b border-[var(--border-color)] pb-3">
              Related Articles
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {relatedPosts.map((rPost) => (
                <div
                  key={rPost.slug}
                  className="flex flex-col gap-4 bg-[var(--bg)] border border-[var(--border-color)] rounded-2xl p-5 shadow-sm group hover:shadow-md transition-shadow duration-300"
                >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-zinc-900">
                    <ResponsiveImage
                      src={rPost.featuredImage}
                      alt={rPost.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 40vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-103"
                    />
                  </div>
                  <div className="flex flex-col gap-2 flex-grow justify-between">
                    <div className="flex flex-col gap-2">
                      <span className="text-[10px] font-semibold text-[var(--color-caramel)] uppercase tracking-wider">
                        {rPost.tags[0]}
                      </span>
                      <h4 className="font-heading font-semibold text-lg text-[var(--fg)] group-hover:text-[var(--color-caramel)] transition-colors line-clamp-2">
                        <Link href={`/blog/${rPost.slug}`}>
                          {rPost.title}
                        </Link>
                      </h4>
                    </div>
                    <div className="flex items-center justify-between text-[10px] text-[var(--muted-color)] border-t border-[var(--border-color)] pt-3 mt-3">
                      <span>{formatDate(rPost.date)}</span>
                      <span>{rPost.readTime}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </PageTransition>
  );
}
