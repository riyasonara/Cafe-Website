"use client";

import React, { ButtonHTMLAttributes, ComponentPropsWithoutRef, forwardRef } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type SharedButtonProps = {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "media";
  size?: "sm" | "md" | "lg";
  className?: string;
};

type LinkButtonProps = SharedButtonProps &
  Omit<ComponentPropsWithoutRef<typeof Link>, "className" | "href"> & {
    href: string;
  };

type NativeButtonProps = SharedButtonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onDrag" | "onDragStart" | "onDragEnd"> & {
    href?: undefined;
  };

type ButtonProps = LinkButtonProps | NativeButtonProps;

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", className = "", children, ...props }, ref) => {
    const baseStyles =
      "group inline-flex items-center justify-center gap-2 rounded-full border font-semibold tracking-[0.2em] uppercase transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 disabled:pointer-events-none disabled:opacity-50";

    const variants = {
      primary:
        "border-transparent bg-[var(--button-primary-bg)] text-[var(--button-primary-fg)] shadow-[var(--shadow-soft)] hover:-translate-y-0.5 hover:bg-[var(--button-primary-hover-bg)]",
      secondary:
        "border-[var(--border-color)] bg-[var(--surface)] text-[var(--fg)] shadow-sm hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)]",
      outline:
        "border-[var(--button-outline-border)] bg-transparent text-[var(--button-outline-fg)] hover:-translate-y-0.5 hover:bg-[var(--button-outline-hover-bg)] hover:text-[var(--button-outline-hover-fg)]",
      ghost:
        "border-transparent bg-transparent text-[var(--fg)] hover:bg-[var(--surface-hover)] hover:text-[var(--brand)]",
      media:
        "border-[var(--on-media-border)] bg-[var(--on-media-bg)] text-[var(--on-media)] hover:-translate-y-0.5 hover:bg-[var(--on-media-hover-bg)] hover:text-[var(--on-media)]",
    };

    const sizes = {
      sm: "min-h-10 px-4 py-2 text-[0.68rem]",
      md: "min-h-12 px-6 py-3 text-[0.72rem]",
      lg: "min-h-14 px-7 py-3.5 text-[0.78rem]",
    };

    const buttonClass = cn(baseStyles, variants[variant], sizes[size], className);
    const buttonContent = <span className="inline-flex items-center gap-2">{children}</span>;

    if ("href" in props && props.href) {
      const { href, ...linkProps } = props as LinkButtonProps;
      return (
        <Link href={href} className={buttonClass} {...linkProps}>
          {buttonContent}
        </Link>
      );
    }

    const buttonProps = props as NativeButtonProps;

    return (
      <button ref={ref} className={buttonClass} {...buttonProps} type={buttonProps.type ?? "button"}>
        {buttonContent}
      </button>
    );
  }
);

Button.displayName = "Button";
export default Button;
