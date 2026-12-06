"use client";

import { useState } from "react";
import Image, { type ImageProps } from "next/image";

interface FallbackImageProps extends Omit<ImageProps, "onError"> {
  fallbackSrc?: string;
  fallbackClassName?: string;
}

/**
 * Client image leaf with graceful fallback on load error so parent sections
 * (such as AboutSection) can remain Server Components.
 */
export function FallbackImage({
  src,
  alt,
  className = "",
  fallbackSrc = "/images/logo-bengkel-bunul.png",
  fallbackClassName = "p-6 object-contain bg-surface-container-high opacity-80",
  ...props
}: FallbackImageProps) {
  const [imgSrc, setImgSrc] = useState(src);
  const [hasError, setHasError] = useState(false);

  return (
    <Image
      {...props}
      src={imgSrc}
      alt={alt}
      className={`${className} ${hasError ? fallbackClassName : ""}`.trim()}
      onError={() => {
        if (!hasError) {
          setHasError(true);
          setImgSrc(fallbackSrc);
        }
      }}
    />
  );
}
