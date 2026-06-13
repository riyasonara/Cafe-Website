import React, { InputHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = "", type = "text", ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="mb-2 block text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[var(--muted-color)]">
            {label}
          </label>
        )}
        <input
          ref={ref}
          type={type}
          className={cn(
            "min-h-12 w-full rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--fg)] shadow-sm transition-colors placeholder:text-[color:var(--muted-soft)] focus:border-[var(--brand)] focus:bg-[var(--surface-strong)] focus:outline-none",
            error && "border-[var(--danger-text)] focus:border-[var(--danger-text)]",
            className
          )}
          {...props}
        />
        {error && <p className="mt-1.5 text-xs text-[var(--danger-text)]">{error}</p>}
      </div>
    );
  }
);

Input.displayName = "Input";
export default Input;
