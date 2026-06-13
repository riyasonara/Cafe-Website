"use client";

import Image from "next/image";
import Link from "next/link";
import { useTheme } from "@/providers/ThemeProvider";
import { SITE_NAME } from "@/lib/constants";
import { cn } from "@/lib/utils";

type LogoVariant = "full" | "mark";
type LogoTheme = "auto" | "light" | "dark";

interface LogoProps {
  variant?: LogoVariant;
  theme?: LogoTheme;
  className?: string;
  href?: string | null;
  priority?: boolean;
  showWordmark?: boolean;
  onMedia?: boolean;
}

export function Logo({
  variant = "full",
  theme = "auto",
  className,
  href = "/",
  priority = false,
  showWordmark = true,
  onMedia = false,
}: LogoProps) {
  const { theme: activeTheme } = useTheme();
  const resolvedTheme = theme === "auto" ? activeTheme : theme;
  const wordmarkPrimary = onMedia
    ? "text-[var(--on-media)]"
    : resolvedTheme === "dark"
      ? "text-[var(--footer-fg)]"
      : "text-[var(--fg)]";

  const content =
    variant === "mark" ? (
      <Image
        src="/images/brand/logo-mark.svg"
        alt={SITE_NAME}
        width={44}
        height={44}
        priority={priority}
        className={cn("h-10 w-10 md:h-11 md:w-11 select-none", className)}
      />
    ) : (
      <span className={cn("inline-flex items-center gap-3", className)}>
        <Image
          src="/images/brand/logo-mark.svg"
          alt=""
          width={44}
          height={44}
          priority={priority}
          aria-hidden
          className="h-10 w-10 shrink-0 md:h-11 md:w-11"
        />
        {showWordmark && (
          <span className="flex flex-col leading-none">
            <span
              className={cn(
                "font-heading text-lg font-bold tracking-[0.2em] md:text-xl",
                wordmarkPrimary
              )}
            >
              VELVET
            </span>
            <span className="font-heading text-xs font-medium tracking-[0.45em] text-[var(--brand)] md:text-sm">
              ROAST
            </span>
          </span>
        )}
      </span>
    );

  if (href === null || href === "") {
    return <span className="inline-flex shrink-0 items-center select-none">{content}</span>;
  }

  return (
    <Link
      href={href}
      className="inline-flex shrink-0 items-center"
      aria-label={`${SITE_NAME} home`}
    >
      {content}
    </Link>
  );
}

export default Logo;
