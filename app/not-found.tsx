import Link from "next/link";
import { SearchX, Home, ArrowRight } from "lucide-react";
import { CATEGORIES } from "@/data/categories";

export default function NotFound() {
  return (
    <section className="panel-bg flex min-h-[70vh] items-center py-20 text-white">
      <div className="mx-auto max-w-7xl px-4 text-center">
        <SearchX size={52} className="mx-auto text-brand" />
        <p className="mt-6 text-sm font-bold uppercase tracking-widest text-brand">
          404 — Page not found
        </p>
        <h1 className="mt-3 text-3xl font-black md:text-4xl">
          This page isn&apos;t in the <span className="text-accent">catalog</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-zinc-300">
          The link may be outdated, or the product moved. Try the catalog index
          or jump into a category below.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-sm bg-brand px-5 py-3 font-bold text-black transition-colors hover:bg-brand-dark"
          >
            <Home size={16} /> Back to home
          </Link>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-sm border border-white/30 px-5 py-3 font-semibold transition-colors hover:border-brand hover:text-brand"
          >
            Browse all products <ArrowRight size={15} />
          </Link>
        </div>

        <div className="mx-auto mt-12 max-w-3xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-widest text-zinc-400">
            Popular categories
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {CATEGORIES.slice(0, 8).map((c) => (
              <Link
                key={c.slug}
                href={`/category/${c.slug}`}
                className="rounded-full border border-white/20 px-3.5 py-1.5 text-sm text-zinc-300 transition-colors hover:border-brand hover:text-brand"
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
