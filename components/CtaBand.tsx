import Link from "next/link";
import { Mail, Phone, Download } from "lucide-react";
import StockImage from "@/components/StockImage";
import type { PhotoKey } from "@/data/photos";
import { siteConfig, CONTACT } from "@/data/site";

/** Closing call-to-action band over a full-bleed logistics photograph. */
export default function CtaBand({
  eyebrow = "Open an account",
  title = "Stock your shelves from New Jersey.",
  text = "Tell us what you move each month. We'll come back with pricing, stock and a delivery plan.",
  photo = "truckDusk",
  tall = false,
}: {
  eyebrow?: string;
  title?: string;
  text?: string;
  photo?: PhotoKey;
  tall?: boolean;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-panel text-white">
      <div className="absolute inset-0 -z-10">
        <StockImage photo={photo} sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d0c0c]/92 via-[#0d0c0c]/65 to-[#0d0c0c]/20" />
      </div>
      <div
        className={`mx-auto flex max-w-7xl flex-col justify-center px-4 py-24 ${
          tall ? "min-h-[80svh]" : "min-h-[60svh]"
        }`}
      >
        <p className="eyebrow text-brand">{eyebrow}</p>
        <h2 className="mt-4 max-w-[16ch] text-[clamp(2.4rem,5.4vw,5.4rem)] leading-[0.98]">
          {title}
        </h2>
        <p className="mt-6 max-w-lg text-lg text-zinc-300">{text}</p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link href="/contact" className="btn-primary">
            <Mail size={17} /> Request a quote
          </Link>
          <a href={CONTACT.tel} className="btn-ghost-light">
            <Phone size={17} /> Call {siteConfig.phone}
          </a>
          <a href={siteConfig.catalogPdf} download className="btn-ghost-light">
            <Download size={17} /> Catalog PDF
          </a>
        </div>
      </div>
    </section>
  );
}
