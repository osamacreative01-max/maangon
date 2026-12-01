import type { Metadata } from "next";
import { Phone, Mail, Clock, MapPin, Printer, Smartphone, ArrowUpRight } from "lucide-react";
import InquiryForm from "@/components/InquiryForm";
import PageHero from "@/components/PageHero";
import StockImage from "@/components/StockImage";
import { siteConfig, CONTACT, FULL_ADDRESS } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Call, email or send an online inquiry — Moongoon Corporation supplies industrial work gloves and safety supplies wholesale. Monday–Friday, 8 AM–4 PM EST.",
};

const DETAILS = [
  {
    icon: Phone,
    label: `Office ${siteConfig.phone}`,
    href: CONTACT.tel,
    note: "T",
  },
  {
    icon: Smartphone,
    label: `Cell ${siteConfig.cell}`,
    href: `tel:${siteConfig.cell.replace(/-/g, "")}`,
    note: "C",
  },
  {
    icon: Printer,
    label: `Fax ${siteConfig.fax}`,
    note: "F",
  },
  {
    icon: Mail,
    label: siteConfig.email,
    href: CONTACT.mail,
    note: "E",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        photo="forkliftLoading"
        eyebrow="Contact sales"
        title="Talk to our wholesale team."
        crumbs={[{ href: "/", label: "Home" }, { label: "Contact" }]}
        description={
          <p>
            Questions about products, packaging or pricing? Call during
            business hours or send an inquiry. We reply within one business
            day.
          </p>
        }
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <a href={CONTACT.tel} className="btn-primary">
            <Phone size={17} /> Call {siteConfig.phone}
          </a>
          <a href={CONTACT.mail} className="btn-ghost-light">
            <Mail size={17} /> {siteConfig.email}
          </a>
        </div>
      </PageHero>

      <section className="bg-[#f4f3f0] py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 lg:grid-cols-12">
          {/* Details */}
          <div className="lg:col-span-5">
            <p className="eyebrow text-brand-dark">Reach us</p>
            <h2 className="mt-4 text-4xl leading-[1.05] md:text-5xl">
              Office and warehouse in Little Ferry, NJ.
            </h2>

            <ul className="mt-10 border-t border-zinc-300">
              {DETAILS.map((d) => {
                const inner = (
                  <>
                    <d.icon size={20} className="shrink-0 text-brand-dark" />
                    <span className="font-semibold text-panel">{d.label}</span>
                  </>
                );
                return (
                  <li key={d.label} className="border-b border-zinc-300">
                    {d.href ? (
                      <a href={d.href} className="group flex min-h-[60px] items-center gap-4 py-4 transition-colors hover:text-brand-dark">
                        {inner}
                        <ArrowUpRight size={17} className="ml-auto text-zinc-400 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-dark" />
                      </a>
                    ) : (
                      <div className="flex min-h-[60px] items-center gap-4 py-4">{inner}</div>
                    )}
                  </li>
                );
              })}
              <li className="border-b border-zinc-300">
                <a
                  href={CONTACT.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4 py-4"
                >
                  <MapPin size={20} className="mt-0.5 shrink-0 text-brand-dark" />
                  <span>
                    <span className="font-semibold text-panel group-hover:text-brand-dark">{FULL_ADDRESS}</span>
                    <span className="mt-1 block text-sm text-zinc-500">Get directions</span>
                  </span>
                  <ArrowUpRight size={17} className="ml-auto mt-1 text-zinc-400 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-dark" />
                </a>
              </li>
              <li className="flex items-start gap-4 border-b border-zinc-300 py-4">
                <Clock size={20} className="mt-0.5 shrink-0 text-brand-dark" />
                <span>
                  <span className="font-semibold text-panel">Business hours</span>
                  <span className="mt-1 block text-sm text-zinc-500">{siteConfig.hours}</span>
                </span>
              </li>
            </ul>

            <div className="photo-frame relative mt-10 hidden aspect-[16/10] lg:block">
              <StockImage photo="warehouseWarm" sizes="40vw" className="photo-zoom" />
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-white p-6 shadow-[0_30px_60px_-30px_rgba(20,18,19,0.25)] md:p-10">
              <h2 className="text-3xl text-panel md:text-4xl">Send an inquiry</h2>
              <p className="mb-8 mt-2 text-zinc-500">
                Distributors, retailers, contractors and industrial buyers:
                wholesale and bulk orders are our core business.
              </p>
              <InquiryForm
                submitLabel="Send inquiry"
                defaultMessage="Hi, I'm interested in wholesale pricing for…"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
