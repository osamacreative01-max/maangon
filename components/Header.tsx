"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Menu, X, Phone, ChevronDown, ClipboardList, Download } from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import { siteConfig, CONTACT } from "@/data/site";
import { useQuoteStore } from "@/lib/quote-store";
import { useMounted } from "@/lib/use-mounted";
import QuoteDrawer from "./QuoteDrawer";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products", mega: true },
  { href: "/about", label: "About" },
  { href: "/certifications", label: "Certifications" },
  { href: "/contact", label: "Contact" },
  { href: siteConfig.catalogPdf, label: "Catalog", download: true },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const mounted = useMounted();
  const items = useQuoteStore((s) => s.items);
  const setDrawerOpen = useQuoteStore((s) => s.setOpen);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile drawer is open.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Count is hydration-safe: only shown after mount.
  const count = mounted ? items.reduce((n, i) => n + i.qty, 0) : 0;

  return (
    <>
      {/* Top utility bar */}
      <div className="bg-panel text-zinc-300 text-xs sm:text-sm">
        <div className="mx-auto max-w-7xl px-4 py-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
          <span className="tracking-wide">{siteConfig.tagline}</span>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a href={CONTACT.tel} className="hover:text-brand transition-colors">
              T: {siteConfig.phone}
            </a>
            <a href={CONTACT.mail} className="hover:text-brand transition-colors hidden sm:inline">
              {siteConfig.email}
            </a>
          </div>
        </div>
      </div>

      {/* Masthead */}
      <header
        className={`sticky top-0 z-40 border-b transition-all duration-300 ${
          scrolled
            ? "bg-white/85 backdrop-blur-md border-zinc-200 shadow-sm py-2"
            : "bg-white border-zinc-200 py-3"
        }`}
        onMouseLeave={() => setMegaOpen(false)}
      >
        <div className="mx-auto max-w-7xl px-4 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <Image
              src="/logo.webp"
              alt={`${siteConfig.company} logo`}
              width={194}
              height={50}
              className={`w-auto transition-all duration-300 ${scrolled ? "h-11" : "h-14"}`}
              priority
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1 text-base font-semibold" aria-label="Main">
            {NAV.map((link) =>
              link.download ? (
                <a
                  key={link.href}
                  href={link.href}
                  download
                  className="px-3 py-2 rounded inline-flex items-center gap-1 font-semibold text-brand-dark hover:bg-zinc-100 transition-colors"
                >
                  <Download size={15} />
                  {link.label}
                </a>
              ) : link.mega ? (
                <div key={link.href} className="relative" onMouseEnter={() => setMegaOpen(true)}>
                  <Link
                    href={link.href}
                    className="px-3 py-2 rounded inline-flex items-center gap-1 hover:bg-zinc-100 transition-colors"
                    aria-haspopup="true"
                    aria-expanded={megaOpen}
                    onFocus={() => setMegaOpen(true)}
                  >
                    {link.label}
                    <ChevronDown size={14} className={`transition-transform ${megaOpen ? "rotate-180" : ""}`} />
                  </Link>
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-3 py-2 rounded hover:bg-zinc-100 transition-colors"
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>

          <div className="flex items-center gap-2">
            {/* Quote list button */}
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="relative inline-flex items-center gap-2 rounded border border-zinc-300 px-3.5 py-2 text-base font-semibold hover:border-brand transition-colors"
              aria-label={`Quote list, ${count} item${count === 1 ? "" : "s"}`}
            >
              <ClipboardList size={18} />
              <span className="hidden sm:inline">Quote List</span>
              {count > 0 && (
                <span className="absolute -top-2 -right-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-dark px-1 text-xs font-bold text-black">
                  {count}
                </span>
              )}
            </button>

            {/* CTA */}
            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center gap-2 bg-brand hover:bg-brand-dark text-black font-semibold px-4 py-2 rounded transition-colors text-base"
            >
              Request a Quote
            </Link>

            {/* Mobile hamburger */}
            <button
              type="button"
              className="lg:hidden inline-flex items-center justify-center rounded border border-zinc-300 p-2"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>

        {/* Mega menu */}
        <div
          className={`absolute inset-x-0 top-full hidden lg:block transition-all duration-300 ${
            megaOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-2 pointer-events-none"
          }`}
          onMouseEnter={() => setMegaOpen(true)}
        >
          <div className="mx-auto max-w-7xl px-4">
            <div className="rounded-b-2xl border border-t-0 border-zinc-200 bg-white shadow-xl shadow-zinc-900/10 p-6">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-dark mb-4">
                Product Categories
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-6 gap-x-6 gap-y-1">
                {CATEGORIES.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/category/${c.slug}`}
                    className="rounded px-2 py-1.5 text-base text-zinc-700 hover:bg-zinc-100 hover:text-brand-dark transition-colors"
                    onClick={() => setMegaOpen(false)}
                  >
                    {c.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-panel/60 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
            aria-hidden
          />
          <div className="absolute inset-y-0 right-0 flex w-[86%] max-w-sm flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-3">
              <Image src="/logo.webp" alt={`${siteConfig.company} logo`} width={160} height={42} className="h-10 w-auto" />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="rounded border border-zinc-300 p-2"
                aria-label="Close menu"
              >
                <X size={18} />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto px-4 py-4 text-base font-semibold" aria-label="Mobile">
              {NAV.filter((l) => !l.mega && !l.download).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block rounded px-2 py-3 hover:bg-zinc-100"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              ))}

              {/* Products accordion */}
              <button
                type="button"
                className="flex w-full items-center justify-between rounded px-2 py-3 hover:bg-zinc-100"
                onClick={() => setMobileProductsOpen((v) => !v)}
                aria-expanded={mobileProductsOpen}
              >
                Products
                <ChevronDown size={16} className={`transition-transform ${mobileProductsOpen ? "rotate-180" : ""}`} />
              </button>
              {mobileProductsOpen && (
                <div className="mb-2 pl-3 border-l-2 border-brand ml-2">
                  <Link
                    href="/products"
                    className="block rounded px-2 py-2 text-zinc-700 hover:bg-zinc-100"
                    onClick={() => setMobileOpen(false)}
                  >
                    All Products
                  </Link>
                  {CATEGORIES.map((c) => (
                    <Link
                      key={c.slug}
                      href={`/category/${c.slug}`}
                      className="block rounded px-2 py-2 font-normal text-zinc-700 hover:bg-zinc-100"
                      onClick={() => setMobileOpen(false)}
                    >
                      {c.name}
                    </Link>
                  ))}
                </div>
              )}

              <a
                href={siteConfig.catalogPdf}
                download
                className="mt-2 flex items-center gap-2 rounded border border-zinc-300 px-2 py-3 text-brand-dark"
                onClick={() => setMobileOpen(false)}
              >
                <Download size={16} /> Download Catalog (PDF)
              </a>

              <a href={CONTACT.tel} className="mt-4 flex items-center gap-2 rounded bg-brand px-3 py-3 text-black">
                <Phone size={16} /> Call {siteConfig.phone}
              </a>
            </nav>
          </div>
        </div>
      )}

      <QuoteDrawer />
    </>
  );
}
