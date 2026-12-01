"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Check } from "lucide-react";
import StockImage from "@/components/StockImage";
import type { PhotoKey } from "@/data/photos";

export type Value = { title: string; body: string; photo: PhotoKey; tag: string; points?: string[] };

/**
 * Value cards that pin and stack on top of each other while scrolling; the
 * cards underneath ease back slightly so the stack reads as depth.
 */
export default function ValueStack({ values }: { values: Value[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  return (
    <div ref={ref} className="relative mt-14">
      {values.map((v, i) => (
        <Card
          key={v.title}
          value={v}
          index={i}
          total={values.length}
          progress={scrollYProgress}
          still={!!reduced}
        />
      ))}
    </div>
  );
}

function Card({
  value,
  index,
  total,
  progress,
  still,
}: {
  value: Value;
  index: number;
  total: number;
  progress: MotionValue<number>;
  still: boolean;
}) {
  // Each card shrinks a little once later cards slide over it.
  const start = index / total;
  const target = 1 - (total - 1 - index) * 0.04;
  const scale = useTransform(progress, [start, 1], [1, target]);

  return (
    <div
      className="mb-6 md:sticky md:mb-10"
      style={{ top: `calc(var(--header-h) + 1.5rem + ${index * 18}px)` }}
    >
      <motion.article
        style={still ? undefined : { scale, transformOrigin: "top center" }}
        className="grid overflow-hidden rounded-2xl bg-panel text-white shadow-[0_-20px_60px_-30px_rgba(0,0,0,0.6)] md:min-h-[56svh] md:grid-cols-2"
      >
        <div className="flex flex-col justify-between gap-10 p-8 md:p-12 lg:p-14">
          <div className="flex items-center justify-between">
            <span className="font-display text-6xl font-bold text-brand md:text-7xl">
              0{index + 1}
            </span>
            <span className="rounded-full border border-white/20 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-zinc-300">
              {value.tag}
            </span>
          </div>
          <div>
            <h3 className="text-3xl leading-tight md:text-5xl">{value.title}</h3>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-zinc-300">{value.body}</p>
            {value.points && (
              <ul className="mt-8 grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-3">
                {value.points.map((p) => (
                  <li key={p} className="flex items-start gap-2 bg-[#1d1a1b] px-4 py-4 text-sm leading-snug text-zinc-200">
                    <Check size={16} className="mt-0.5 shrink-0 text-brand" />
                    {p}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
        <div className="relative min-h-[240px] md:min-h-0">
          <StockImage photo={value.photo} sizes="(max-width: 768px) 100vw, 50vw" />
        </div>
      </motion.article>
    </div>
  );
}
