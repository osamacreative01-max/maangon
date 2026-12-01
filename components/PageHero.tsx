"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import StockImage from "@/components/StockImage";
import type { PhotoKey } from "@/data/photos";

const EASE = [0.22, 1, 0.36, 1] as const;

export type Crumb = { href?: string; label: string };

/**
 * Inner-page hero: a full-bleed photograph that slides under the transparent
 * masthead, with the same slow push-in and rising headline as the home hero.
 */
export default function PageHero({
  eyebrow,
  title,
  description,
  photo,
  src,
  srcAlt = "",
  crumbs,
  aside,
  size = "md",
  children,
}: {
  eyebrow: string;
  title: string;
  description?: React.ReactNode;
  /** Unsplash stand-in from data/photos.ts */
  photo?: PhotoKey;
  /** or a local image under /public */
  src?: string;
  srcAlt?: string;
  crumbs?: Crumb[];
  /** right-hand visual (e.g. a product cut-out) */
  aside?: React.ReactNode;
  size?: "md" | "lg";
  children?: React.ReactNode;
}) {
  const reduced = useReducedMotion();
  const enter = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { delay, duration: 0.8, ease: EASE },
        };

  return (
    <section
      className={`relative isolate -mt-[var(--header-h)] flex flex-col overflow-hidden bg-panel text-white ${
        size === "lg" ? "min-h-[100svh]" : "min-h-[62svh]"
      }`}
    >
      <div className="absolute inset-0 -z-10">
        <motion.div
          className="absolute inset-0"
          initial={reduced ? false : { scale: 1.12, filter: "brightness(0.4)" }}
          animate={{ scale: 1.02, filter: "brightness(1)" }}
          transition={{ duration: 2.6, ease: EASE }}
        >
          {photo ? (
            <StockImage photo={photo} sizes="100vw" priority />
          ) : src ? (
            <Image src={src} alt={srcAlt} fill priority sizes="100vw" className="object-cover" />
          ) : null}
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d0c0c]/92 via-[#0d0c0c]/70 to-[#0d0c0c]/25" />
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#0d0c0c] via-[#0d0c0c]/50 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#0d0c0c]/70 to-transparent" />
      </div>

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-4 pb-12 pt-[calc(var(--header-h)+3rem)] md:pb-16">
        <div className={`grid items-end gap-10 ${aside ? "lg:grid-cols-[1fr_minmax(0,420px)]" : ""}`}>
          <div className="min-w-0">
            {crumbs && (
              <motion.nav aria-label="Breadcrumb" className="mb-6 text-sm text-zinc-400" {...enter(0.3)}>
                <ol className="flex flex-wrap items-center gap-2">
                  {crumbs.map((c, i) => (
                    <li key={c.label} className="flex items-center gap-2">
                      {i > 0 && <span aria-hidden className="text-zinc-600">/</span>}
                      {c.href ? (
                        <Link href={c.href} className="transition-colors hover:text-brand">
                          {c.label}
                        </Link>
                      ) : (
                        <span className="text-zinc-200" aria-current="page">
                          {c.label}
                        </span>
                      )}
                    </li>
                  ))}
                </ol>
              </motion.nav>
            )}

            <motion.p
              className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand sm:text-sm sm:tracking-[0.26em]"
              {...enter(0.45)}
            >
              <span className="h-px w-6 bg-brand sm:w-10" aria-hidden />
              {eyebrow}
            </motion.p>

            <h1 className="mt-5 max-w-[18ch] text-[clamp(2.4rem,5.6vw,5.2rem)] font-bold leading-[1] tracking-[-0.03em]">
              <span className="word-mask">
                <motion.span
                  className="inline-block"
                  initial={reduced ? false : { y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.55, duration: 0.9, ease: EASE }}
                >
                  {title}
                </motion.span>
              </span>
            </h1>

            {description && (
              <motion.div
                className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-300 md:text-lg"
                {...enter(0.9)}
              >
                {description}
              </motion.div>
            )}

            {children && (
              <motion.div className="mt-8" {...enter(1.05)}>
                {children}
              </motion.div>
            )}
          </div>

          {aside && (
            <motion.div
              className="hidden lg:block"
              initial={reduced ? false : { opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 1, ease: EASE }}
            >
              {aside}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
