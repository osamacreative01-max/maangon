import type { Metadata } from "next";
import { Phone, Mail, Clock, MapPin, Printer, Smartphone, Building2 } from "lucide-react";
import InquiryForm from "@/components/InquiryForm";
import PageBanner from "@/components/PageBanner";
import { ALL_PRODUCTS } from "@/data/products";
import { siteConfig, CONTACT, FULL_ADDRESS } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Moongoon Corp. about products, wholesale opportunities, supplier inquiries or brand partnerships. Monday–Friday, 8 AM–4 PM EST.",
};

export default function ContactPage() {
  // Lets a product page link prefill "I would like more information about …".
  const productName = Object.fromEntries(ALL_PRODUCTS.map((p) => [p.slug, p.name]));

  const rows = [
    { icon: Building2, label: "Company", value: siteConfig.company },
    { icon: MapPin, label: "Office", value: FULL_ADDRESS, href: CONTACT.maps, external: true },
    { icon: Phone, label: "Phone", value: siteConfig.phone, href: CONTACT.tel },
    { icon: Smartphone, label: "Cell", value: siteConfig.cell, href: `tel:${siteConfig.cell.replace(/-/g, "")}` },
    { icon: Printer, label: "Fax", value: siteConfig.fax },
    { icon: Mail, label: "Email", value: siteConfig.email, href: CONTACT.mail },
    { icon: Clock, label: "Business hours", value: siteConfig.hours },
  ];

  return (
    <>
      <PageBanner
        tag="Contact Us"
        title="Let's Connect"
        text="Whether you are interested in our products, wholesale opportunities, or becoming a business partner, we welcome the opportunity to connect with you."
        photo="forkliftLoading"
        crumbs={[{ href: "/", label: "Home" }, { label: "Contact Us" }]}
      />

      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 lg:grid-cols-12 lg:gap-16">
          {/* Company information */}
          <div className="lg:col-span-5">
            <span data-reveal="up" className="tag">Get in touch</span>
            <h2 data-reveal="up-2" className="mt-5 text-3xl leading-tight text-panel md:text-4xl">
              Explore how we can work together
            </h2>
            <p data-reveal="up-3" className="mt-4 leading-relaxed text-zinc-600">
              Please contact us to learn more about Moongoon and explore how we
              can work together.
            </p>
            <ul className="mt-8 divide-y divide-zinc-200 border-y border-zinc-200">
              {rows.map((r) => {
                const body = (
                  <>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#fff6e3] text-brand-dark">
                      <r.icon size={20} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-semibold uppercase tracking-[0.12em] text-zinc-500">{r.label}</span>
                      <span className="mt-0.5 block break-words font-medium text-panel">{r.value}</span>
                    </span>
                  </>
                );
                return (
                  <li key={r.label}>
                    {r.href ? (
                      <a
                        href={r.href}
                        {...(r.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="flex items-center gap-4 py-4 transition-colors hover:text-brand-dark [&:hover_span]:text-brand-dark"
                      >
                        {body}
                      </a>
                    ) : (
                      <div className="flex items-center gap-4 py-4">{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Inquiry form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-zinc-200 bg-[#f6f4ef] p-6 md:p-10">
              <h2 data-reveal="up-2" className="text-2xl text-panel md:text-3xl">Business inquiry form</h2>
              <p className="mb-8 mt-2 text-zinc-600">
                Fields marked * are required. We usually reply within one business day.
              </p>
              <InquiryForm productName={productName} />
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="bg-white pb-20 md:pb-24">
        <div className="mx-auto max-w-7xl px-4">
          <div className="overflow-hidden rounded-xl border border-zinc-200">
            <iframe
              title={`Map showing ${siteConfig.company}, ${FULL_ADDRESS}`}
              src={`https://maps.google.com/maps?q=${encodeURIComponent(FULL_ADDRESS)}&z=15&output=embed`}
              className="block h-[360px] w-full md:h-[440px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
