"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Product } from "@/data/types";
import ProductCard from "@/components/ProductCard";

/**
 * Auto-scrolling product carousel (Popular Picks).
 * - Pauses on hover / focus / touch
 * - Draggable via pointer events
 * - Arrow buttons scroll one card-width
 * - Stops auto-scrolling when the user reaches the end (loops back to start)
 */
export default function ProductCarousel({
  products,
  autoMs = 3500,
}: {
  products: Product[];
  autoMs?: number;
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const draggingRef = useRef(false);
  const startXRef = useRef(0);
  const startScrollRef = useRef(0);
  const movedRef = useRef(false);
  const [dragging, setDragging] = useState(false);

  // Auto-scroll loop.
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const t = setInterval(() => {
      if (pausedRef.current || draggingRef.current) return;
      const max = el.scrollWidth - el.clientWidth;
      if (el.scrollLeft >= max - 4) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: el.clientWidth * 0.8, behavior: "smooth" });
      }
    }, autoMs);
    return () => clearInterval(t);
  }, [autoMs]);

  const scrollByCard = (dir: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * (el.clientWidth * 0.6), behavior: "smooth" });
  };

  // Drag-to-scroll.
  const onPointerDown = (e: React.PointerEvent) => {
    const el = scrollerRef.current;
    if (!el || e.button !== 0) return;
    draggingRef.current = true;
    movedRef.current = false;
    startXRef.current = e.clientX;
    startScrollRef.current = el.scrollLeft;
    el.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const el = scrollerRef.current;
    if (!el || !draggingRef.current) return;
    const dx = e.clientX - startXRef.current;
    if (!movedRef.current) {
      if (Math.abs(dx) <= 4) return; // below drag threshold — treat as a click
      movedRef.current = true;
      setDragging(true);
      // Free the scroll position from snap points while dragging, otherwise
      // scroll-snap-type: mandatory fights every scrollLeft assignment.
      el.style.scrollSnapType = "none";
    }
    el.scrollLeft = startScrollRef.current - dx;
  };
  const endDrag = (e: React.PointerEvent) => {
    const el = scrollerRef.current;
    draggingRef.current = false;
    if (el && movedRef.current) el.style.scrollSnapType = ""; // hand snapping back to CSS
    if (el && el.hasPointerCapture?.(e.pointerId)) el.releasePointerCapture(e.pointerId);
    setDragging(false);
  };
  // Stop the browser's native image/link drag (it fires pointercancel and
  // kills the drag-to-scroll gesture when grabbing a card image).
  const stopNativeDrag = (e: React.DragEvent) => e.preventDefault();

  return (
    <div className="relative">
      <div className="mb-4 flex justify-end gap-2">
        <button
          type="button"
          onClick={() => scrollByCard(-1)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-300 bg-white transition-colors hover:border-brand"
          aria-label="Scroll products left"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          type="button"
          onClick={() => scrollByCard(1)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-300 bg-white transition-colors hover:border-brand"
          aria-label="Scroll products right"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      <div
        ref={scrollerRef}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        onMouseEnter={() => (pausedRef.current = true)}
        onMouseLeave={() => (pausedRef.current = false)}
        onFocus={() => (pausedRef.current = true)}
        onBlur={() => (pausedRef.current = false)}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onDragStart={stopNativeDrag}
        style={{
          cursor: dragging ? "grabbing" : "grab",
          touchAction: "pan-y",
          userSelect: dragging ? "none" : undefined,
        }}
        aria-label="Popular product picks"
      >
        {products.map((p) => (
          <div
            key={p.slug}
            className="w-[74vw] shrink-0 snap-start sm:w-[46vw] md:w-[31vw] lg:w-[300px] xl:w-[360px]"
            onClickCapture={(e) => {
              // Suppress link navigation after a drag.
              if (movedRef.current) {
                e.preventDefault();
                e.stopPropagation();
              }
            }}
          >
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </div>
  );
}
