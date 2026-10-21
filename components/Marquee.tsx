import { CATEGORIES } from "@/data/categories";

/**
 * Infinite marquee strip of category names, separated by orange stars.
 * The list is duplicated (aria-hidden copy) for a seamless CSS loop; pauses on
 * hover. Pure CSS animation (respects prefers-reduced-motion via globals).
 */
export default function Marquee() {
  const names = CATEGORIES.map((c) => c.name);

  return (
    <div className="marquee-wrap fade-edges overflow-hidden border-y border-zinc-200 bg-white py-3">
      <div className="marquee-track" aria-hidden={false}>
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
            {names.map((name) => (
              <span key={name} className="flex items-center whitespace-nowrap">
                <span className="px-4 text-sm font-semibold uppercase tracking-wide text-zinc-700">
                  {name}
                </span>
                <span className="text-brand" aria-hidden>
                  ✦
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
