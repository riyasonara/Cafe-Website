import React from "react";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface StarRatingProps {
  rating: number;
  className?: string;
}

export function StarRating({ rating, className = "" }: StarRatingProps) {
  return (
    <div className={cn("flex items-center gap-1", className)}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={16}
          className={cn(
            star <= rating
              ? "fill-[var(--color-caramel)] text-[var(--color-caramel)]"
              : "text-[var(--border-color)]"
          )}
        />
      ))}
    </div>
  );
}

export default StarRating;
