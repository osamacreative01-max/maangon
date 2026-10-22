"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Animates a numeric stat ("500+", "12") with a count-up when it scrolls into
 * view. Non-numeric values ("Worldwide", "ISO 9001") render statically.
 * Falls back to a scroll listener if IntersectionObserver doesn't fire.
 */
export default function StatCounter({ value }: { value: string }) {
  const match = /^(\d+)(\D*)$/.exec(value);
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(match ? "0" + match[2] : value);

  useEffect(() => {
    if (!match) return;
    const target = Number(match[1]);
    const suffix = match[2];
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Reduced motion → zero-length animation, so the first frame lands on the
    // final value (state is still only set inside the rAF callback below).
    const duration = reduced ? 0 : 1300;

    let raf = 0;
    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      cleanup();
      const t0 = performance.now();
      const tick = (now: number) => {
        const t = duration === 0 ? 1 : Math.min(1, (now - t0) / duration);
        // easeOutCubic
        const eased = 1 - Math.pow(1 - t, 3);
        setDisplay(Math.round(target * eased) + suffix);
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.9 && r.bottom > 0) start();
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) start();
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    function cleanup() {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    }

    return () => {
      cleanup();
      cancelAnimationFrame(raf);
    };
  }, [value]); // eslint-disable-line react-hooks/exhaustive-deps

  return <span ref={ref}>{display}</span>;
}
