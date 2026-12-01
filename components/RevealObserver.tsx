"use client";

import { useEffect } from "react";

const SELECTOR = "[data-reveal], [data-reveal-stagger] > *";

/**
 * Plays the scroll reveals (see "Scroll reveals" in globals.css): marks each
 * `data-reveal` element, and each child of a `data-reveal-stagger` group, with
 * `data-in` once it scrolls into view.
 *
 * Render it as the LAST element of a page: React runs effects only after the
 * whole page has hydrated, so the attribute is never added to markup React is
 * still matching against the server HTML. It only ever adds `data-in`, which
 * React does not manage, so re-renders keep it.
 */
export default function RevealObserver() {
  useEffect(() => {
    const show = (el: Element) => el.setAttribute("data-in", "");

    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(SELECTOR).forEach(show);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            show(e.target);
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.15 }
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
