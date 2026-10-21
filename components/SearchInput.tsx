"use client";

import { useState } from "react";
import { Search, X } from "lucide-react";

/**
 * Client-side search box (name / SKU / description).
 * Controlled by the parent so it can combine with filters.
 */
export default function SearchInput({
  value,
  onChange,
  placeholder = "Search by name or item no…",
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  const [focused, setFocused] = useState(false);
  return (
    <div
      className={`relative flex items-center rounded-lg border bg-white transition-colors ${
        focused ? "border-brand ring-2 ring-brand/20" : "border-zinc-300"
      }`}
    >
      <Search size={16} className="ml-3 shrink-0 text-zinc-400" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder={placeholder}
        className="w-full bg-transparent px-2 py-2.5 text-sm outline-none placeholder:text-zinc-400"
        aria-label="Search products"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          className="mr-2 rounded p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-600"
          aria-label="Clear search"
        >
          <X size={14} />
        </button>
      )}
    </div>
  );
}
