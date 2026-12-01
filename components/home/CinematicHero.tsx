"use client";

import Link from "next/link";
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import StockImage from "@/components/StockImage";
import { siteConfig } from "@/data/site";

const EASE = [0.22, 1, 0.36, 1] as const;

const LINES = [
  ["Importer", "&", "distributor"],
  ["of", "work", "gloves"],
  ["and", "jobsite", "supplies."],
];

export default function CinematicHero({
  facts,
}: {
  facts: { value: string; label: string }[];
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  // Only the photograph drifts as the hero scrolls away; text stays put.
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);

  let word = 0;

  return (
    <section
      ref={ref}
      className="relative isolate -mt-[var(--header-h)] flex min-h-[100svh] flex-col overflow-hidden bg-panel text-white"
      aria-label="Moongoon Corporation — importer and distributor"
    >
      {/* Photograph: slow push-in once on load, light drift on scroll */}
      <motion.div
        className="absolute inset-0 -z-10"
        style={reduced ? undefined : { y: photoY }}
      >
        <motion.div
          className="absolute inset-0"
          initial={reduced ? false : { scale: 1.18, filter: "brightness(0.35)" }}
          animate={{ scale: 1.04, filter: "brightness(1)" }}
          transition={{ duration: 3.2, ease: EASE }}
        >
          <StockImage photo="portDusk" sizes="100vw" priority quality={85} />
        </motion.div>
        {/* Legibility: deep shade on the text side and along the bottom */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d0c0c]/90 via-[#0d0c0c]/55 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0d0c0c] via-[#0d0c0c]/60 to-transparent" />
      </motion.div>

      {/* Letterbox bars that open like a film's first frame */}
      {!reduced && (
        <>
          <motion.span
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[14vh] origin-top bg-black"
            initial={{ scaleY: 1 }}
            animate={{ scaleY: 0 }}
            transition={{ delay: 0.25, duration: 1.3, ease: EASE }}
          />
          <motion.span
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[14vh] origin-bottom bg-black"
            initial={{ scaleY: 1 }}
            animate={{ scaleY: 0 }}
            transition={{ delay: 0.25, duration: 1.3, ease: EASE }}
          />
        </>
      )}

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-4 pb-8 pt-[calc(var(--header-h)+2rem)] md:pb-14 md:pt-[calc(var(--header-h)+3rem)]">
        <motion.p
          initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.7, ease: EASE }}
          className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand sm:text-sm sm:tracking-[0.28em]"
        >
          <span className="h-px w-6 bg-brand sm:w-10" aria-hidden />
          Wholesale import &middot; {siteConfig.address.city}, {siteConfig.address.state}
        </motion.p>

        <h1 className="mt-6 max-w-[16ch] text-[clamp(2.3rem,7vw,6.6rem)] font-bold leading-[0.98] tracking-[-0.035em]">
          {LINES.map((line, li) => (
            <span key={li} className="block">
              {line.map((w) => {
                const i = word++;
                const accent = w === "distributor";
                return (
                  <span key={i} className="word-mask mr-[0.22em]">
                    <motion.span
                      className={`inline-block ${accent ? "text-brand" : ""}`}
                      initial={reduced ? false : { y: "105%" }}
                      animate={{ y: 0 }}
                      transition={{ delay: 0.8 + i * 0.06, duration: 0.9, ease: EASE }}
                    >
                      {w}
                    </motion.span>
                  </span>
                );
              })}
            </span>
          ))}
        </h1>

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.55, duration: 0.8, ease: EASE }}
          className="mt-7 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between"
        >
          <p className="max-w-xl text-base leading-relaxed text-zinc-300 md:text-lg">
            We buy direct from glove and apparel factories in Korea and
            Vietnam, land the containers in New Jersey and ship by the case,
            pallet or truckload to distributors, retailers and contractors.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="btn-primary group">
              Request wholesale pricing
              <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <a href={siteConfig.catalogPdf} download className="btn-ghost-light">
              <Download size={17} /> Download the catalog
            </a>
          </div>
        </motion.div>

        {/* Hard facts */}
        <motion.dl
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.9, duration: 0.9 }}
          className="mt-8 grid grid-cols-2 border-t border-white/15 pt-4 md:mt-14 md:grid-cols-4 md:pt-6"
        >
          {facts.map((f, i) => (
            <div
              key={f.label}
              className={`flex flex-col-reverse gap-1 py-2 md:px-6 ${i % 2 === 1 ? "pl-4 md:pl-6" : ""} ${
                i > 0 ? "md:border-l md:border-white/15" : "md:pl-0"
              }`}
            >
              <dt className="order-2 text-xs uppercase tracking-[0.18em] text-zinc-400">
                {f.label}
              </dt>
              <dd className="font-display text-xl font-bold text-white lg:text-2xl 2xl:text-3xl">
                {f.value}
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
