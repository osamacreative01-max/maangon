import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, Clock, MapPin, Printer, Download } from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import { siteConfig, CONTACT, FULL_ADDRESS } from "@/data/site";

const YEAR = new Date().getFullYear();

export default function Footer() {
  const topCategories = CATEGORIES.slice(0, 6);

  return (
    <footer className="panel-bg text-zinc-300">
      <div className="mx-auto max-w-7xl px-4 py-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:pr-28">
        {/* Brand */}
        <div className="lg:col-span-1">
          <Image
            src="/logo.webp"
            alt={`${siteConfig.company} logo`}
            width={194}
            height={50}
            className="h-11 w-auto mb-4"
          />
          <p className="text-sm leading-6 text-zinc-400">
            Importer and wholesale distributor of work gloves, safety apparel
            and jobsite supplies, shipping from Little Ferry, New Jersey to
            distributors, retailers and contractors.
          </p>
          <a
            href={siteConfig.catalogPdf}
            download
            className="mt-4 inline-flex items-center gap-2 rounded border border-brand/60 px-3.5 py-2 text-sm font-semibold text-brand hover:bg-brand hover:text-black transition-colors"
          >
            <Download size={15} />
            Download Catalog (PDF)
          </a>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">Navigation</h3>
          <ul className="space-y-2 text-sm">
            {[
              { href: "/", label: "Home" },
              { href: "/products", label: "Products" },
              { href: "/about", label: "About" },
              { href: "/certifications", label: "Certifications" },
              { href: "/contact", label: "Contact" },
              { href: "/quote", label: "Quote List" },
            ].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-brand transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Top categories */}
        <div>
          <h3 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">Top Categories</h3>
          <ul className="space-y-2 text-sm">
            {topCategories.map((c) => (
              <li key={c.slug}>
                <Link href={`/category/${c.slug}`} className="hover:text-brand transition-colors">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">Reach Out</h3>
          <ul className="space-y-2.5 text-sm text-zinc-400">
            <li className="flex items-start gap-2">
              <Phone size={15} className="mt-0.5 shrink-0 text-brand" />
              <span>
                <a href={CONTACT.tel} className="hover:text-brand transition-colors">{siteConfig.phone}</a>
                <span className="text-zinc-500"> (T)</span>
              </span>
            </li>
            <li className="flex items-start gap-2">
              <Phone size={15} className="mt-0.5 shrink-0 text-brand" />
              <span>
                <a href={`tel:${siteConfig.cell.replace(/-/g, "")}`} className="hover:text-brand transition-colors">
                  {siteConfig.cell}
                </a>
                <span className="text-zinc-500"> (C)</span>
              </span>
            </li>
            <li className="flex items-start gap-2">
              <Printer size={15} className="mt-0.5 shrink-0 text-brand" />
              <span>
                {siteConfig.fax}
                <span className="text-zinc-500"> (F)</span>
              </span>
            </li>
            <li className="flex items-start gap-2">
              <Mail size={15} className="mt-0.5 shrink-0 text-brand" />
              <a href={CONTACT.mail} className="hover:text-brand transition-colors break-all">
                {siteConfig.email}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin size={15} className="mt-0.5 shrink-0 text-brand" />
              <a href={CONTACT.maps} target="_blank" rel="noopener noreferrer" className="hover:text-brand transition-colors">
                {FULL_ADDRESS}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Clock size={15} className="mt-0.5 shrink-0 text-brand" />
              <span>{siteConfig.hours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 pb-28 pt-5 text-xs text-zinc-500 flex flex-wrap justify-between gap-2 md:pb-6 md:pr-28">
          <span>© {YEAR} {siteConfig.company}. All rights reserved.</span>
          <span>
            Wholesale &amp; bulk orders welcome. Call for pricing. Logistics
            photographs via{" "}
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
