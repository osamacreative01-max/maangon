import type { Metadata } from "next";
import Link from "next/link";
import { Ruler, Hand, ArrowRight } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import RevealObserver from "@/components/RevealObserver";

export const metadata: Metadata = {
  title: "Glove Sizing Guide",
  description:
    "How to measure your hand for work gloves — S 7\", M 8\", L 9\", XL 10\" palm measurements, plus tips for ordering the right size run.",
};

const SIZES: [string, string, string][] = [
  ["S", '7"', "Small"],
  ["M", '8"', "Medium"],
  ["L", '9"', "Large"],
  ["XL", '10"', "Extra Large"],
];

const STEPS = [
  {
    title: "Spread your hand",
    body: "Lay your hand flat on a table, fingers relaxed and slightly apart.",
  },
  {
    title: "Measure the palm",
    body: "Measure around the widest part of your palm, excluding the thumb.",
  },
  {
    title: "Match the size",
    body: "Compare the measurement to the table below. Between sizes? Choose the larger size for a more comfortable fit.",
  },
];

const NOTES = [
  "Catalog fit notes such as \"Fits Medium to Large hands\" or \"Fits Large to X-Large hands\" refer to these same size runs.",
  'Some gloves are sold as one-size or by case size runs (e.g. S–XL, 6–13, 30–40) — each product page lists the exact run.',
  "Bulk buyers: tell us your size mix when requesting a quote and we'll confirm packaging by size (e.g. 12 dozen/box, S–XL).",
  "Winter and lined gloves typically fit closer — consider sizing up when ordering thermal styles.",
];

export default function SizingGuidePage() {
  return (
    <>
      <PageBanner
        title="Glove Sizing Guide"
        text="How to measure a hand and match it to the S–XL size runs printed in our catalog."
        src="/hero.webp"
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/category/hand-protection", label: "Hand Protection" },
          { label: "Sizing guide" },
        ]}
      />

      {/* Measure steps */}
      <section className="bg-white py-24 md:py-28">
        <div className="mx-auto max-w-7xl px-4">
          <p className="eyebrow text-brand-dark">How to measure</p>
          <h2 data-reveal="up-2" className="mt-4 max-w-3xl text-4xl leading-[1.05] md:text-6xl">
            Three steps, one tape measure.
          </h2>
          <ol data-reveal-stagger="up" className="mt-14 grid gap-px overflow-hidden rounded-xl border border-zinc-200 bg-zinc-200 md:grid-cols-3">
            {STEPS.map((st, i) => (
              <li key={st.title} className="bg-white p-8 transition-colors duration-300 hover:bg-[#f4f3f0]">
                <div className="flex items-center justify-between">
                  <span className="font-display text-4xl font-bold text-brand-dark">0{i + 1}</span>
                  {i === 1 ? (
                    <Ruler size={28} className="text-zinc-400" />
                  ) : (
                    <Hand size={28} className="text-zinc-400" />
                  )}
                </div>
                <h3 className="mt-6 text-2xl text-panel">{st.title}</h3>
                <p className="mt-3 leading-relaxed text-zinc-600">{st.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Size table + notes */}
      <section className="bg-[#f4f3f0] py-24 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-4 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="eyebrow text-brand-dark">Size chart</p>
            <h2 data-reveal="up-2" className="mt-4 text-4xl leading-[1.05] md:text-5xl">Palm measurement by size.</h2>
            <div className="mt-10 overflow-hidden rounded-xl border border-zinc-300 bg-white">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-zinc-200 text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500">
                    <th className="px-6 py-4">Size</th>
                    <th className="px-6 py-4">Palm</th>
                    <th className="px-6 py-4">Also known as</th>
                  </tr>
                </thead>
                <tbody>
                  {SIZES.map(([size, palm, label]) => (
                    <tr key={size} className="border-b border-zinc-100 transition-colors last:border-0 hover:bg-[#f4f3f0]">
                      <td className="px-6 py-4">
                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-panel text-sm font-bold text-white">
                          {size}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-display text-2xl font-bold text-panel">{palm}</td>
                      <td className="px-6 py-4 text-zinc-600">{label}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <p className="eyebrow text-brand-dark">Ordering notes</p>
            <ul className="mt-6 border-t border-zinc-300">
              {NOTES.map((n) => (
                <li key={n} className="flex items-start gap-4 border-b border-zinc-300 py-5 leading-relaxed text-zinc-700">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                  {n}
                </li>
              ))}
            </ul>
            <div data-reveal="up-3" className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link href="/products" className="btn-primary">
                Browse gloves <ArrowRight size={17} />
              </Link>
              <Link href="/contact" className="btn-ghost-dark">
                Ask about sizing
              </Link>
            </div>
          </div>
        </div>
      </section>
      <RevealObserver />
    </>
  );
}
