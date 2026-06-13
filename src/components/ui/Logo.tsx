"use client";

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
  showWordmark?: boolean;
  onMedia?: boolean;
}

export function Logo({
  variant = "full",
  theme = "auto",
  className,
  href = "/",
  showWordmark = true,
  onMedia = false,
}: LogoProps) {
  const { theme: activeTheme } = useTheme();
  const resolvedTheme = theme === "auto" ? activeTheme : theme;
  const wordmarkPrimary =
    onMedia && resolvedTheme === "dark"
      ? "text-[var(--on-media)]"
      : "text-[var(--fg)]";
  const content =
    variant === "mark" ? (
      <svg
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn("h-10 w-10 md:h-11 md:w-11 select-none", className)}
        aria-hidden
      >
        <circle
          cx="22"
          cy="22"
          r="20"
          fill="currentColor"
          className="text-[var(--brand)]"
        />
        <path
          d="M22 12C16.48 12 12 16.48 12 22C12 27.52 16.48 32 22 32C27.52 32 32 27.52 32 22C32 16.48 27.52 12 22 12ZM22 30C17.59 30 14 26.41 14 22C14 17.59 17.59 14 22 14C26.41 14 30 17.59 30 22C30 26.41 26.41 30 22 30Z"
          fill="currentColor"
          className="text-[var(--button-primary-fg)]"
        />
        <path
          d="M22 16C19.79 16 18 17.79 18 20C18 22.21 19.79 24 22 24C24.21 24 26 22.21 26 20C26 17.79 24.21 16 22 16ZM22 22C20.9 22 20 21.1 20 20C20 18.9 20.9 18 22 18C23.1 18 24 18.9 24 20C24 21.1 23.1 22 22 22Z"
          fill="currentColor"
          className="text-[var(--button-primary-fg)]"
        />
        <path
          d="M19 26C19 26 20.5 28 22 28C23.5 28 25 26 25 26"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          className="text-[var(--button-primary-fg)]"
        />
        <path
          d="M18 9C18 9 19.5 7 22 7C24.5 7 26 9 26 9"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          className="text-[var(--button-primary-fg)] opacity-60"
        />
        <path
          d="M16 10C16 10 18.5 8 22 8C25.5 8 28 10 28 10"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          className="text-[var(--button-primary-fg)] opacity-40"
        />
      </svg>
    ) : (
      <span className={cn("inline-flex items-center gap-3", className)}>
        <svg
          viewBox="0 0 44 44"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-10 w-10 shrink-0 md:h-11 md:w-11"
          aria-hidden
        >
          <circle
            cx="22"
            cy="22"
            r="20"
            fill="currentColor"
            className="text-[var(--brand)]"
          />
          <path
            d="M22 12C16.48 12 12 16.48 12 22C12 27.52 16.48 32 22 32C27.52 32 32 27.52 32 22C32 16.48 27.52 12 22 12ZM22 30C17.59 30 14 26.41 14 22C14 17.59 17.59 14 22 14C26.41 14 30 17.59 30 22C30 26.41 26.41 30 22 30Z"
            fill="currentColor"
            className="text-[var(--button-primary-fg)]"
          />
          <path
            d="M22 16C19.79 16 18 17.79 18 20C18 22.21 19.79 24 22 24C24.21 24 26 22.21 26 20C26 17.79 24.21 16 22 16ZM22 22C20.9 22 20 21.1 20 20C20 18.9 20.9 18 22 18C23.1 18 24 18.9 24 20C24 21.1 23.1 22 22 22Z"
            fill="currentColor"
            className="text-[var(--button-primary-fg)]"
          />
          <path
            d="M19 26C19 26 20.5 28 22 28C23.5 28 25 26 25 26"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="text-[var(--button-primary-fg)]"
          />
          <path
            d="M18 9C18 9 19.5 7 22 7C24.5 7 26 9 26 9"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="text-[var(--button-primary-fg)] opacity-60"
          />
          <path
            d="M16 10C16 10 18.5 8 22 8C25.5 8 28 10 28 10"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="text-[var(--button-primary-fg)] opacity-40"
          />
        </svg>
        {showWordmark && (
          <span className="font-heading font-bold tracking-[0.2em] text-lg md:text-xl leading-none">
            <span className={cn(wordmarkPrimary)}>VELVET</span>
            <span className="block text-xs font-medium tracking-[0.45em] text-[var(--brand)] md:text-sm">
              ROAST
            </span>
          </span>
        )}
      </span>
    );

  if (href === null || href === "") {
    return (
      <span className="inline-flex shrink-0 items-center select-none">
        {content}
      </span>
    );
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
