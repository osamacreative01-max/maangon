import Image from "next/image";
import { PackageSearch } from "lucide-react";

/**
 * Product image with a branded fallback placeholder when the file is missing.
 * Expects WebP/AVIF under /public (I keep catalog crops in /public/products).
 */
export default function ProductImage({
  src,
  alt,
  sizes = "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw",
  className = "",
  priority = false,
  contain = true,
}: {
  src?: string;
  alt: string;
  sizes?: string;
  className?: string;
  priority?: boolean;
  contain?: boolean;
}) {
  if (!src) {
    return (
      <div
        className={`flex h-full w-full items-center justify-center bg-zinc-100 ${className}`}
        aria-hidden
      >
        <PackageSearch size={40} className="text-zinc-300" />
      </div>
    );
  }
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={`${contain ? "object-contain" : "object-cover"} ${className}`}
    />
  );
}
