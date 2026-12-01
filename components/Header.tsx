"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, ChevronDown, Phone, Mail } from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import { siteConfig, CONTACT } from "@/data/site";

/** The five pages the brief asks for, in its order. */
const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/brands", label: "Brands" },
  { href: "/products", label: "Product Categories", mega: true },
  { href: "/contact", label: "Contact Us" },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  if (href === "/products")
    return pathname.startsWith("/products") || pathname.startsWith("/category") || pathname.startsWith("/product/");
  return pathname.startsWith(href);
}

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on navigation (state adjusted during render when the route
  // changes, as React recommends, instead of in an effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMobileOpen(false);
    setMegaOpen(false);
  }

  // Lock page scroll while the phone menu is open.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-40 h-[var(--header-h)] border-b bg-white transition-shadow duration-300 ${
          scrolled ? "border-zinc-200 shadow-[0_8px_24px_-18px_rgba(0,0,0,0.35)]" : "border-transparent"
        }`}
        onMouseLeave={() => setMegaOpen(false)}
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-6 px-4">
          <Link href="/" className="flex shrink-0 items-center" aria-label={`${siteConfig.company} home`}>
            <Image
              src="/logo.webp"
              alt={`${siteConfig.company} logo`}
              width={232}
              height={60}
              className="h-11 w-auto md:h-[52px]"
              priority
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            {NAV.map((link) => {
              const active = isActive(pathname, link.href);
              const cls = `relative inline-flex h-11 items-center gap-1 px-3.5 text-[13px] font-semibold uppercase tracking-[0.08em] transition-colors ${
                active ? "text-brand-dark" : "text-panel hover:text-brand-dark"
              }`;
              return link.mega ? (
                <div key={link.href} className="relative" onMouseEnter={() => setMegaOpen(true)}>
                  <Link
                    href={link.href}
                    className={cls}
                    aria-haspopup="true"
                    aria-expanded={megaOpen}
                    onFocus={() => setMegaOpen(true)}
                  >
                    {link.label}
                    <ChevronDown size={14} className={`transition-transform ${megaOpen ? "rotate-180" : ""}`} />
                  </Link>
                </div>
              ) : (
                <Link key={link.href} href={link.href} className={cls} aria-current={active ? "page" : undefined}>
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={CONTACT.tel}
              className="hidden items-center gap-2 whitespace-nowrap px-2 text-sm font-semibold text-panel transition-colors hover:text-brand-dark xl:inline-flex"
            >
              <Phone size={16} className="text-brand-dark" /> {siteConfig.phone}
            </a>
            <span className="hidden sm:block">
              <Link href="/contact" className="btn-primary !min-h-11">
                Contact Now
              </Link>
            </span>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-zinc-300 text-panel lg:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
            >
              <Menu size={20} />
            </button>
          </div>
        </div>

        {/* Product categories dropdown */}
        <div
          className={`absolute inset-x-0 top-full hidden transition-all duration-200 lg:block ${
            megaOpen ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none -translate-y-1 opacity-0"
          }`}
          onMouseEnter={() => setMegaOpen(true)}
        >
          <div className="mx-auto max-w-7xl px-4">
            <div className="ml-auto max-w-3xl rounded-b-xl border border-t-0 border-zinc-200 bg-white p-6 shadow-xl shadow-black/10">
              <p className="eyebrow mb-4 text-brand-dark">Product categories</p>
              <div className="grid grid-cols-2 gap-x-6 gap-y-1">
                {CATEGORIES.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/category/${c.slug}`}
                    className="flex min-h-11 items-center rounded-md px-3 text-[15px] font-medium text-panel transition-colors hover:bg-[#fff6e3] hover:text-brand-dark"
                  >
                    {c.name}
                  </Link>
                ))}
              </div>
              <Link
                href="/products"
                className="link-draw mt-4 inline-block text-sm font-semibold uppercase tracking-[0.08em] text-panel"
              >
                View all categories
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Phone menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex flex-col bg-white lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="flex h-[var(--header-h)] shrink-0 items-center justify-between border-b border-zinc-200 px-4">
            <Image src="/logo.webp" alt={`${siteConfig.company} logo`} width={232} height={60} className="h-11 w-auto" />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-zinc-300"
              aria-label="Close menu"
            >
              <X size={20} />
            </button>
          </div>
          <nav className="flex-1 overflow-y-auto px-4 py-4" aria-label="Phone">
            {NAV.map((link) => (
              <div key={link.href}>
                <Link
                  href={link.href}
                  className={`flex min-h-14 items-center border-b border-zinc-100 text-lg font-semibold uppercase tracking-[0.06em] ${
                    isActive(pathname, link.href) ? "text-brand-dark" : "text-panel"
                  }`}
                >
                  {link.label}
                </Link>
                {link.mega && (
                  <div className="grid grid-cols-1 border-b border-zinc-100 py-2 pl-3">
                    {CATEGORIES.map((c) => (
                      <Link key={c.slug} href={`/category/${c.slug}`} className="flex min-h-11 items-center text-[15px] text-zinc-600">
                        {c.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
          <div className="grid gap-3 border-t border-zinc-200 p-4">
            <a href={CONTACT.tel} className="btn-primary w-full">
              <Phone size={16} /> Call {siteConfig.phone}
            </a>
            <a href={CONTACT.mail} className="btn-ghost-dark w-full">
              <Mail size={16} /> {siteConfig.email}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
