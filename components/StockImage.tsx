"use client";

import Image, { type ImageLoaderProps } from "next/image";
import { PHOTOS, type PhotoKey } from "@/data/photos";

/**
 * Unsplash's CDN (imgix) resizes on request, so the browser gets a crisp file
 * at its real device width (2x/3x included) instead of an upscaled one.
 */
function unsplashLoader({ src, width, quality }: ImageLoaderProps) {
  return `https://images.unsplash.com/${src}?auto=format&fit=max&w=${width}&q=${quality ?? 85}`;
}

export default function StockImage({
  photo,
  sizes,
  priority = false,
  className = "",
  quality = 85,
}: {
  photo: PhotoKey;
  sizes: string;
  priority?: boolean;
  className?: string;
  quality?: number;
}) {
  const p = PHOTOS[photo];
  return (
    <Image
      loader={unsplashLoader}
      src={p.id}
      alt={p.alt}
      fill
      sizes={sizes}
      priority={priority}
      quality={quality}
      className={`object-cover ${className}`}
      style={{ objectPosition: "focus" in p ? p.focus : "center" }}
    />
  );
}
