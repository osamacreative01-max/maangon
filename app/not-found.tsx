import Link from "next/link";
import { SearchX, Home, ArrowRight } from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import StockImage from "@/components/StockImage";

export default function NotFound() {
  return (
    <section className="relative isolate -mt-[var(--header-h)] flex min-h-[100svh] items-center overflow-hidden bg-panel pb-20 pt-[calc(var(--header-h)+4rem)] text-white">
      <div className="absolute inset-0 -z-10 opacity-40">
        <StockImage photo="containers" sizes="100vw" />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0d0c0c]/80 via-[#0d0c0c]/85 to-[#0d0c0c]" />
      <div className="mx-auto max-w-7xl px-4 text-center">
        <SearchX size={52} className="mx-auto text-brand" />
        <p className="eyebrow mt-6 text-brand">
          404 — Page not found
        </p>
        <h1 className="mx-auto mt-4 max-w-[16ch] text-[clamp(2.4rem,5vw,4.6rem)] leading-[1]">
          This page isn&apos;t in the catalog.
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-zinc-300">
          The link may be outdated, or the product moved. Try the catalog index
          or jump into a category below.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="btn-primary"
          >
            <Home size={16} /> Back to home
          </Link>
          <Link
            href="/products"
            className="btn-ghost-light"
          >
            Browse all products <ArrowRight size={15} />
          </Link>
        </div>

        <div className="mx-auto mt-12 max-w-3xl">
          <p className="eyebrow mb-4 text-zinc-400">
            Popular categories
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {CATEGORIES.slice(0, 8).map((c) => (
              <Link
                key={c.slug}
                href={`/category/${c.slug}`}
                className="inline-flex min-h-11 items-center rounded-full border border-white/20 px-4 text-sm text-zinc-300 transition-colors hover:border-brand hover:text-brand"
              >
                {c.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
