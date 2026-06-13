import React, { TextareaHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, className = "", rows = 4, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="mb-2 block text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[var(--muted-color)]">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          rows={rows}
          className={cn(
            "min-h-32 w-full rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--fg)] shadow-sm transition-colors placeholder:text-[color:var(--muted-soft)] focus:border-[var(--brand)] focus:bg-[var(--surface-strong)] focus:outline-none resize-y",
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

Textarea.displayName = "Textarea";
export default Textarea;
