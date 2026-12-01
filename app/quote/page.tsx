import type { Metadata } from "next";
import QuoteList from "@/components/QuoteList";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Request a Quote",
  description:
    "Review your quote list and send one request — we reply with wholesale pricing, availability and packaging. Bulk and B2B orders welcome.",
};

export default function QuotePage() {
  return (
    <>
      <PageHero
        photo="dockDoors"
        eyebrow="Wholesale quote"
        title="Request a quote."
        crumbs={[{ href: "/", label: "Home" }, { label: "Quote list" }]}
        description={
          <p>
            No prices online and no obligation. Add the SKUs you need, tell us
            your volumes, and we&apos;ll come back with pricing.
          </p>
        }
      />

      <section className="bg-[#f4f3f0] py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4">
          <QuoteList />
        </div>
      </section>
    </>
  );
}
