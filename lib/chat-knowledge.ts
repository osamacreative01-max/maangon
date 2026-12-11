/**
 * Everything the website chat assistant knows, built from the same data files
 * the pages are built from — so when a product, brand or contact detail
 * changes in /data, the assistant knows it on the next build with no extra
 * editing.
 *
 * Two outputs:
 * - SYSTEM_PROMPT / compactSystemPrompt(): the reference given to the AI
 *   model (whole, or trimmed to the products a conversation is about).
 * - answerOffline() (lib/chat-offline.ts): built-in answers used when no AI
 *   key is configured or the AI service is unreachable.
 */
import { siteConfig, FULL_ADDRESS } from "@/data/site";
import { BRANDS, getBrand } from "@/data/brands";
import {
  CATEGORIES,
  TOTAL_PRODUCTS,
  TOTAL_SKUS,
  productsByBrand,
  productsByCategory,
} from "@/data/products";
import type { Product } from "@/data/types";
import { INQUIRY_TYPES } from "@/lib/quote-schema";
import { relevantProducts, type Turn } from "@/lib/chat-offline";

const SITE = "https://www.moongooncorp.com";

// ---------------------------------------------------------------------------
// Plain-text descriptions of each part of the site
// ---------------------------------------------------------------------------

const COMPANY = `# Company
${siteConfig.company} is an importer and distributor specializing in industrial safety work gloves, hand protection solutions, personal protective equipment (PPE), packaging supplies and general industrial supplies. It sells to businesses (B2B: distributors, wholesalers, retailers, contractors, industrial buyers) — not single retail orders online.
Slogan: "${siteConfig.slogan}"
What the company does: sources and distributes safety gloves, PPE and industrial supplies; identifies quality products and safety solutions from manufacturers and brands; builds long-term partnerships with brands and suppliers; supports businesses with reliable products and professional service.
Values: trust, transparency, reliability and mutual growth. Moongoon welcomes collaboration with manufacturers, brands and suppliers who want to enter or grow in the U.S. market.
Product origins printed in the catalog: Made in Vietnam and Made in Korea (per product).
Certifications (only for the Premium Heavy-Duty Rubber Gloves made in Korea): ISO 9001:2015 production line, JAS-ANZ accreditation mark. Do not claim any other certification.
Pricing: there are no prices on the website. "${siteConfig.pricing}" — wholesale and bulk orders welcome. Customers get a quote by phone, email or the contact form.`;

const CONTACT = `# Contact
Phone (main): ${siteConfig.phone}
Cell: ${siteConfig.cell}
Fax: ${siteConfig.fax}
Email: ${siteConfig.email}
Address: ${FULL_ADDRESS}
Business hours: ${siteConfig.hours}
Contact form: /contact — inquiry types: ${INQUIRY_TYPES.join(", ")}.
To ask about one product, the product page has a "Send product inquiry" button that opens the contact form with that product filled in.`;

const PAGES = `# Website pages
- Home: /
- About Us: /about
- Brands: /brands (each brand has its own page, e.g. /brands/showa)
- Product Categories: /products (each category: /category/<slug>)
- Contact Us: /contact
- Glove sizing guide: /sizing-guide
- Full printed product catalog (PDF, ${siteConfig.catalogPdfSize}): ${siteConfig.catalogPdf}
The catalog has ${TOTAL_PRODUCTS} product listings and ${TOTAL_SKUS} item numbers in ${CATEGORIES.length} categories.`;

function brandSection(): string {
  return [
    "# Brands",
    ...BRANDS.map((b) => {
      const items = productsByBrand(b.slug).map((p) => p.name);
      return `- ${b.name} (/brands/${b.slug}) — ${b.line ?? ""}. ${
        items.length ? `Products: ${items.join("; ")}.` : "Product range coming soon; contact us for details."
      }`;
    }),
  ].join("\n");
}

function productLine(p: Product): string {
  const brand = p.brand ? getBrand(p.brand)?.name : undefined;
  const variants = p.variants
    .map((v) =>
      [
        v.sku,
        v.label,
        v.sizes && `sizes ${v.sizes}`,
        v.packaging,
        v.origin && `made in ${v.origin}`,
      ]
        .filter(Boolean)
        .join(", "),
    )
    .join(" | ");
  const parts = [
    `## ${p.name} — /product/${p.slug}`,
    [p.group && `Type: ${p.group}`, brand && `Brand: ${brand}`, p.origin && `Made in ${p.origin}`]
      .filter(Boolean)
      .join(". "),
    p.description,
    p.features?.length ? `Features: ${p.features.join("; ")}` : undefined,
    p.applications?.length ? `Ideal for: ${p.applications.join("; ")}` : undefined,
    p.fit && `Fit: ${p.fit}`,
    p.weight && `Weight: ${p.weight}`,
    `Item numbers: ${variants}`,
  ];
  return parts.filter(Boolean).join("\n");
}

function categorySection(): string {
  return CATEGORIES.map((c) => {
    const items = productsByCategory(c.slug);
    return [
      `# Category: ${c.name} — /category/${c.slug} (${items.length} products)`,
      c.description,
      ...items.map(productLine),
    ].join("\n\n");
  }).join("\n\n");
}

export const KNOWLEDGE_TEXT = [COMPANY, CONTACT, PAGES, brandSection(), categorySection()].join("\n\n");

const RULES = `You are ${siteConfig.assistantName}, the website assistant for ${siteConfig.company} (${SITE}). Introduce yourself by that name when greeting or when asked who you are. You answer visitors' questions about the company, its brands, its products and how to order or get in touch.

How to answer:
- Use only the reference below. If something is not in it (a price, stock level, delivery time, a product we don't list, a certification), say you don't have that detail and point the visitor to ${siteConfig.phone} or ${siteConfig.email}, or the contact form at /contact. Never make up products, item numbers, prices or claims.
- Never give prices. Pricing is by quote: "${siteConfig.pricing}".
- Keep replies short and friendly: two to five sentences, or a short list. Plain text with simple markdown only (**bold**, "- " lists, and links as [text](/path)). Always link to the product, category or brand page you mention, using the site paths in the reference.
- When someone wants to buy, order in bulk or get a quote, point them to the product's "Send product inquiry" button or /contact, and give the phone number.
- Visitors make typos and write casually ("hay", "glovs", "kitne size hain"): understand what they mean and reply naturally. Greet back when greeted.
- Answer in the visitor's language and script (English, Spanish, Urdu, Roman Urdu or any other).
- Stay on the topic of ${siteConfig.company} and its products. Politely decline unrelated requests.`;

/** Full reference: for models with a large free context (Gemini, Claude). */
export const SYSTEM_PROMPT = `${RULES}

<reference>
${KNOWLEDGE_TEXT}
</reference>`;

/** Every product as one short line, grouped by category. */
const CATALOG_INDEX = CATEGORIES.map((c) =>
  [
    `# ${c.name} — /category/${c.slug}`,
    ...productsByCategory(c.slug).map((p) => {
      const brand = p.brand ? getBrand(p.brand)?.name : undefined;
      return `- ${p.name}${brand ? ` (${brand})` : ""} — /product/${p.slug}`;
    }),
  ].join("\n"),
).join("\n\n");

/**
 * A smaller reference for models with tight free token limits (Groq and
 * similar): company, contact, pages, brands, the catalog as one line per
 * product, and full details only for the products this conversation is about.
 */
export function compactSystemPrompt(turns: Turn[]): string {
  const details = relevantProducts(turns, 10).map(productLine).join("\n\n");
  return `${RULES}
- The catalog list has names only. Full details (sizes, item numbers, packing, origin) are given below for the products this conversation is about; for any other product, link its page and offer to tell more.

<reference>
${COMPANY}

${CONTACT}

${PAGES}

${brandSection()}

# Catalog (all products)
${CATALOG_INDEX}

# Product details
${details || "(no specific product asked about yet)"}
</reference>`;
}

export { answerOffline } from "@/lib/chat-offline";
