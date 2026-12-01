import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, Clock, MapPin, Printer, Download } from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import { siteConfig, CONTACT, FULL_ADDRESS } from "@/data/site";

const YEAR = new Date().getFullYear();

const QUICK_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/brands", label: "Brands" },
  { href: "/products", label: "Product Categories" },
  { href: "/contact", label: "Contact Us" },
  { href: "/sizing-guide", label: "Glove Sizing Guide" },
];

export default function Footer() {
  return (
    <footer className="bg-[#141213] text-zinc-400">
      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-10 md:flex-row md:items-center">
          <p className="text-xl font-medium uppercase tracking-[0.1em] text-white md:text-2xl">
            {siteConfig.slogan}
          </p>
          <Link href="/contact" className="btn-primary">
            Contact Now
          </Link>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1fr_1.2fr]">
        <div>
          <Image
            src="/logo.webp"
            alt={`${siteConfig.company} logo`}
            width={232}
            height={60}
            className="h-12 w-auto"
          />
          <p className="mt-5 max-w-sm leading-relaxed">
            Importer and distributor of industrial safety work gloves, personal
            protective equipment, packaging supplies and general industrial
            supplies.
          </p>
          <a
            href={siteConfig.catalogPdf}
            download
            className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-md border border-brand/60 px-4 text-sm font-semibold uppercase tracking-[0.08em] text-brand transition-colors hover:bg-brand hover:text-panel"
          >
            <Download size={15} /> Product catalog (PDF)
          </a>
        </div>

        <div>
          <h3 className="mb-5 text-sm font-semibold uppercase tracking-[0.14em] text-white">Quick links</h3>
          <ul className="space-y-1">
            {QUICK_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-flex min-h-9 items-center transition-colors hover:text-brand">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-5 text-sm font-semibold uppercase tracking-[0.14em] text-white">Categories</h3>
          <ul className="space-y-1">
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link href={`/category/${c.slug}`} className="inline-flex min-h-9 items-center transition-colors hover:text-brand">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-5 text-sm font-semibold uppercase tracking-[0.14em] text-white">Contact info</h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <Phone size={16} className="mt-1 shrink-0 text-brand" />
              <span>
                <a href={CONTACT.tel} className="transition-colors hover:text-brand">{siteConfig.phone}</a>
                <span className="text-zinc-600"> (T) · </span>
                <a href={`tel:${siteConfig.cell.replace(/-/g, "")}`} className="transition-colors hover:text-brand">{siteConfig.cell}</a>
                <span className="text-zinc-600"> (C)</span>
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Printer size={16} className="mt-1 shrink-0 text-brand" />
              <span>{siteConfig.fax} <span className="text-zinc-600">(F)</span></span>
            </li>
            <li className="flex items-start gap-3">
              <Mail size={16} className="mt-1 shrink-0 text-brand" />
              <a href={CONTACT.mail} className="break-all transition-colors hover:text-brand">{siteConfig.email}</a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin size={16} className="mt-1 shrink-0 text-brand" />
              <a href={CONTACT.maps} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-brand">
                {FULL_ADDRESS}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Clock size={16} className="mt-1 shrink-0 text-brand" />
              <span>{siteConfig.hours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-2 px-4 py-5 text-xs text-zinc-500">
          <span>© {YEAR} {siteConfig.company} All rights reserved.</span>
          <span>
            Wholesale &amp; B2B only. Banner photographs via{" "}
            <a href="https://unsplash.com/license" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-brand">
              Unsplash
            </a>
            .
          </span>
        </div>
      </div>
    </footer>
  );
}
