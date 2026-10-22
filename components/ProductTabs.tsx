"use client";

import { useState } from "react";
import type { Product } from "@/data/types";
import { siteConfig } from "@/data/site";
import { getCategory } from "@/data/categories";

type TabKey = "specs" | "features" | "ordering";

const TABS: { key: TabKey; label: string }[] = [
  { key: "specs", label: "Specifications" },
  { key: "features", label: "Features & Applications" },
  { key: "ordering", label: "Packaging & Ordering" },
];

/**
 * Product detail tabs. "Ordering" always shows the honest wholesale line —
 * there is no online pricing anywhere on the site.
 */
export default function ProductTabs({ product }: { product: Product }) {
  const [tab, setTab] = useState<TabKey>("specs");
  const category = getCategory(product.categorySlug);

  const packagingRows = Array.from(
    new Set(product.variants.map((v) => v.packaging))
  );

  return (
    <div className="max-w-5xl">
      <div role="tablist" aria-label="Product details" className="flex flex-wrap gap-1 border-b border-zinc-200">
        {TABS.map((t) => (
          <button
            key={t.key}
            role="tab"
            id={`tab-${t.key}`}
            aria-selected={tab === t.key}
            aria-controls={`panel-${t.key}`}
            onClick={() => setTab(t.key)}
            className={`-mb-px border-b-2 px-4 py-2.5 text-sm font-bold transition-colors ${
              tab === t.key
                ? "border-brand text-panel"
                : "border-transparent text-zinc-500 hover:text-zinc-800"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="pt-6">
        {tab === "specs" && (
          <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                Category
              </dt>
              <dd className="mt-1 font-semibold text-panel">
                {category?.name ?? product.categorySlug}
              </dd>
            </div>
            {product.fit && (
              <div>
                <dt className="text-xs font-bold uppercase tracking-wider text-zinc-400">Fit</dt>
                <dd className="mt-1 font-semibold text-panel">{product.fit}</dd>
              </div>
            )}
            {product.weight && (
              <div>
                <dt className="text-xs font-bold uppercase tracking-wider text-zinc-400">Weight</dt>
                <dd className="mt-1 font-semibold text-panel">{product.weight}</dd>
              </div>
            )}
            <div>
              <dt className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                Variants
              </dt>
              <dd className="mt-1 font-semibold text-panel">
                {product.variants.length} item
                {product.variants.length === 1 ? "" : "s"}
              </dd>
            </div>
            {packagingRows.map((pkg) => (
              <div key={pkg}>
                <dt className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                  Packaging
                </dt>
                <dd className="mt-1 font-semibold text-panel">{pkg}</dd>
              </div>
            ))}
          </dl>
        )}

        {tab === "features" && (
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="mb-3 font-bold text-panel">Features</h3>
              {product.features?.length ? (
                <ul className="space-y-2">
                  {product.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-zinc-600">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                      {f}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-zinc-500">
                  Contact us for full specifications.
                </p>
              )}
            </div>
            <div>
              <h3 className="mb-3 font-bold text-panel">Applications</h3>
              {product.applications?.length ? (
                <ul className="space-y-2">
                  {product.applications.map((a) => (
                    <li key={a} className="flex items-start gap-2 text-sm text-zinc-600">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                      {a}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-zinc-500">
                  Contact us for recommended applications.
                </p>
              )}
            </div>
          </div>
        )}

        {tab === "ordering" && (
          <div className="max-w-2xl">
            <h3 className="mb-3 font-bold text-panel">Packaging</h3>
            <ul className="space-y-2">
              {packagingRows.map((pkg) => (
                <li key={pkg} className="flex items-start gap-2 text-sm text-zinc-600">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                  {pkg}
                </li>
              ))}
            </ul>
            <h3 className="mb-2 mt-6 font-bold text-panel">Ordering</h3>
            <p className="text-sm text-zinc-600">
              {siteConfig.pricing}. Wholesale and bulk orders welcome.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
