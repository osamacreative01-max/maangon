/**
 * Central site configuration — single source of truth for company data,
 * contact details and computed stats.
 *
 * NOTE: Every value here is transcribed from the client catalog/appendix.
 * Never invent stats, certifications, client counts or years in business.
 * Optional stats (years / clients / countries) are intentionally left empty
 * until the client confirms them — they are hidden in the UI when unset.
 */

export const siteConfig = {
  company: "Moongoon Corp.",
  shortName: "Moongoon",
  tagline: "Industrial Hand Protection, PPE & Industrial Supplies",
  // The website chat assistant's name (components/ChatWidget, lib/chat-knowledge).
  assistantName: "Max",
  description:
    "Moongoon Corp. imports and distributes industrial safety work gloves, personal protective equipment, packaging supplies and general industrial supplies for business customers.",

  // Contact — T/C/F/E per catalog back cover.
  phone: "201-814-0813", // Main (tel)
  cell: "201-240-1838", // Cell / mobile
  fax: "201-814-0814",
  email: "sales@moongooncorp.com",
  website: "www.moongooncorp.com",

  hours: "Monday – Friday, 8:00 AM – 4:00 PM EST",
  address: {
    line1: "100 Industrial Ave",
    line2: "Unit B",
    city: "Little Ferry",
    state: "NJ",
    zip: "07643",
    country: "USA",
  },

  // Quote model: the catalog says "Call for pricing" — no prices anywhere.
  pricing: "Call for pricing",

  // Full printed catalog, served from /public for download (16 pages).
  catalogPdf: "/moongoon-product-catalog.pdf",
  catalogPdfSize: "16.8 MB",

  // Stats — computed where possible; optional ones stay hidden until confirmed.
  // TODO confirm with client: years in business, client count, countries served.
  /** Corporate tagline from the brief. */
  slogan: "Quality Products. Reliable Distribution. Strong Partnerships.",

  stats: {
    totalProducts: 0, // computed at build from PRODUCTS
    totalCategories: 0, // computed at build from CATEGORIES
    years: null as number | null, // hidden until confirmed
    clients: null as number | null, // hidden until confirmed
    countries: null as number | null, // hidden until confirmed
  },

  // Certification claims — ONLY what the catalog states (Heavy-Duty Rubber
  // Gloves line, Korea). Kept narrow on purpose. TODO confirm with client
  // before adding more.
  certifications: [
    {
      name: "ISO 9001:2015",
      appliesTo: "Premium Heavy-Duty Rubber Gloves (Korea)",
      note: "Quality management system certification for the production of this glove line.",
      internalNote: "TODO confirm with client — certificate copy and expiry date.",
      badge: "/images/badge-iso.png",
    },
    {
      name: "JAS-ANZ",
      appliesTo: "Premium Heavy-Duty Rubber Gloves (Korea)",
      note: "Accreditation mark shown on this product line's documentation.",
      // TODO confirm with client — catalog body text reads "IAS-ANZ" while
      // the logo reads "JAS-ANZ".
      internalNote: "TODO confirm with client — catalog body reads IAS-ANZ, logo reads JAS-ANZ.",
      badge: "/images/badge-jasanz.png",
    },
  ],

  origin: {
    // Catalog origin tags — slanted "MADE IN VIETNAM / KOREA".
    tags: ["Made in Vietnam", "Made in Korea"],
  },

  // Feature flags — flip to true only once the client confirms.
  features: {
    whatsapp: false, // TODO confirm WhatsApp number with client
    chatWidget: true, // website assistant (components/ChatWidget, /api/chat)
  },

  social: {
    // No social links in the catalog — left empty on purpose.
  } as Record<string, string>,
} as const;

export const CONTACT = {
  tel: `tel:${siteConfig.phone.replace(/-/g, "")}`,
  mail: `mailto:${siteConfig.email}`,
  maps: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${siteConfig.address.line1} ${siteConfig.address.line2}, ${siteConfig.address.city}, ${siteConfig.address.state} ${siteConfig.address.zip}`
  )}`,
};

export const FULL_ADDRESS = [
  siteConfig.address.line1,
  siteConfig.address.line2,
  `${siteConfig.address.city}, ${siteConfig.address.state} ${siteConfig.address.zip}`,
  siteConfig.address.country,
]
  .filter(Boolean)
  .join(", ");
