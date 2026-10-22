import type { Metadata } from "next";
import Link from "next/link";
import { Ruler, Hand, ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";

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
      {/* Hero */}
      <section className="panel-bg relative overflow-hidden py-14 text-white">
        <span className="absolute inset-x-0 top-0 h-1.5 bg-brand" aria-hidden />
        <div className="mx-auto max-w-7xl px-4">
          <nav aria-label="Breadcrumb" className="mb-4 text-sm text-zinc-400">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-brand">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href="/certifications" className="hover:text-brand">
                  Certifications &amp; Sourcing
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li className="text-zinc-200">Sizing Guide</li>
            </ol>
          </nav>
          <span className="text-sm font-bold uppercase tracking-widest text-brand">
            Fit reference
          </span>
          <h1 className="mt-2 text-3xl font-black md:text-4xl">
            Glove <span className="text-accent">Sizing Guide</span>
          </h1>
          <p className="mt-3 max-w-2xl text-zinc-300">
            How to measure your hand and match it to the S–XL size runs printed
            in our catalog.
          </p>
        </div>
      </section>

      {/* Measure steps */}
      <section className="py-14">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <Reveal key={s.title} delay={i * 100}>
                <div className="relative h-full rounded-2xl border border-zinc-200 bg-white p-8 text-center">
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-panel px-3.5 py-1.5 text-sm font-black text-brand">
                    {i + 1}
                  </span>
                  {i === 1 ? (
                    <Ruler size={32} className="mx-auto mt-2 text-brand-dark" />
                  ) : (
                    <Hand size={32} className="mx-auto mt-2 text-brand-dark" />
                  )}
                  <h2 className="mt-4 text-lg font-bold text-panel">{s.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                    {s.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Size table */}
      <section className="stripe-bg py-14">
        <div className="mx-auto max-w-3xl px-4">
          <Reveal>
            <h2 className="mb-6 text-center text-3xl font-black text-panel">
              Size <span className="text-accent">chart</span>
            </h2>
            <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-zinc-200 bg-zinc-50 text-xs font-bold uppercase tracking-wider text-zinc-500">
                    <th className="px-6 py-4">Size</th>
                    <th className="px-6 py-4">Palm measurement</th>
                    <th className="px-6 py-4">Also known as</th>
                  </tr>
                </thead>
                <tbody>
                  {SIZES.map(([size, palm, label]) => (
                    <tr
                      key={size}
                      className="border-b border-zinc-100 last:border-0"
                    >
                      <td className="px-6 py-4">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand text-sm font-black text-panel">
                          {size}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-mono text-lg font-bold text-panel">
                        {palm}
                      </td>
                      <td className="px-6 py-4 text-zinc-600">{label}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          {/* Notes */}
          <Reveal delay={150}>
            <ul className="mt-8 space-y-3">
              {NOTES.map((n) => (
                <li
                  key={n}
                  className="flex items-start gap-3 rounded-xl border border-zinc-200 bg-white p-4 text-sm leading-relaxed text-zinc-600"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                  {n}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={250}>
            <div className="mt-10 text-center">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded bg-brand px-6 py-3 font-bold text-black transition-colors hover:bg-brand-dark"
              >
                Browse gloves <ArrowRight size={16} />
              </Link>
              <p className="mt-3 text-sm text-zinc-500">
                Still unsure about sizing?{" "}
                <Link
                  href="/contact"
                  className="font-semibold text-brand-dark hover:underline"
                >
                  Ask us
                </Link>{" "}
                — we reply within one business day.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
