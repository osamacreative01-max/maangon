import type { Metadata } from "next";
import { Saira } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";
import { siteConfig } from "@/data/site";

// Saira — the same open-licence (SIL OFL) family the client's reference site
// uses, served by next/font so it is self-hosted at build time (no runtime
// request to Google). One variable file covers every weight we use.
const saira = Saira({
  subsets: ["latin"],
  variable: "--font-saira",
  display: "swap",
});

// Organization structured data (single instance, injected in the layout).
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.company,
  url: "https://www.moongooncorp.com",
  email: siteConfig.email,
  telephone: siteConfig.phone,
  faxNumber: siteConfig.fax,
  description: siteConfig.description,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${siteConfig.address.line1}, ${siteConfig.address.line2}`,
    addressLocality: siteConfig.address.city,
    addressRegion: siteConfig.address.state,
    postalCode: siteConfig.address.zip,
    addressCountry: "US",
  },
  openingHours: "Mo-Fr 08:00-16:00",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.moongooncorp.com"),
  title: {
    default: `${siteConfig.company} — ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.company}`,
  },
  description: siteConfig.description,
  openGraph: {
    type: "website",
    siteName: siteConfig.company,
    title: `${siteConfig.company} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    url: "https://www.moongooncorp.com",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${saira.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-brand focus:text-black focus:px-4 focus:py-2"
        >
          Skip to content
        </a>

        <Header />

        <main id="main" className="flex-1">
          {children}
        </main>

        <Footer />
        <ChatWidget />
      </body>
    </html>
  );
}
