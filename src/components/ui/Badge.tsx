import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "caramel" | "outline";
  className?: string;
}

export function Badge({ children, variant = "default", className = "" }: BadgeProps) {
  const baseStyles =
    "inline-flex items-center rounded-full px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em]";
  
  const variants = {
    default: "border border-[var(--border-color)] bg-[var(--surface-hover)] text-[var(--fg)]",
    caramel: "border border-transparent bg-[var(--brand)] text-[var(--button-primary-fg)]",
    outline: "border border-[color:var(--brand)]/45 bg-transparent text-[var(--brand)]",
  };

  return (
    <span className={cn(baseStyles, variants[variant], className)}>
      {children}
    </span>
  );
}

export default Badge;
