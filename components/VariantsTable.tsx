import type { Product } from "@/data/types";

/**
 * Item numbers of a product: one row per SKU with size, packaging and origin,
 * exactly as printed in the catalog. No quantities or cart (B2B catalog).
 */
export default function VariantsTable({ product }: { product: Product }) {
  const hasOrigin = product.variants.some((v) => v.origin);
  return (
    <div className="overflow-x-auto rounded-xl border border-zinc-200">
      <table className="w-full min-w-[560px] border-collapse text-sm">
        <thead>
          <tr className="border-b border-zinc-200 bg-[#f6f4ef] text-left text-xs font-semibold uppercase tracking-[0.1em] text-zinc-600">
            <th className="px-4 py-3">Item No.</th>
            <th className="px-4 py-3">Size</th>
            <th className="px-4 py-3">Packaging / case</th>
            {hasOrigin && <th className="px-4 py-3">Origin</th>}
          </tr>
        </thead>
        <tbody>
          {product.variants.map((v) => (
            <tr key={v.sku} className="border-b border-zinc-100 last:border-0 hover:bg-zinc-50">
              <td className="px-4 py-3">
                <span className="font-semibold text-panel">{v.sku}</span>
                {v.label && (
                  <span className="ml-2 rounded bg-zinc-100 px-1.5 py-0.5 text-xs text-zinc-600">{v.label}</span>
                )}
              </td>
              <td className="px-4 py-3 text-zinc-600">{v.sizes ?? "—"}</td>
              <td className="px-4 py-3 text-zinc-600">{v.packaging}</td>
              {hasOrigin && <td className="px-4 py-3 text-zinc-600">{v.origin ?? "—"}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
