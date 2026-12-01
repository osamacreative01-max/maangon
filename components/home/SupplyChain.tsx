"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import StockImage from "@/components/StockImage";
import type { PhotoKey } from "@/data/photos";

const EASE = [0.22, 1, 0.36, 1] as const;

const CHAPTERS: { key: string; label: string; title: string; body: string; photo: PhotoKey }[] = [
  {
    key: "source",
    label: "Source",
    title: "Bought at the factory",
    body: "Coated, cotton and rubber gloves come from the factories we buy from in Vietnam and Korea, tagged, bagged and boxed for resale.",
    photo: "containers",
  },
  {
    key: "ship",
    label: "Import",
    title: "Full containers to the East Coast",
    body: "We handle the import end to end, so you buy from a US company and never manage an overseas order yourself.",
    photo: "shipCranes",
  },
  {
    key: "store",
    label: "Warehouse",
    title: "Stocked in Little Ferry, NJ",
    body: "Inventory sits in our New Jersey warehouse, ready to pick by the case, the bundle or the pallet.",
    photo: "warehouseAisle",
  },
  {
    key: "deliver",
    label: "Distribute",
    title: "Out to your dock",
    body: "Distributors, retailers, contractors and janitorial suppliers reorder from one source, with one invoice and one phone number.",
    photo: "forkliftLoading",
  },
];

/** Pinned, scroll-driven "factory to dock" story: the page's dealt moment. */
export default function SupplyChain() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1]);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const i = Math.min(CHAPTERS.length - 1, Math.floor(v * CHAPTERS.length));
    if (i !== active) setActive(i);
  });

  // Reduced motion: a calm, static four-step list.
  if (reduced) {
    return (
      <section id="how-we-work" className="bg-panel py-24 text-white">
        <div className="mx-auto max-w-7xl px-4">
          <Heading />
          <ol className="mt-12 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
            {CHAPTERS.map((c, i) => (
              <li key={c.key}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                  <StockImage photo={c.photo} sizes="(max-width: 768px) 100vw, 25vw" />
                </div>
                <p className="mt-5 text-sm font-semibold text-brand">0{i + 1} · {c.label}</p>
                <h3 className="mt-2 text-2xl">{c.title}</h3>
                <p className="mt-2 text-zinc-400">{c.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    );
  }

  const c = CHAPTERS[active];

  return (
    <section
      ref={ref}
      id="how-we-work"
      className="relative bg-panel text-white"
      style={{ height: `${CHAPTERS.length * 100}svh` }}
    >
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden">
        {/* Photographs: each new chapter wipes up over the last */}
        <div className="absolute inset-0">
          {CHAPTERS.map((ch, i) => (
            <motion.div
              key={ch.key}
              className="absolute inset-0"
              initial={false}
              animate={{
                clipPath: i <= active ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)",
                scale: i === active ? 1 : 1.08,
              }}
              transition={{ duration: 1.1, ease: EASE }}
              style={{ zIndex: i }}
            >
              <StockImage photo={ch.photo} sizes="100vw" />
            </motion.div>
          ))}
          <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#0d0c0c]/90 via-[#0d0c0c]/60 to-[#0d0c0c]/10" />
          <div className="absolute inset-x-0 top-0 z-10 h-48 bg-gradient-to-b from-[#0d0c0c]/80 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 z-10 h-56 bg-gradient-to-t from-[#0d0c0c]/95 via-[#0d0c0c]/60 to-transparent" />
        </div>

        <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 pb-10 pt-[calc(var(--header-h)+2.5rem)]">
          <Heading />

          <div className="mt-auto grid items-end gap-10 lg:grid-cols-[1fr_auto]">
            <AnimatePresence mode="wait">
              <motion.div
                key={c.key}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.55, ease: EASE }}
                className="max-w-xl"
              >
                <p className="font-display text-[clamp(5rem,13vw,11rem)] font-bold leading-none text-brand/90">
                  0{active + 1}
                </p>
                <h3 className="mt-2 text-3xl md:text-5xl">{c.title}</h3>
                <p className="mt-4 text-base leading-relaxed text-zinc-300 md:text-lg">{c.body}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Route rail */}
          <div className="mt-10">
            <div className="relative h-0.5 w-full rounded-full bg-white/25">
              <motion.div
                className="absolute inset-y-0 left-0 w-full origin-left bg-brand"
                style={{ scaleX: bar }}
              />
            </div>
            <ol className="mt-4 grid grid-cols-4 gap-2 text-xs uppercase tracking-[0.18em] sm:text-sm">
              {CHAPTERS.map((ch, i) => (
                <li
                  key={ch.key}
                  className={`transition-colors duration-500 ${i === active ? "text-brand" : i < active ? "text-white" : "text-zinc-400"}`}
                >
                  <span className="hidden sm:inline">0{i + 1} </span>
                  {ch.label}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

function Heading() {
  return (
    <div className="max-w-2xl">
      <p className="eyebrow text-brand">How the supply chain works</p>
      <h2 className="mt-3 text-3xl md:text-5xl">From the factory floor to your loading dock</h2>
    </div>
  );
}
