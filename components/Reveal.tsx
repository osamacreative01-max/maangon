"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Fades/slides its child into view the first time it enters the viewport.
 * Uses IntersectionObserver with a scroll-listener + mount-time fallback so
 * content is never stuck invisible. Respects prefers-reduced-motion (globals.css).
 */
export default function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let done = false;
    const show = () => {
      if (done) return;
      done = true;
      setVisible(true);
    };

    const inView = (margin = 0.92) => {
      const r = el.getBoundingClientRect();
      return r.top < window.innerHeight * margin && r.bottom > 0;
    };

    // Fallback checks (scroll + initial) in case IO is unavailable/unreliable.
    const check = () => {
      if (inView()) show();
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);

    // Primary trigger.
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) show();
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    io.observe(el);

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? "is-visible" : ""} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
