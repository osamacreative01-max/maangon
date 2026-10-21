import type { Metadata } from "next";
import QuoteList from "@/components/QuoteList";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Request a Quote",
  description:
    "Review your quote list and send one request — we reply with wholesale pricing, availability and packaging. Bulk and B2B orders welcome.",
};

export default function QuotePage() {
  return (
    <>
      <section className="panel-bg py-14 text-white">
        <div className="mx-auto max-w-7xl px-4">
          <span className="text-sm font-bold uppercase tracking-widest text-brand">
            Wholesale
          </span>
          <h1 className="mt-2 text-3xl font-black md:text-4xl">
            Request <span className="text-accent">a Quote</span>
          </h1>
          <p className="mt-3 max-w-2xl text-zinc-300">
            No prices online, no obligation — add the SKUs you need, tell us
            your volumes, and we&apos;ll come back with pricing.
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto max-w-7xl px-4">
          <Reveal>
            <QuoteList />
          </Reveal>
        </div>
      </section>
    </>
  );
}
