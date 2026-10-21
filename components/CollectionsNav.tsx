import Link from "next/link";
import { CATEGORIES } from "@/data/categories";

/**
 * Sticky "Collections" sidebar listing every category, with the active one
 * highlighted. On mobile it becomes a horizontally scrolling chip row.
 */
export default function CollectionsNav({ active }: { active: string }) {
  return (
    <nav
      aria-label="Product categories"
      className="min-w-0 lg:sticky lg:top-24 lg:self-start"
    >
      <h2 className="mb-3 hidden text-sm font-bold uppercase tracking-wider text-zinc-500 lg:block">
        Collections
      </h2>

      {/* Mobile: horizontal chips; desktop: vertical list */}
      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 lg:mx-0 lg:block lg:overflow-visible lg:px-0 lg:pb-0">
        {CATEGORIES.map((c) => {
          const isActive = c.slug === active;
          return (
            <Link
              key={c.slug}
              href={`/category/${c.slug}`}
              aria-current={isActive ? "page" : undefined}
              className={
                isActive
                  ? "shrink-0 rounded-full bg-panel px-4 py-2 text-sm font-semibold text-brand transition-colors duration-200 ease-out lg:mb-1 lg:block lg:w-full lg:rounded-md"
                  : "shrink-0 rounded-full border border-zinc-300 bg-white px-4 py-2 text-sm text-zinc-600 transition-colors duration-200 ease-out hover:border-brand hover:bg-brand/15 hover:text-zinc-900 lg:mb-1 lg:block lg:w-full lg:rounded-md lg:border-0 lg:bg-transparent lg:px-3 lg:py-2"
              }
            >
              {c.name}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
