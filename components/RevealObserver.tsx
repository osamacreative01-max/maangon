"use client";

import { useEffect } from "react";

const SELECTOR = "[data-reveal], [data-reveal-stagger] > *";

/**
 * Plays the scroll reveals (see "Scroll reveals" in globals.css).
 *
 * Render it as the LAST element of a page: React runs effects only after the
 * whole page has hydrated, so nothing here touches markup React is still
 * matching against the server HTML. It only adds `data-in` (and the
 * `data-reveal-ready` flag on <html>), which React does not manage.
 *
 * First load: whatever is already on screen (or above it) is marked
 * `data-in="static"` and stays as painted; only content further down animates
 * when it scrolls in, so nothing flickers. After a client-side navigation the
 * flag is already set, so the new page's visible content animates in too.
 */
export default function RevealObserver() {
  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) {
      document.querySelectorAll(SELECTOR).forEach((el) => el.setAttribute("data-in", "static"));
      return;
    }

    const firstLoad = !root.hasAttribute("data-reveal-ready");
    if (firstLoad) {
      const fold = window.innerHeight * 0.92;
      document.querySelectorAll(SELECTOR).forEach((el) => {
        if (el.getBoundingClientRect().top < fold) el.setAttribute("data-in", "static");
      });
      root.setAttribute("data-reveal-ready", "");
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.setAttribute("data-in", "");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.12 }
    );

    const watched = new WeakSet<Element>();
    const scan = () => {
      document.querySelectorAll(`:is(${SELECTOR}):not([data-in])`).forEach((el) => {
        if (watched.has(el)) return;
        watched.add(el);
        io.observe(el);
      });
    };

    scan();
    // Filtered product grids add new cards after the first render.
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}
