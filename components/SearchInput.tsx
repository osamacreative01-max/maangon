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
      className={`relative flex h-12 items-center rounded-full border bg-white transition-colors ${
        focused ? "border-panel ring-4 ring-brand/20" : "border-zinc-300 hover:border-zinc-400"
      }`}
    >
      <Search size={18} className="ml-4 shrink-0 text-zinc-400" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder={placeholder}
        className="h-full w-full bg-transparent px-3 text-base outline-none placeholder:text-zinc-400 [&::-webkit-search-cancel-button]:hidden"
        aria-label="Search products"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          className="mr-2 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-zinc-500 hover:bg-zinc-100 hover:text-panel"
          aria-label="Clear search"
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
}
