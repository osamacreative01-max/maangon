import Image from "next/image";
import Link from "next/link";
import type { Brand } from "@/data/brands";

/**
 * One cell of the brand grid: the brand's official logo inside a fixed
 * logo area (about 200 × 80 px; 160 × 64 in the compact home strip), scaled
 * to fit without stretching and centred, with what we carry from the brand
 * below it. Without a logo file the name is set in type instead.
 */
/**
 * Logos have very different shapes (Sigma is 7× wider than tall, Safeguard is
 * square). Giving each the same box makes wide ones look tiny, so each logo
 * gets roughly the same visual area instead, capped to the 200 × 80 area.
 */
function logoBox(size: [number, number] | undefined, compact: boolean) {
  const maxW = compact ? 168 : 210;
  const maxH = compact ? 64 : 80;
  if (!size) return { width: maxW, height: maxH };
  const ratio = size[0] / size[1];
  const area = (compact ? 0.52 : 0.55) * maxW * maxH;
  let width = Math.sqrt(area * ratio);
  let height = width / ratio;
  if (width > maxW) {
    width = maxW;
    height = width / ratio;
  }
  if (height > maxH) {
    height = maxH;
    width = height * ratio;
  }
  return { width: Math.round(width), height: Math.round(height) };
}

export default function BrandTile({ brand, compact = false }: { brand: Brand; compact?: boolean }) {
  const box = logoBox(brand.logoSize, compact);
  const inner = (
    <>
      {brand.logo ? (
        <div className={`flex w-full items-center justify-center ${compact ? "h-16" : "h-20"}`}>
        <div className="relative max-w-full" style={{ width: box.width, height: box.height }}>
          <Image
            src={brand.logo}
            alt={`${brand.name} logo`}
            fill
            sizes={compact ? "160px" : "200px"}
            unoptimized={brand.logo.endsWith(".svg")}
            className="object-contain transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        </div>
        </div>
      ) : (
        <span
          className={`text-center font-semibold uppercase leading-tight tracking-[0.06em] text-panel ${
            compact ? "text-lg md:text-xl" : "text-xl md:text-2xl"
          }`}
        >
          {brand.name}
        </span>
      )}
      {!compact && brand.line && (
        <span className="mt-6 flex w-full items-center justify-center gap-2 text-center text-[11px] font-semibold uppercase tracking-[0.1em] text-zinc-500 sm:gap-3 sm:text-xs">
          <span aria-hidden className="hidden h-px w-5 shrink-0 bg-zinc-300 sm:block" />
          <span className="min-w-0 lg:whitespace-nowrap">{brand.line}</span>
          <span aria-hidden className="hidden h-px w-5 shrink-0 bg-zinc-300 sm:block" />
        </span>
      )}
    </>
  );

  const cls = `group flex flex-col items-center justify-center bg-white px-4 transition-all duration-300 sm:px-6 ${
    compact ? "h-28 md:h-32" : "h-52 md:h-56"
  }`;

  return brand.category ? (
    <Link
      href={`/category/${brand.category}`}
      aria-label={`${brand.name}: ${brand.line ?? "products"}`}
      className={`${cls} hover:-translate-y-0.5 hover:shadow-[0_16px_32px_-20px_rgba(0,0,0,0.35)]`}
    >
      {inner}
    </Link>
  ) : (
    <div className={cls}>{inner}</div>
  );
}
