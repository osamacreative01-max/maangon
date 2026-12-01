"use client";

import { Fragment, useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

/**
 * Large statement whose words light up one by one as the section scrolls
 * through the viewport. Under reduced motion every word is simply lit.
 */
export default function StatementReveal({
  eyebrow,
  text,
  accent = [],
}: {
  eyebrow: string;
  text: string;
  /** words (exact, punctuation included) that light up in brand orange */
  accent?: string[];
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 85%", "end 45%"],
  });
  const words = text.split(" ");

  return (
    <section className="bg-white py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-4">
        <p className="eyebrow text-brand-dark">{eyebrow}</p>
        <p
          ref={ref}
          className="mt-8 max-w-[22ch] font-display text-[clamp(2.1rem,5.2vw,5rem)] font-bold leading-[1.08] tracking-[-0.03em]"
        >
          {words.map((w, i) => (
            <Fragment key={i}>
              <Word
                progress={scrollYProgress}
                range={[i / words.length, (i + 1) / words.length]}
                accent={accent.includes(w)}
                still={!!reduced}
              >
                {w}
              </Word>{" "}
            </Fragment>
          ))}
        </p>
      </div>
    </section>
  );
}

function Word({
  children,
  progress,
  range,
  accent,
  still,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  accent: boolean;
  still: boolean;
}) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span
      className={`inline-block ${accent ? "text-brand-dark" : "text-panel"}`}
      style={still ? undefined : { opacity }}
    >
      {children}
    </motion.span>
  );
}
