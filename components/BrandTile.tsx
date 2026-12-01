import Image from "next/image";
import Link from "next/link";
import type { Brand } from "@/data/brands";

/**
 * One cell of the brand grid: the official logo when supplied, otherwise the
 * brand name set in type (never a drawn imitation of a logo).
 */
export default function BrandTile({ brand, compact = false }: { brand: Brand; compact?: boolean }) {
  const inner = (
    <>
      {brand.logo ? (
        <div className={`relative w-full ${compact ? "h-12" : "h-16"}`}>
          <Image src={brand.logo} alt={`${brand.name} logo`} fill sizes="240px" className="object-contain" />
        </div>
      ) : (
        <span
          className={`text-center font-semibold uppercase leading-tight tracking-[0.06em] text-panel transition-colors duration-300 group-hover:text-brand-dark ${
            compact ? "text-lg md:text-xl" : "text-xl md:text-2xl"
          }`}
        >
          {brand.name}
        </span>
      )}
      {!compact && brand.line && (
        <span className="mt-2 text-center text-xs font-medium uppercase tracking-[0.14em] text-zinc-500">
          {brand.line}
        </span>
      )}
    </>
  );

  const cls = `group flex flex-col items-center justify-center bg-white px-5 transition-all duration-300 ${
    compact ? "h-28 md:h-32" : "h-40 md:h-48"
  }`;

  return brand.category ? (
    <Link href={`/category/${brand.category}`} className={`${cls} hover:-translate-y-0.5 hover:shadow-[0_16px_32px_-20px_rgba(0,0,0,0.35)]`}>
      {inner}
    </Link>
  ) : (
    <div className={cls}>{inner}</div>
  );
}
