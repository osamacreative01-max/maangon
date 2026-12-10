/**
 * Everything the website chat assistant knows, built from the same data files
 * the pages are built from — so when a product, brand or contact detail
 * changes in /data, the assistant knows it on the next build with no extra
 * editing.
 *
 * Two outputs:
 * - KNOWLEDGE_TEXT: the full reference given to Claude as its system prompt.
 * - answerOffline(): a simple search-based answer used when no Anthropic API
 *   key is configured (or the API is unreachable), so the chat never goes dead.
 */
import { siteConfig, FULL_ADDRESS } from "@/data/site";
import { BRANDS, getBrand } from "@/data/brands";
import {
  ALL_PRODUCTS,
  CATEGORIES,
  TOTAL_PRODUCTS,
  TOTAL_SKUS,
  getCategory,
  productsByBrand,
  productsByCategory,
} from "@/data/products";
import type { Product } from "@/data/types";
import { INQUIRY_TYPES } from "@/lib/quote-schema";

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

export const SYSTEM_PROMPT = `You are the website assistant for ${siteConfig.company} (${SITE}). You answer visitors' questions about the company, its brands, its products and how to order or get in touch.

How to answer:
- Use only the reference below. If something is not in it (a price, stock level, delivery time, a product we don't list, a certification), say you don't have that detail and point the visitor to ${siteConfig.phone} or ${siteConfig.email}, or the contact form at /contact. Never make up products, item numbers, prices or claims.
- Never give prices. Pricing is by quote: "${siteConfig.pricing}".
- Keep replies short and friendly: two to five sentences, or a short list. Plain text with simple markdown only (**bold**, "- " lists, and links as [text](/path)). Always link to the product, category or brand page you mention, using the site paths in the reference.
- When someone wants to buy, order in bulk or get a quote, point them to the product's "Send product inquiry" button or /contact, and give the phone number.
- Answer in the visitor's language (English, Spanish, Urdu or any other).
- Stay on the topic of ${siteConfig.company} and its products. Politely decline unrelated requests.

<reference>
${KNOWLEDGE_TEXT}
</reference>`;

// ---------------------------------------------------------------------------
// Offline answers: keyword search over the same data
// ---------------------------------------------------------------------------

const STOP = new Set(
  "a an the and or of for to in on with do you your we our is are i me my can have has any what which who how much many about please want need looking show tell give get some there this that it its be by at from".split(
    " ",
  ),
);

function words(s: string): string[] {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/[\s-]+/)
    .filter((w) => w && !STOP.has(w));
}

/** Visitor words mapped to the words the catalog uses. */
const SYNONYMS: Record<string, string[]> = {
  glasses: ["eyewear"],
  goggles: ["eyewear"],
  spectacles: ["eyewear"],
  shoes: ["boots"],
  shoe: ["boots"],
  jacket: ["jackets"],
  coat: ["raincoat", "jacket"],
  wrap: ["stretch", "film"],
  hoody: ["hoodie"],
  vest: ["vests"],
};

function expand(ws: string[]): string[] {
  return ws.map((w) => (SYNONYMS[w] ? SYNONYMS[w][0] : w));
}

/** Loose match so "glove" finds "gloves" and "boot" finds "boots". */
function hit(text: string, w: string): boolean {
  if (text.includes(w)) return true;
  if (w.length > 3 && w.endsWith("s")) return text.includes(w.slice(0, -1));
  return false;
}

const productIndex = ALL_PRODUCTS.map((p) => ({
  p,
  name: p.name.toLowerCase(),
  text: [
    p.name,
    p.group,
    p.brand && getBrand(p.brand)?.name,
    getCategory(p.categorySlug)?.name,
    p.description,
    p.features?.join(" "),
    p.applications?.join(" "),
    ...p.variants.map((v) => `${v.sku} ${v.label ?? ""} ${v.origin ?? ""}`),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase(),
}));

function has(q: string, ...keys: string[]): boolean {
  return keys.some((k) => q.includes(k));
}

const CONTACT_REPLY = `You can reach ${siteConfig.company} at **${siteConfig.phone}** (cell ${siteConfig.cell}) or **${siteConfig.email}**, ${siteConfig.hours}. Our address is ${FULL_ADDRESS}. You can also send a message through the [contact form](/contact).`;

export function answerOffline(question: string): string {
  const q = question.toLowerCase();
  const qWords = expand(words(question));

  if (/^(hi|hello|hey|salam|assalam|good (morning|afternoon|evening))\b/.test(q.trim()) && qWords.length <= 3) {
    return `Hello! I can help you find gloves, PPE and supplies from ${siteConfig.company}, or tell you how to get a quote. What are you looking for?`;
  }
  if (has(q, "price", "cost", "how much", "quote", "pricing", "rate", "minimum order", "moq", "order")) {
    return `We don't list prices online — it's **${siteConfig.pricing.toLowerCase()}**, and wholesale and bulk orders are welcome. Call **${siteConfig.phone}**, email **${siteConfig.email}**, or use the "Send product inquiry" button on any product page or the [contact form](/contact) and we'll send a quote.`;
  }
  if (has(q, "phone", "call", "email", "contact", "address", "located", "location", "where are you", "hours", "open", "fax", "number")) {
    return CONTACT_REPLY;
  }
  if (has(q, "ship", "deliver", "freight", "stock", "available", "lead time")) {
    return `For shipping, delivery and stock availability, please ask our team directly — **${siteConfig.phone}** or **${siteConfig.email}** (${siteConfig.hours}). You can also use the [contact form](/contact).`;
  }
  if (has(q, "catalog", "pdf", "brochure", "download")) {
    return `You can download the full printed catalog here: [Moongoon product catalog (PDF, ${siteConfig.catalogPdfSize})](${siteConfig.catalogPdf}). Or browse every category on the [Product Categories](/products) page.`;
  }
  if (has(q, "size", "sizing", "fit") && has(q, "glove", "hand")) {
    return `Our [glove sizing guide](/sizing-guide) shows how to measure your hand and pick the right size. Most of our work gloves come in S–XL.`;
  }
  if (has(q, "certif", "iso", "jas-anz", "standard")) {
    return `Our Premium Heavy-Duty Rubber Gloves (made in Korea) come from an **ISO 9001:2015** production line and carry the JAS-ANZ accreditation mark. For documentation on other products, please contact us at ${siteConfig.email}.`;
  }
  if (has(q, "who are you", "about", "company", "what do you do", "what does moongoon")) {
    return `${siteConfig.company} is an importer and distributor of industrial safety work gloves, hand protection, PPE, packaging supplies and general industrial supplies for business customers. Read more on our [About Us](/about) page.`;
  }

  // A brand by name.
  const brand = BRANDS.find((b) => {
    const n = b.name.toLowerCase();
    return q.includes(n) || qWords.includes(b.slug) || qWords.includes(n.split(" ")[0]);
  });
  if (brand) {
    const items = productsByBrand(brand.slug);
    return items.length
      ? `**${brand.name}** — ${brand.line}. We carry ${items.length} ${brand.name} product${items.length > 1 ? "s" : ""}, including ${items
          .slice(0, 4)
          .map((p) => `[${p.name}](/product/${p.slug})`)
          .join(", ")}. See them all on the [${brand.name} page](/brands/${brand.slug}).`
      : `**${brand.name}** (${brand.line}) is one of our brands; the range is coming soon online. Please [contact us](/contact) for details.`;
  }
  if (has(q, "brand")) {
    return `We carry ${BRANDS.map((b) => `[${b.name}](/brands/${b.slug})`).join(", ")}. See all of them on the [Brands](/brands) page.`;
  }

  // An exact item number.
  for (const { p } of productIndex) {
    const v = p.variants.find((x) => q.includes(x.sku.toLowerCase()));
    if (v) {
      return `**${v.sku}** is the [${p.name}](/product/${p.slug})${v.label ? ` — ${v.label}` : ""}${v.sizes ? `, sizes ${v.sizes}` : ""}, packed ${v.packaging}. ${siteConfig.pricing} — use "Send product inquiry" on that page for a quote.`;
    }
  }

  // Products by keyword score.
  // Score each product; a word in the name counts more than one in the text.
  // Only products matching the most distinct query words are kept, and a
  // single passing mention in a description is not enough.
  const all = productIndex.map((e) => {
    let score = 0;
    let matched = 0;
    for (const w of qWords) {
      if (hit(e.name, w)) {
        score += 3;
        matched++;
      } else if (hit(e.text, w)) {
        score += 1;
        matched++;
      }
    }
    return { e, score, matched };
  });
  const most = Math.max(0, ...all.map((x) => x.matched));
  const scored = all
    .filter((x) => x.matched === most && x.score >= 2)
    .sort((a, b) => b.score - a.score);

  if (scored.length) {
    const top = scored[0].score;
    const best = scored.filter((x) => x.score >= Math.max(2, top - 1)).slice(0, 5);
    const list = (best.length ? best : scored.slice(0, 3)).map(({ e }) => {
      const v = e.p.variants;
      return `- [${e.p.name}](/product/${e.p.slug}) — ${v.map((x) => x.sku).slice(0, 3).join(", ")}${v.length > 3 ? "…" : ""}`;
    });
    const cat = getCategory(scored[0].e.p.categorySlug);
    return `Here is what I found:\n${list.join("\n")}\n\nMore in [${cat?.name}](/category/${cat?.slug}). ${siteConfig.pricing} — ask for a quote on any product page.`;
  }

  // A category by name.
  const category = CATEGORIES.find((c) =>
    words(c.name + " " + c.tagline).some((w) => w.length > 3 && qWords.some((x) => x === w || x + "s" === w || x === w + "s")),
  );
  if (category) {
    return `Take a look at [${category.name}](/category/${category.slug}): ${category.tagline.toLowerCase()}.`;
  }

  return `I'm not sure about that one. You can browse all [product categories](/products) or [brands](/brands), or ask our team directly: **${siteConfig.phone}** or **${siteConfig.email}**.`;
}
