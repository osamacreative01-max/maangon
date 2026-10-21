"use client";

import { Phone, ClipboardList } from "lucide-react";
import { useEffect, useState } from "react";
import { siteConfig, CONTACT } from "@/data/site";
import { useQuoteStore } from "@/lib/quote-store";

/**
 * Floating action buttons (bottom-right): Request Quote + Call.
 * WhatsApp appears only when the client confirms a number (config flag).
 */
export default function FloatingActions() {
  const [mounted, setMounted] = useState(false);
  const items = useQuoteStore((s) => s.items);
  const setOpen = useQuoteStore((s) => s.setOpen);

  useEffect(() => setMounted(true), []);
  const count = mounted ? items.reduce((n, i) => n + i.qty, 0) : 0;

  return (
    <div className="fixed bottom-5 right-5 z-30 flex flex-col items-end gap-2.5">
      <a
        href={CONTACT.tel}
        className="group flex h-12 w-12 items-center justify-center rounded-full bg-panel text-white shadow-lg shadow-panel/30 transition-transform hover:scale-105"
        aria-label={`Call ${siteConfig.phone}`}
      >
        <Phone size={20} />
        <span className="pointer-events-none absolute right-14 whitespace-nowrap rounded bg-panel px-2.5 py-1 text-xs font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100">
          Call {siteConfig.phone}
        </span>
      </a>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-brand text-black shadow-lg shadow-brand/40 transition-transform hover:scale-105"
        aria-label={`Request a quote, ${count} item${count === 1 ? "" : "s"} in list`}
      >
        <ClipboardList size={22} />
        {count > 0 && (
          <span className="absolute -top-1.5 -right-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-panel px-1 text-xs font-bold text-brand">
            {count}
          </span>
        )}
        <span className="pointer-events-none absolute right-16 whitespace-nowrap rounded bg-panel px-2.5 py-1 text-xs font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100">
          Request Quote
        </span>
      </button>
      {/* TODO confirm with client: add WhatsApp when a number is provided. */}
    </div>
  );
}
