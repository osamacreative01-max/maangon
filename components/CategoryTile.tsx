import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Category } from "@/data/types";

/** Category card: product photo on a light ground, name and count below. */
export default function CategoryTile({
  category,
  count,
  priority = false,
}: {
  category: Category;
  count?: number;
  priority?: boolean;
}) {
  return (
    <Link
      href={`/category/${category.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-[0_20px_40px_-24px_rgba(0,0,0,0.35)]"
    >
      <div className="relative aspect-square bg-[#f4f5f7]">
        {category.image && (
          <Image
            src={category.image}
            alt={category.name}
            fill
            priority={priority}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-contain p-[12%] mix-blend-multiply transition-transform duration-[600ms] ease-out group-hover:scale-[1.04]"
          />
        )}
      </div>
      <div className="flex flex-1 items-center justify-between gap-3 border-t-[3px] border-brand bg-panel px-4 py-4 text-white md:px-5">
        <div>
          <h3 className="text-base font-medium leading-tight md:text-lg">{category.name}</h3>
          {count !== undefined && (
            <p className="mt-1 text-xs uppercase tracking-[0.14em] text-zinc-400">
              {count} {count === 1 ? "product" : "products"}
            </p>
          )}
        </div>
        <ArrowUpRight
          size={18}
          className="shrink-0 text-brand transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </div>
    </Link>
  );
}
