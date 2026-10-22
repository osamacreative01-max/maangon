"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play, ChevronDown } from "lucide-react";

type Slide = {
  image: string;
  alt: string;
  /** photo = full-bleed cover; product = dark panel with product cutout */
  kind: "photo" | "product";
  eyebrow: string;
  title: string[];
  /** Index of the word rendered in brand orange (catalog two-tone rule). */
  highlight: number;
  sub: string;
  ctas: { href: string; label: string; variant: "primary" | "ghost" }[];
  position?: string;
};

const SLIDES: Slide[] = [
  {
    image: "/images/hero-cover.jpg",
    alt: "Worker wearing white and red-dipped industrial work gloves",
    kind: "photo",
    eyebrow: "Product Catalog",
    title: ["Industrial", "Work", "Gloves"],
    highlight: 2,
    sub: "A professional importer and supplier of industrial work gloves, dedicated to high-quality hand protection for businesses worldwide.",
    ctas: [
      { href: "#categories", label: "Explore Products", variant: "primary" },
      { href: "/contact", label: "Request a Quote", variant: "ghost" },
    ],
  },
  {
    image: "/products/shamrock-latex-gloves.webp",
    alt: "Shamrock 5-mil examination latex gloves",
    kind: "product",
    eyebrow: "Disposable Gloves",
    title: ["Nitrile,", "Vinyl", "&", "Latex"],
    highlight: 3,
    sub: "Powder-free examination-grade gloves for medical, food service and general-purpose use.",
    ctas: [
      { href: "#categories", label: "Explore Products", variant: "primary" },
      { href: "/contact", label: "Request a Quote", variant: "ghost" },
    ],
  },
  {
    image: "/products/p14-th0518x-lm.webp",
    alt: "Reflective hi-vis dry-fit hoodie",
    kind: "product",
    eyebrow: "Hi-Vis & Apparel",
    title: ["Hi-Vis", "Workwear", "&", "Apparel"],
    highlight: 3,
    sub: "Reflective dry-fit layers, hoodies, jackets and fleece vests that keep crews visible and warm.",
    ctas: [
      { href: "#categories", label: "Explore Products", variant: "primary" },
      { href: "/contact", label: "Request a Quote", variant: "ghost" },
    ],
  },
  {
    image: "/products/p15-b8605-br.webp",
    alt: "Jacata steel toe work boot",
    kind: "product",
    eyebrow: "Boots & Site Safety",
    title: ["Boots,", "Rainwear", "&", "Site", "Safety"],
    highlight: 4,
    sub: "Work boots, rainwear, eyewear, cones and jobsite consumables — one reliable supplier.",
    ctas: [
      { href: "#categories", label: "Explore Products", variant: "primary" },
      { href: "/contact", label: "Request a Quote", variant: "ghost" },
    ],
  },
  {
    image: "/products/tarp-application-1.webp",
    alt: "Flatbed truck load covered with a blue poly tarp",
    kind: "photo",
    eyebrow: "Tarps & Packaging",
    title: ["Tarps,", "Sandbags", "&", "Packaging"],
    highlight: 3,
    sub: "Heavy-duty poly tarps, woven sandbags, stretch film and tape — ready for bulk orders.",
    ctas: [
      { href: "#categories", label: "Explore Products", variant: "primary" },
      { href: "/contact", label: "Request a Quote", variant: "ghost" },
    ],
    position: "center 62%",
  },
];

const INTERVAL = 6000;
const EASE = [0.22, 1, 0.36, 1] as const;

/** Word-by-word masked headline (overflow-hidden mask, staggered rise). */
function AnimatedHeadline({
  slide,
  playKey,
}: {
  slide: Slide;
  playKey: number;
}) {
  const reduced = useReducedMotion();
  return (
    <h1 className="text-4xl font-black leading-[1.05] tracking-tight text-white md:text-5xl lg:text-6xl">
      {slide.title.map((word, i) => (
        <span key={`${playKey}-${i}`} className="word-mask mr-[0.28em]">
          <motion.span
            className={
              i === slide.highlight
                ? "inline-block text-accent underline-sweep"
                : "inline-block"
            }
            initial={reduced ? false : { y: "110%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: i * 0.08, duration: 0.7, ease: EASE }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}

export default function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const go = useCallback((next: number) => {
    setIndex(((next % SLIDES.length) + SLIDES.length) % SLIDES.length);
  }, []);

  // Autoplay (disabled for reduced motion or while paused).
  useEffect(() => {
    if (paused || reduced) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), INTERVAL);
    return () => clearInterval(t);
  }, [paused, reduced, index]);

  const slide = SLIDES[index];

  return (
    <section
      className="relative isolate min-h-[86vh] overflow-hidden panel-bg text-white md:min-h-[700px] xl:min-h-[760px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 48) go(index + (dx < 0 ? 1 : -1));
        touchX.current = null;
      }}
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured product categories"
    >
      {/* Backgrounds (all mounted so images stay loaded) */}
      {SLIDES.map((s, i) => (
        <div
          key={s.image}
          aria-hidden={i !== index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            i === index ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        >
          {s.kind === "photo" ? (
            <>
              <Image
                src={s.image}
                alt={s.alt}
                fill
                sizes="100vw"
                priority={i === 0}
                className={`object-cover ${!reduced && i === index ? "kb-zoom" : ""}`}
                style={{ objectPosition: s.position ?? "center" }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-panel via-panel/85 to-panel/25" />
            </>
          ) : (
            <div className="absolute inset-0 panel-bg" />
          )}
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-panel/80 to-transparent" />
        </div>
      ))}

      {/* Content */}
      <div className="relative mx-auto flex min-h-[86vh] max-w-7xl items-center px-4 py-24 md:min-h-[700px] xl:min-h-[760px]">
        <div className="grid w-full items-center gap-8 md:grid-cols-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="max-w-xl"
            >
              <motion.span
                initial={reduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05, duration: 0.5, ease: EASE }}
                className="inline-block rounded-sm bg-brand px-3 py-1 text-xs font-bold uppercase tracking-widest text-panel"
              >
                {slide.eyebrow}
              </motion.span>

              <div className="mt-5">
                <AnimatedHeadline slide={slide} playKey={index} />
              </div>

              <motion.p
                initial={reduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.5, ease: EASE }}
                className="mt-5 max-w-lg text-lg leading-relaxed text-zinc-300"
              >
                {slide.sub}
              </motion.p>

              <motion.div
                initial={reduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.5, ease: EASE }}
                className="mt-8 flex flex-wrap gap-3"
              >
                {slide.ctas.map((cta) =>
                  cta.variant === "primary" ? (
                    <Link
                      key={cta.label}
                      href={cta.href}
                      className="rounded-sm bg-brand px-6 py-3 font-bold text-black transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-lg hover:shadow-brand/30"
                    >
                      {cta.label}
                    </Link>
                  ) : (
                    <Link
                      key={cta.label}
                      href={cta.href}
                      className="rounded-sm border border-white/30 px-6 py-3 font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:border-brand hover:text-brand"
                    >
                      {cta.label}
                    </Link>
                  )
                )}
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* Product-cutout slides: big product image on the right */}
          {slide.kind === "product" && (
            <div className="pointer-events-none relative hidden aspect-square w-full max-w-lg justify-self-end md:block">
              <AnimatePresence mode="wait">
                <motion.div
                  key={index}
                  initial={reduced ? false : { opacity: 0, scale: 0.94, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.6, ease: EASE }}
                  className="absolute inset-0"
                >
                  <Image
                    src={slide.image}
                    alt={slide.alt}
                    fill
                    sizes="(max-width: 768px) 0vw, 40vw"
                    priority={index === 0}
                    className="object-contain drop-shadow-2xl"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>

      {/* Arrows (desktop) */}
      <button
        type="button"
        aria-label="Previous slide"
        onClick={() => go(index - 1)}
        className="absolute left-3 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-panel/50 text-white backdrop-blur transition-all hover:border-brand hover:bg-panel hover:text-brand sm:flex"
      >
        <ChevronLeft size={18} />
      </button>
      <button
        type="button"
        aria-label="Next slide"
        onClick={() => go(index + 1)}
        className="absolute right-3 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-panel/50 text-white backdrop-blur transition-all hover:border-brand hover:bg-panel hover:text-brand sm:flex"
      >
        <ChevronRight size={18} />
      </button>

      {/* Bottom bar: progress segments + pause, scroll indicator */}
      <div className="absolute inset-x-0 bottom-0 z-10">
        <div className="mx-auto flex max-w-7xl items-end justify-between px-4 pb-5">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5" role="tablist" aria-label="Slides">
              {SLIDES.map((s, i) => (
                <button
                  key={s.image}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Go to slide ${i + 1}: ${s.eyebrow}`}
                  onClick={() => go(i)}
                  className="h-1 w-10 overflow-hidden rounded-full bg-white/25 sm:w-14"
                >
                  {i === index ? (
                    <span
                      key={`${index}-${paused}`}
                      className="block h-full w-full origin-left rounded-full bg-brand"
                      style={{
                        animation: reduced
                          ? undefined
                          : `progressFill ${INTERVAL}ms linear forwards`,
                        animationPlayState: paused ? "paused" : "running",
                      }}
                    />
                  ) : i < index ? (
                    <span className="block h-full w-full rounded-full bg-brand/60" />
                  ) : null}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Play carousel" : "Pause carousel"}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 text-white/80 transition-colors hover:border-brand hover:text-brand"
            >
              {paused ? <Play size={13} /> : <Pause size={13} />}
            </button>
          </div>

          {/* Bouncing scroll indicator */}
          <a
            href="#categories"
            className="scroll-indicator hidden flex-col items-center gap-1 text-xs uppercase tracking-widest text-white/70 transition-colors hover:text-brand sm:flex"
          >
            Scroll
            <ChevronDown size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
