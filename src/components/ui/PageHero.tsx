import React from "react";
import { cn } from "@/lib/utils";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";

interface PageHeroProps {
  title: string;
  description: string;
  eyebrow: string;
  image: string;
  className?: string;
  contentClassName?: string;
  align?: "center" | "left";
  priority?: boolean;
}

export function PageHero({
  title,
  description,
  eyebrow,
  image,
  className,
  contentClassName,
  align = "center",
  priority = false,
}: PageHeroProps) {
  const isCentered = align === "center";

  return (
    <section className={cn("page-hero", className)}>
      <div className="page-hero__media">
        <ResponsiveImage
          src={image}
          alt={title}
          fill
          priority={priority}
          plain
          sizes="100vw"
          className="scale-[1.03]"
        />
        <div className="page-hero__overlay" />
      </div>

      <div className="site-container page-hero__content">
        <div
          className={cn(
            "flex max-w-3xl flex-col gap-5",
            isCentered ? "mx-auto items-center text-center" : "items-start text-left",
            contentClassName
          )}
        >
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="max-w-[12ch] text-4xl leading-[0.98] text-[var(--on-media)] sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="max-w-2xl text-sm leading-7 text-[var(--on-media-muted)] sm:text-base">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}

export default PageHero;
