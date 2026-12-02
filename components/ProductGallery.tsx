"use client";

import { useState } from "react";
import { X, Ruler } from "lucide-react";
import ProductImage from "./ProductImage";

/**
 * Product gallery: main image with click-to-zoom lightbox + thumbnails.
 * When the product is a glove, a "Sizing guide" trigger opens a modal.
 */
export default function ProductGallery({
  images,
  alt,
  showSizingGuide = false,
}: {
  images: string[];
  alt: string;
  showSizingGuide?: boolean;
}) {
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [guide, setGuide] = useState(false);
  const list = images.length ? images : [undefined];

  return (
    <div className="min-w-0 lg:max-w-[640px]">
      <div className="relative aspect-square overflow-hidden rounded-xl border border-zinc-200 bg-white">
        <button
          type="button"
          onClick={() => setZoom(true)}
          className="absolute inset-0 h-full w-full cursor-zoom-in"
          aria-label={`Zoom ${alt}`}
        >
          <ProductImage
            src={list[active]}
            alt={alt}
            sizes="(max-width: 1024px) 100vw, 40vw"
            priority
            className="p-[3%] transition-transform duration-500 hover:scale-105"
          />
        </button>

        {showSizingGuide && (
          <button
            type="button"
            onClick={() => setGuide(true)}
            className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-panel shadow backdrop-blur transition-colors hover:bg-brand"
          >
            <Ruler size={13} /> Sizing guide
          </button>
        )}
      </div>

      {list.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto">
          {list.map((src, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActive(i)}
              className={`relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border-2 bg-white transition-colors ${
                i === active ? "border-brand" : "border-transparent hover:border-zinc-300"
              }`}
              aria-label={`View image ${i + 1}`}
              aria-current={i === active}
            >
              <ProductImage src={src} alt={`${alt} thumbnail ${i + 1}`} sizes="64px" />
            </button>
          ))}
        </div>
      )}

      {/* Lightbox */}
      {zoom && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-panel/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`${alt} zoomed`}
          onClick={() => setZoom(false)}
        >
          <button
            type="button"
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
            onClick={() => setZoom(false)}
            aria-label="Close zoom"
          >
            <X size={20} />
          </button>
          <div
            className="relative h-[82vh] w-[92vw] max-w-4xl overflow-hidden rounded-xl bg-white"
            onClick={(e) => e.stopPropagation()}
          >
            <ProductImage src={list[active]} alt={alt} sizes="92vw" />
          </div>
        </div>
      )}

      {/* Sizing guide modal */}
      {guide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-panel/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Glove sizing guide"
          onClick={() => setGuide(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-black text-panel">Glove Sizing Guide</h3>
              <button
                type="button"
                onClick={() => setGuide(false)}
                className="rounded p-1 text-zinc-400 hover:bg-zinc-100"
                aria-label="Close sizing guide"
              >
                <X size={18} />
              </button>
            </div>
            <p className="text-sm text-zinc-600">
              Measure around the widest part of your palm (excluding the thumb).
            </p>
            <table className="mt-4 w-full text-sm">
              <thead>
                <tr className="border-b border-zinc-200 text-left text-xs font-bold uppercase tracking-wider text-zinc-500">
                  <th className="py-2">Size</th>
                  <th className="py-2">Palm (inches)</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["S", '7"'],
                  ["M", '8"'],
                  ["L", '9"'],
                  ["XL", '10"'],
                ].map(([size, palm]) => (
                  <tr key={size} className="border-b border-zinc-100 last:border-0">
                    <td className="py-2 font-bold text-panel">{size}</td>
                    <td className="py-2 text-zinc-600">{palm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 text-xs text-zinc-400">
              Between sizes? Choose the larger size for a more comfortable fit.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
