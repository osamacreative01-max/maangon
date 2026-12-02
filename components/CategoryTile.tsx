import Image from "next/image";
import Link from "next/link";
import {
  Hand,
  Glasses,
  Shirt,
  Footprints,
  Umbrella,
  Package,
  TrafficCone,
  Layers,
  type LucideIcon,
} from "lucide-react";
import StockImage from "@/components/StockImage";
import type { Category } from "@/data/types";
import type { PhotoKey } from "@/data/photos";

const ICONS: Record<string, LucideIcon> = {
  "hand-protection": Hand,
  "eye-protection": Glasses,
  "safety-apparel": Shirt,
  "safety-footwear": Footprints,
  rainwear: Umbrella,
  "packaging-shipping": Package,
  "site-safety": TrafficCone,
  "general-industrial": Layers,
};

/**
 * Category tile (client's example): an in-use photograph filling the tile,
 * a dark name band along the bottom, and an orange corner carrying a line
 * icon for the category.
 */
export default function CategoryTile({
  category,
  count,
  priority = false,
}: {
  category: Category;
  count?: number;
  priority?: boolean;
}) {
  const Icon = ICONS[category.slug] ?? Layers;
  return (
    <Link
      href={`/category/${category.slug}`}
      className="group relative block aspect-[5/6] overflow-hidden rounded-xl bg-panel transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_24px_44px_-24px_rgba(0,0,0,0.5)]"
    >
      <div className="absolute inset-0 transition-transform duration-[700ms] ease-out group-hover:scale-[1.04]">
        {category.photo ? (
          <StockImage
            photo={category.photo as PhotoKey}
            sizes="(max-width: 768px) 50vw, 25vw"
            priority={priority}
          />
        ) : category.image ? (
          <Image src={category.image} alt="" fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover" />
        ) : null}
      </div>

      {/* Name band */}
      <div className="absolute inset-x-0 bottom-0 flex min-h-[30%] items-center bg-gradient-to-t from-[#121010] via-[#121010]/95 to-[#121010]/80 pl-4 pr-[28%] md:pl-5">
        <div className="py-3">
          <h3 className="text-base font-semibold leading-tight text-white md:text-xl">{category.name}</h3>
          {count !== undefined && (
            <p className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-zinc-400 md:text-xs">
              {count} {count === 1 ? "product" : "products"}
            </p>
          )}
        </div>
      </div>

      {/* Orange corner with the category icon */}
      <div
        aria-hidden
        className="absolute bottom-0 right-0 flex h-[34%] w-[34%] items-end justify-end bg-brand p-3 transition-colors duration-300 group-hover:bg-[#ffb73d] md:p-4"
        style={{ clipPath: "polygon(100% 0, 100% 100%, 0 100%)" }}
      >
        <Icon className="h-8 w-8 text-white md:h-11 md:w-11" strokeWidth={1.5} />
      </div>
    </Link>
  );
}
