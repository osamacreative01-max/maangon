"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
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
  const pathname = usePathname();
  // Every page opens on a dark photo hero except product detail pages.
  const overHero = !pathname.startsWith("/product/") && !scrolled && !megaOpen;
  const items = useQuoteStore((s) => s.items);
  const setDrawerOpen = useQuoteStore((s) => s.setOpen);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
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
      {/* Masthead: transparent over the home hero, dark glass everywhere else */}
      <header
        className={`sticky top-0 z-40 h-[var(--header-h)] transition-[background-color,border-color,backdrop-filter] duration-500 ${
          overHero
            ? "border-b border-transparent bg-transparent"
            : "border-b border-white/10 bg-[#141213]/90 backdrop-blur-md"
        } text-white`}
        onMouseLeave={() => setMegaOpen(false)}
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-4">
          <Link href="/" className="flex shrink-0 items-center" aria-label={`${siteConfig.company} home`}>
            <Image
              src="/logo.webp"
              alt={`${siteConfig.company} logo`}
              width={194}
              height={50}
              className="h-10 w-auto md:h-12"
              priority
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 text-[15px] font-medium lg:flex" aria-label="Main">
            {NAV.map((link) =>
              link.download ? (
                <a
                  key={link.href}
                  href={link.href}
                  download
                  className="hidden items-center gap-1.5 rounded-full px-3 py-2 text-white/85 transition-colors hover:bg-white/10 hover:text-white xl:inline-flex"
                >
                  <Download size={15} />
                  {link.label}
                </a>
              ) : link.mega ? (
                <div key={link.href} className="relative" onMouseEnter={() => setMegaOpen(true)}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-1 rounded-full px-3 py-2 text-white/85 transition-colors hover:bg-white/10 hover:text-white"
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
                  className={`rounded-full px-3 py-2 transition-colors hover:bg-white/10 hover:text-white ${
                    pathname === link.href ? "text-brand" : "text-white/85"
                  }`}
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={CONTACT.tel}
              className="hidden items-center gap-2 whitespace-nowrap rounded-full px-3 py-2 text-sm text-white/85 transition-colors hover:text-brand 2xl:inline-flex"
            >
              <Phone size={15} /> {siteConfig.phone}
            </a>
            {/* Quote list button */}
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="relative inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-full border border-white/25 px-4 text-sm font-semibold transition-colors hover:border-brand hover:text-brand"
              aria-label={`Quote list, ${count} item${count === 1 ? "" : "s"}`}
            >
              <ClipboardList size={17} />
              <span className="hidden sm:inline">Quote list</span>
              {count > 0 && (
                <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1 text-xs font-bold text-black">
                  {count}
                </span>
              )}
            </button>

            {/* CTA */}
            <Link
              href="/contact"
              className="hidden h-11 items-center gap-2 whitespace-nowrap rounded-full bg-brand px-5 text-sm font-semibold text-black transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ffb73d] sm:inline-flex"
            >
              Request a quote
            </Link>

            {/* Mobile hamburger */}
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 lg:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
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
            <div className="rounded-b-2xl border border-t-0 border-white/10 bg-[#141213] p-6 shadow-2xl shadow-black/40">
              <p className="eyebrow mb-4 text-brand">
                Product Categories
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-6 gap-x-6 gap-y-1">
                {CATEGORIES.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/category/${c.slug}`}
                    className="rounded px-2 py-1.5 text-base text-zinc-300 transition-colors hover:bg-white/5 hover:text-brand"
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
