import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import { siteConfig } from "@/data/site";

// Self-hosted brand fonts supplied by the client (no external font requests).
// Montserrat carries the UI/body text; Diagramm is the catalog display face
// used for headings (see `--font-display` in globals.css).
const montserrat = localFont({
  variable: "--font-montserrat",
  display: "swap",
  src: [
    { path: "../public/fonts/Montserrat-Regular.ttf", weight: "400", style: "normal" },
    { path: "../public/fonts/Montserrat-Medium.otf", weight: "500", style: "normal" },
    { path: "../public/fonts/Montserrat-SemiBold.ttf", weight: "600", style: "normal" },
    { path: "../public/fonts/Montserrat-Bold.ttf", weight: "700", style: "normal" },
  ],
});

const diagramm = localFont({
  variable: "--font-diagramm",
  display: "swap",
  src: [
    { path: "../public/fonts/Diagramm-Regular.ttf", weight: "400", style: "normal" },
    { path: "../public/fonts/Diagramm-Medium.ttf", weight: "500", style: "normal" },
    { path: "../public/fonts/Diagramm-SemiBold.ttf", weight: "600", style: "normal" },
    { path: "../public/fonts/Diagramm-Bold.ttf", weight: "700", style: "normal" },
  ],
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
      className={`${montserrat.variable} ${diagramm.variable} h-full antialiased`}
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
        <FloatingActions />
      </body>
    </html>
  );
}
