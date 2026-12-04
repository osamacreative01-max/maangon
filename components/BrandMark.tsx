import Image from "next/image";
import type { Brand } from "@/data/brands";

/**
 * A brand's logo at a fixed height, keeping its proportions and aligned left.
 * Falls back to the brand name in type when there is no logo file.
 */
export default function BrandMark({
  brand,
  height = 40,
  maxWidth = 160,
}: {
  brand: Brand;
  height?: number;
  maxWidth?: number;
}) {
  if (!brand.logo) {
    return (
      <span className="font-semibold uppercase tracking-[0.06em] text-panel" style={{ fontSize: Math.max(12, height * 0.4) }}>
        {brand.name}
      </span>
    );
  }
  const [w, h] = brand.logoSize ?? [maxWidth, height];
  // Square-ish marks read smaller than wide wordmarks at the same height.
  if (w / h < 1.6) height = Math.round(height * 1.45);
  const width = Math.min(maxWidth, Math.round((w / h) * height));
  const shownHeight = Math.round(width * (h / w));
  return (
    <span className="relative inline-block shrink-0" style={{ width, height: Math.min(height, shownHeight) }}>
      <Image
        src={brand.logo}
        alt={`${brand.name} logo`}
        fill
        sizes={`${width * 2}px`}
        unoptimized={brand.logo.endsWith(".svg")}
        className="object-contain object-left"
      />
    </span>
  );
}
