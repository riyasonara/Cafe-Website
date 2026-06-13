"use client";

import Image, { ImageProps } from "next/image";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { IMAGE_FALLBACK } from "@/lib/images";

type ResponsiveImageProps = Omit<ImageProps, "src"> & {
  src: string;
  fallbackSrc?: string;
  wrapperClassName?: string;
  /** Disable bottom vignette overlay on image shell */
  plain?: boolean;
};

function isLocalAsset(src: string) {
  return src.startsWith("/") && !src.startsWith("//");
}

function isSvg(src: string) {
  return src.endsWith(".svg");
}

export function ResponsiveImage({
  src,
  alt,
  className,
  fallbackSrc = IMAGE_FALLBACK,
  wrapperClassName,
  plain = false,
  ...props
}: ResponsiveImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [hasError, setHasError] = useState(false);
  const isFill = Boolean(props.fill);

  useEffect(() => {
    setCurrentSrc(src);
    setHasError(false);
  }, [src]);

  const handleError = () => {
    if (!hasError && currentSrc !== fallbackSrc) {
      setHasError(true);
      setCurrentSrc(fallbackSrc);
    }
  };

  return (
    <div
      className={cn(
        "image-shell",
        plain && "image-shell--plain",
        isFill ? "h-full w-full" : "w-full",
        wrapperClassName
      )}
    >
      <Image
        {...props}
        src={currentSrc}
        alt={alt}
        loading={props.priority ? undefined : props.loading ?? "lazy"}
        unoptimized={isSvg(currentSrc)}
        className={cn(
          "image-frame object-cover",
          isFill ? "h-full w-full" : "h-auto w-full",
          className
        )}
        onError={handleError}
      />
    </div>
  );
}

export default ResponsiveImage;
