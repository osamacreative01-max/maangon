"use client";

import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";
import StockImage from "@/components/StockImage";
import type { PhotoKey } from "@/data/photos";

const INTERVAL = 6000;

/**
 * Home hero background: photographs that cross-fade on a timer, each with a
 * slow zoom while it is showing. The hero text (children) stays in place.
 * Pauses on hover, when the tab is hidden, and with the pause button; under
 * reduced motion it shows the first photo and does not advance.
 */
export default function HeroSlider({
  photos,
  labels,
  children,
}: {
  photos: PhotoKey[];
  /** Short accessible name per slide, e.g. "Jobsite". */
  labels: string[];
  children: React.ReactNode;
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const running = !paused && !hovered && !reduced;

  useEffect(() => {
    if (!running) return;
    const t = window.setTimeout(() => setIndex((i) => (i + 1) % photos.length), INTERVAL);
    return () => window.clearTimeout(t);
  }, [running, index, photos.length]);

  return (
    <section
      className="relative isolate overflow-hidden bg-panel text-white"
      aria-roledescription="carousel"
      aria-label="Moongoon Corp. — industrial hand protection"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="absolute inset-0 -z-10">
        {photos.map((p, i) => (
          <div
            key={p}
            aria-hidden={i !== index}
            className={`absolute inset-0 transition-opacity duration-[1400ms] ease-in-out ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
          >
            {/* Adding the class again restarts the slow zoom on each visit. */}
            <div className={`absolute inset-0 ${i === index && !reduced ? "slide-zoom" : ""}`}>
              <StockImage photo={p} sizes="100vw" priority={i === 0} />
            </div>
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-[#111]/90 via-[#111]/65 to-[#111]/20" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#111]/70 to-transparent" />
      </div>

      {children}

      {/* Slide controls */}
      <div className="absolute inset-x-0 bottom-0 z-10">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 pb-8">
          <div className="flex items-center gap-2">
            {photos.map((p, i) => (
              <button
                key={p}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show slide ${i + 1}: ${labels[i] ?? ""}`}
                aria-current={i === index}
                className="group flex h-11 items-center"
              >
                <span className="relative block h-[3px] w-10 overflow-hidden rounded-full bg-white/30 sm:w-14">
                  <span
                    key={i === index ? `bar-${index}-${running}` : "idle"}
                    className={`absolute inset-y-0 left-0 rounded-full bg-brand ${
                      i === index ? (running ? "slide-progress" : "w-full") : i < index ? "w-full opacity-60" : "w-0"
                    }`}
                  />
                </span>
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setPaused((v) => !v)}
            aria-label={paused ? "Play slideshow" : "Pause slideshow"}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-white/85 transition-colors hover:border-brand hover:text-brand"
          >
            {paused ? <Play size={15} /> : <Pause size={15} />}
          </button>
          <span className="ml-1 text-xs font-semibold tracking-[0.16em] text-white/70" aria-hidden>
            0{index + 1} / 0{photos.length}
          </span>
        </div>
      </div>
    </section>
  );
}
