/**
 * The assistant's built-in answers, used when no AI key is set or the AI
 * services fail. A small rule-based engine over the catalog data:
 * - remembers the products it just showed, so follow-ups work ("what sizes?",
 *   "tell me about the first one", "iska packing kya hai?")
 * - gives full product details when one product is meant
 * - understands common Roman Urdu words and answers in Roman Urdu when the
 *   visitor writes that way
 */
import { siteConfig, FULL_ADDRESS } from "@/data/site";
import { BRANDS, getBrand } from "@/data/brands";
import { ALL_PRODUCTS, CATEGORIES, getCategory, getProduct, productsByBrand } from "@/data/products";
import type { Product } from "@/data/types";

export type Turn = { role: "user" | "assistant"; content: string };

// ---------------------------------------------------------------------------
// Words
// ---------------------------------------------------------------------------

const STOP = new Set(
  (
    "a an the and or of for to in on with do you your we our is are i me my can have has any what which who how much many about please want need looking show tell give get some there this that it its be by at from " +
    "also all more one ones them they these those see like would could should does did was were am just only other else okay ok yes no " +
    // Roman Urdu filler words
    "hai hain he hen ha kya kia ka ki ke ko se me mein main mai par pe bhi aur or ye yeh wo woh is us iska iski iske uska uski unka inka ap aap apke apka apki apne " +
    "koi kuch mujhe muje humein hamein chahiye chahye chaiye batao bataen bataein btao dikhao dikhaen hy hn kr kar karo karen kren den dena do wala wali wale sab bhai yar yaar"
  ).split(" "),
);

/** Words that ask about a detail, not about which product. */
const INTENT_WORDS = new Set(
  "size sizes saiz sizing pack packing packaging packed case box boxes quantity qty kitne kitna kitni made origin country kahan detail details more feature features info information spec specs item items number numbers sku skus code codes price cost rate qeemat kimat first second third fourth last pehla pehli pehle phela phele pahla pahle dusra doosra dusre doosre dosra dosre dusri teesra teesre tisra tesra chotha chothe wala wale".split(
    " ",
  ),
);

/** Visitor words mapped to the words the catalog uses. */
const SYNONYMS: Record<string, string> = {
  glasses: "eyewear",
  goggles: "eyewear",
  spectacles: "eyewear",
  chashma: "eyewear",
  chasma: "eyewear",
  ainak: "eyewear",
  shoes: "boots",
  shoe: "boots",
  joote: "boots",
  joota: "boots",
  jootay: "boots",
  jutay: "boots",
  jute: "boots",
  dastane: "gloves",
  dastana: "gloves",
  dastanay: "gloves",
  dastaney: "gloves",
  barish: "rain",
  jacket: "jackets",
  coat: "raincoat",
  wrap: "stretch",
  hoody: "hoodie",
  vest: "vests",
  topi: "hat",
  jurab: "socks",
  jurabain: "socks",
  moze: "socks",
  tirpal: "tarp",
  reti: "sand",
};

function tokens(s: string): string[] {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/[\s-]+/)
    .filter(Boolean);
}

function words(s: string): string[] {
  return tokens(s)
    .filter((w) => !STOP.has(w))
    .map((w) => SYNONYMS[w] ?? w);
}

/** Loose match so "glove" finds "gloves" and "boot" finds "boots". */
function hit(text: string, w: string): boolean {
  if (text.includes(w)) return true;
  if (w.length > 3 && w.endsWith("s")) return text.includes(w.slice(0, -1));
  return false;
}

function has(q: string, ...keys: string[]): boolean {
  return keys.some((k) => q.includes(k));
}

function hasWord(q: string, ...keys: string[]): boolean {
  const t = new Set(tokens(q));
  return keys.some((k) => t.has(k));
}

/** Visitor writing in Roman Urdu? */
function isUrdu(q: string): boolean {
  return hasWord(
    q,
    "hai", "hain", "kya", "kia", "chahiye", "chahye", "chaiye", "mujhe", "muje", "aap", "ap", "apke", "apka", "batao", "bataen",
    "btao", "kitne", "kitna", "kahan", "kaise", "kese", "nahi", "nhi", "shukriya", "iska", "iski", "wala", "wali", "dastane", "joote",
    "milega", "milenge", "mil", "wale", "ki", "ka", "ke", "salam", "salaam", "slam", "asalam", "assalam", "alaikum", "aoa", "theek", "acha", "dikhao", "karen", "hy", "hn",
  );
}

// ---------------------------------------------------------------------------
// Catalog index
// ---------------------------------------------------------------------------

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

// ---------------------------------------------------------------------------
// Spelling: visitors type "glovs", "nitril", "shwoa". Unknown words are
// corrected to the closest word the catalog uses (1 typo for short words,
// 2 for long ones; swapped letters count as one).
// ---------------------------------------------------------------------------

const GREETINGS = new Set(
  "hi hii hiii hey hay hey hy hye hai hello helo hellow hallo hlo hola yo sup howdy greetings salam slam salaam assalam asalam aslam assalamualaikum asalamualaikum alaikum alaykum alekum walaikum o wa aoa".split(" "),
);

const VOCAB = new Map<string, number>();
for (const text of [
  ...productIndex.map((e) => e.text),
  ...BRANDS.map((b) => `${b.name} ${b.slug} ${b.line ?? ""}`),
  ...CATEGORIES.map((c) => `${c.name} ${c.tagline}`),
  Object.values(SYNONYMS).join(" "),
  Object.keys(SYNONYMS).join(" "),
  // Everyday words (English and Roman Urdu) that must never be "corrected".
  "kitne kitna kitni kahan kaise kese nahi shukriya shukria milega milenge theek acha accha haal jazakallah hafiz allah khuda thank thanks great perfect goodbye bye help need want price prices pricing quote order wholesale bulk buy khareed qeemat kimat number rabta office timing whatsapp ship deliver delivery stock available catalog catalogue download brochure certificate certification about company what where when which with have your",
  Array.from(INTENT_WORDS).join(" "),
  Array.from(GREETINGS).join(" "),
  "price quote contact phone email address catalog shipping delivery brand brands thanks hello",
]) {
  for (const w of tokens(text)) if (w.length >= 3 && !/^\d+$/.test(w)) VOCAB.set(w, (VOCAB.get(w) ?? 0) + 1);
}

/** Edit distance with swapped neighbours counted as one edit. */
function distance(a: string, b: string, max: number): number {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  const d: number[][] = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  }
  return d[a.length][b.length];
}

function spell(w: string): string {
  if (w.length < 4 || /\d/.test(w) || VOCAB.has(w) || (w.endsWith("s") && VOCAB.has(w.slice(0, -1)))) return w;
  const max = w.length >= 7 ? 2 : 1;
  let best = w;
  let bestD = max + 1;
  let bestN = 0;
  for (const [v, n] of VOCAB) {
    const dd = distance(w, v, max);
    if (dd < bestD || (dd === bestD && n > bestN)) {
      best = v;
      bestD = dd;
      bestN = n;
    }
  }
  return bestD <= max ? best : w;
}

function isGreeting(q: string): boolean {
  const t = tokens(q);
  if (!t.length || t.length > 4) return false;
  if (/^good (morning|afternoon|evening)/.test(q) || /^(how are you|kaise ho|kese ho|kya haal|kia haal)/.test(q)) return true;
  return GREETINGS.has(t[0]) || distance(t[0], "hello", 1) <= 1 || distance(t[0], "salam", 1) <= 1;
}

function searchProducts(qWords: string[], pool = productIndex) {
  const all = pool.map((e) => {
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
    return { p: e.p, score, matched };
  });
  const most = Math.max(0, ...all.map((x) => x.matched));
  if (!most) return [];
  const scored = all.filter((x) => x.matched === most && x.score >= 2).sort((a, b) => b.score - a.score);
  if (!scored.length) return [];
  const top = scored[0].score;
  return scored.filter((x) => x.score >= Math.max(2, top - 1)).map((x) => x.p);
}

/**
 * The products most related to a conversation, best first: those the
 * assistant linked in its last reply, then those matching the visitor's
 * recent words (typos corrected). Used to give small AI models only the part
 * of the catalog a question is about.
 */
export function relevantProducts(turns: Turn[], limit = 12): Product[] {
  const lastBot = [...turns].reverse().find((t) => t.role === "assistant");
  const out = lastBot ? productsInText(lastBot.content).slice(0, 6) : [];
  const recent = turns.filter((t) => t.role === "user").slice(-3);
  const qWords = recent.flatMap((t, i) =>
    words(t.content.toLowerCase())
      .map(spell)
      .map((w) => SYNONYMS[w] ?? w)
      .filter((w) => w.length >= 3 && !INTENT_WORDS.has(w) && !GREETINGS.has(w))
      // The newest message counts most.
      .map((w) => ({ w, weight: i === recent.length - 1 ? 2 : 1 })),
  );
  if (qWords.length) {
    productIndex
      .map((e) => ({
        p: e.p,
        score: qWords.reduce((s, { w, weight }) => s + (hit(e.name, w) ? 3 : hit(e.text, w) ? 1 : 0) * weight, 0),
      }))
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .forEach((x) => {
        if (out.length < limit && !out.includes(x.p)) out.push(x.p);
      });
  }
  return out;
}

/** Products the assistant linked in its last reply, in order. */
function productsInText(text: string): Product[] {
  const out: Product[] = [];
  for (const m of text.matchAll(/\/product\/([a-z0-9-]+)/g)) {
    const p = getProduct(m[1]);
    if (p && !out.includes(p)) out.push(p);
  }
  return out;
}

// ---------------------------------------------------------------------------
// Replies
// ---------------------------------------------------------------------------

const link = (p: Product) => `[${p.name}](/product/${p.slug})`;
const sizesOf = (p: Product) => Array.from(new Set(p.variants.map((v) => v.sizes).filter(Boolean)));

type Intent = "sizes" | "packing" | "origin" | "sku" | "details";

function intentOf(q: string): Intent | undefined {
  if (has(q, "size", "saiz", "fit")) return "sizes";
  if (has(q, "pack", "case", "box", "quantity", "qty", "kitne", "kitna", "how many")) return "packing";
  if (has(q, "made in", "origin", "country", "kahan ka", "kahan se", "where is it made", "where are they made")) return "origin";
  if (has(q, "item number", "item no", "sku", "code", "model")) return "sku";
  if (has(q, "detail", "feature", "more about", "tell me about", "info", "spec", "batao", "bataen", "btao", "about it", "about this")) {
    return "details";
  }
  return undefined;
}

function ordinalOf(q: string, list: Product[]): Product | undefined {
  if (!list.length) return undefined;
  if (hasWord(q, "first", "1st", "pehla", "pehli", "pehle", "pehla", "phela", "phele", "pahla", "pahle", "upar")) return list[0];
  if (hasWord(q, "second", "2nd", "dusra", "doosra", "dusri", "doosri", "dusre", "doosre", "dosra", "dosre", "dusray")) return list[1];
  if (hasWord(q, "third", "3rd", "teesra", "teesri", "teesre", "tisra", "tisre", "tesra", "tesre")) return list[2];
  if (hasWord(q, "fourth", "4th", "chautha", "chotha", "chothe", "chauthe")) return list[3];
  if (hasWord(q, "last", "akhri", "aakhri")) return list[list.length - 1];
  return undefined;
}

function refersBack(q: string): boolean {
  return hasWord(q, "it", "this", "that", "these", "those", "them", "they", "ye", "yeh", "iska", "iski", "iske", "inka", "inki", "unka", "wo", "woh", "isme", "ismein");
}

function variantLine(p: Product, ur: boolean): string[] {
  return p.variants.slice(0, 8).map((v) =>
    [
      `**${v.sku}**`,
      v.label,
      v.sizes && (ur ? `saiz ${v.sizes}` : `sizes ${v.sizes}`),
      v.packaging,
      v.origin && `made in ${v.origin}`,
    ]
      .filter(Boolean)
      .join(" — "),
  );
}

function quoteLine(ur: boolean): string {
  return ur
    ? `Qeemat ke liye call karen **${siteConfig.phone}** ya product page par "Send product inquiry" dabayen.`
    : `${siteConfig.pricing} — use "Send product inquiry" on the product page or call **${siteConfig.phone}** for a quote.`;
}

function productReply(p: Product, intent: Intent | undefined, ur: boolean): string {
  const brand = p.brand ? getBrand(p.brand) : undefined;
  const sizes = sizesOf(p);
  const lines = variantLine(p, ur).map((l) => `- ${l}`);
  const more = p.variants.length > 8 ? `\n- …${p.variants.length - 8} more on the product page` : "";

  switch (intent) {
    case "sizes":
      return sizes.length
        ? ur
          ? `${link(p)} in saizon mein milta hai: **${sizes.join(", ")}**. Glove saiz ke liye hamari [sizing guide](/sizing-guide) dekhen.`
          : `${link(p)} comes in **${sizes.join(", ")}**. For gloves, our [sizing guide](/sizing-guide) shows how to pick the right size.`
        : ur
          ? `${link(p)} ke saiz ki detail product page par nahi hai. Hamari team se poochhen: **${siteConfig.phone}**.`
          : `The size run for ${link(p)} isn't listed. Please ask our team at **${siteConfig.phone}**.`;
    case "packing":
      return `${ur ? `${link(p)} ki packing:` : `Packing for ${link(p)}:`}\n${p.variants
        .slice(0, 8)
        .map((v) => `- **${v.sku}**${v.label ? ` (${v.label})` : ""}: ${v.packaging}`)
        .join("\n")}${more}`;
    case "origin": {
      const origins = Array.from(new Set(p.variants.map((v) => v.origin).filter(Boolean))).concat(p.origin ? [p.origin] : []);
      const o = Array.from(new Set(origins));
      return o.length
        ? ur
          ? `${link(p)} **${o.join(" aur ")}** mein bana hai.`
          : `${link(p)} is made in **${o.join(" and ")}**.`
        : ur
          ? `${link(p)} ke origin ki detail listed nahi hai. Team se poochhen: **${siteConfig.phone}**.`
          : `The country of origin for ${link(p)} isn't listed. Please ask our team at **${siteConfig.phone}**.`;
    }
    case "sku":
      return `${ur ? `${link(p)} ke item numbers:` : `Item numbers for ${link(p)}:`}\n${lines.join("\n")}${more}`;
    default: {
      const head = `**${p.name}**${brand ? ` ${ur ? "—" : "by"} ${brand.name}` : ""}${p.description ? ` — ${p.description}` : ""}`;
      const feats = p.features?.length ? `\n${ur ? "Khoobiyan" : "Features"}: ${p.features.slice(0, 3).join("; ")}.` : "";
      return `${head}${feats}\n${lines.join("\n")}${more}\n\n${ur ? "Poori detail" : "Full details"}: ${link(p)}. ${quoteLine(ur)}`;
    }
  }
}

function listReply(items: Product[], ur: boolean): string {
  const shown = items.slice(0, 5);
  const list = shown.map((p) => {
    const v = p.variants;
    const s = sizesOf(p);
    return `- ${link(p)} — ${v.map((x) => x.sku).slice(0, 2).join(", ")}${v.length > 2 ? "…" : ""}${s.length ? ` (${s.slice(0, 4).join(", ")})` : ""}`;
  });
  const cat = getCategory(shown[0].categorySlug);
  const extra = items.length > 5 ? (ur ? `\nAur ${items.length - 5} products` : `\n…and ${items.length - 5} more`) + ` in [${cat?.name}](/category/${cat?.slug}).` : "";
  return ur
    ? `Ye products milte hain:\n${list.join("\n")}${extra}\n\nKisi ke saiz, packing ya detail ke liye poochhen (jaise "pehle wale ka saiz?").`
    : `Here's what we have:\n${list.join("\n")}${extra}\n\nAsk me about sizes, packing or details for any of these (e.g. "sizes for the first one?").`;
}

function priceReply(ur: boolean, p?: Product): string {
  const forP = p ? (ur ? ` ${link(p)} ki` : ` for ${link(p)}`) : "";
  return ur
    ? `Website par qeematen nahi hain${forP ? ` (${link(p!)})` : ""} — **call for pricing**. Wholesale aur bulk orders welcome hain. Call karen **${siteConfig.phone}**, email **${siteConfig.email}**, ya [contact form](/contact) bhejen — hum quote bhej denge.`
    : `We don't list prices online${forP} — it's **call for pricing**, and wholesale and bulk orders are welcome. Call **${siteConfig.phone}**, email **${siteConfig.email}**, or use${p ? ` "Send product inquiry" on ${link(p)} or` : ""} the [contact form](/contact) and we'll send a quote.`;
}

function contactReply(ur: boolean): string {
  return ur
    ? `Hum se rabta karen: phone **${siteConfig.phone}** (cell ${siteConfig.cell}), email **${siteConfig.email}**. Waqt: ${siteConfig.hours}. Pata: ${FULL_ADDRESS}. Ya [contact form](/contact) bhejen.`
    : `You can reach ${siteConfig.company} at **${siteConfig.phone}** (cell ${siteConfig.cell}) or **${siteConfig.email}**, ${siteConfig.hours}. Our address is ${FULL_ADDRESS}. You can also send a message through the [contact form](/contact).`;
}

function brandReply(brandSlug: string, ur: boolean): string {
  const b = BRANDS.find((x) => x.slug === brandSlug)!;
  const items = productsByBrand(b.slug);
  if (!items.length) {
    return ur
      ? `**${b.name}** (${b.line}) hamara brand hai; iski range jald website par aayegi. Detail ke liye [rabta karen](/contact).`
      : `**${b.name}** (${b.line}) is one of our brands; the range is coming soon online. Please [contact us](/contact) for details.`;
  }
  const list = items.slice(0, 6).map((p) => `- ${link(p)}`);
  return ur
    ? `**${b.name}** — ${b.line}. Hamare paas ${items.length} ${b.name} products hain:\n${list.join("\n")}${items.length > 6 ? "\n- …" : ""}\n\nSab dekhen: [${b.name} page](/brands/${b.slug}).`
    : `**${b.name}** — ${b.line}. We carry ${items.length} ${b.name} product${items.length > 1 ? "s" : ""}:\n${list.join("\n")}${items.length > 6 ? "\n- …" : ""}\n\nSee them all on the [${b.name} page](/brands/${b.slug}).`;
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

export function answerOffline(input: Turn[] | string): string {
  const turns: Turn[] = typeof input === "string" ? [{ role: "user", content: input }] : input;
  const question = turns[turns.length - 1]?.content ?? "";
  const lastAssistant = [...turns].reverse().find((t) => t.role === "assistant")?.content ?? "";
  const context = productsInText(lastAssistant);
  // "The third one" points at the most recent list the assistant showed.
  const lastList =
    [...turns].reverse().filter((t) => t.role === "assistant").map((t) => productsInText(t.content)).find((l) => l.length > 1) ?? context;

  const raw = question.toLowerCase().trim();
  const ur = isUrdu(raw);
  // Correct typos once; every check below reads the corrected text.
  const q = tokens(raw).map((w) => (STOP.has(w) ? w : spell(w))).join(" ") + (raw.match(/[?]$/) ? "?" : "");
  const qWords = words(q);
  const searchWords = qWords.filter((w) => !INTENT_WORDS.has(w) && !GREETINGS.has(w) && !/^\d{1,2}$/.test(w));
  const intent = intentOf(q);

  // Small talk.
  if (isGreeting(raw) && searchWords.filter((w) => !GREETINGS.has(w)).length <= 1) {
    return ur
      ? `Assalam o Alaikum! Main ${siteConfig.assistantName} hoon, ${siteConfig.company} ka assistant. Gloves, PPE, brands, item numbers ya quote ke baare mein poochhen.`
      : `Hello! I'm ${siteConfig.assistantName}. I can help you find gloves, PPE and supplies from ${siteConfig.company}, or tell you how to get a quote. What are you looking for?`;
  }
  if (hasWord(q, "thanks", "thank", "thx", "shukriya", "shukria", "jazakallah", "great", "perfect") && searchWords.length <= 3) {
    return ur ? `Khushi hui! Aur kuch chahiye to poochhen, ya call karen **${siteConfig.phone}**.` : `You're welcome! Anything else I can help with? You can also call us at **${siteConfig.phone}**.`;
  }
  if (hasWord(q, "bye", "goodbye", "allah hafiz", "khuda hafiz")) {
    return ur ? `Allah Hafiz! Kabhi bhi call karen: **${siteConfig.phone}**.` : `Goodbye! Call us any time at **${siteConfig.phone}**.`;
  }

  // An exact item number in the question.
  for (const { p } of productIndex) {
    const v = p.variants.find((x) => q.includes(x.sku.toLowerCase()));
    if (v) {
      if (has(q, "price", "cost", "rate", "qeemat", "kimat", "quote")) return priceReply(ur, p);
      return productReply(p, intent, ur);
    }
  }

  // Which earlier product does the visitor mean, if any?
  const picked = ordinalOf(q, lastList) ?? (context.length === 1 && (refersBack(q) || intent || searchWords.length === 0) ? context[0] : undefined);

  if (has(q, "price", "cost", "how much", "quote", "pricing", "rate", "qeemat", "kimat", "minimum order", "moq", "order", "buy", "khareed")) {
    return priceReply(ur, picked);
  }
  if (has(q, "phone", "call", "email", "contact", "address", "located", "location", "where are you", "hours", "open", "fax", "rabta", "pata", "office", "timing", "whatsapp") ||
    (has(q, "number") && !has(q, "item number"))) {
    return contactReply(ur);
  }
  if (has(q, "ship", "deliver", "freight", "stock", "available", "lead time", "delivery")) {
    return ur
      ? `Shipping, delivery aur stock ke liye hamari team se baat karen — **${siteConfig.phone}** ya **${siteConfig.email}** (${siteConfig.hours}).`
      : `For shipping, delivery and stock availability, please ask our team directly — **${siteConfig.phone}** or **${siteConfig.email}** (${siteConfig.hours}). You can also use the [contact form](/contact).`;
  }
  if (has(q, "catalog", "catalogue", "pdf", "brochure", "download")) {
    return ur
      ? `Poora catalog yahan se download karen: [Moongoon catalog (PDF, ${siteConfig.catalogPdfSize})](${siteConfig.catalogPdf}). Ya [Product Categories](/products) dekhen.`
      : `You can download the full printed catalog here: [Moongoon product catalog (PDF, ${siteConfig.catalogPdfSize})](${siteConfig.catalogPdf}). Or browse every category on the [Product Categories](/products) page.`;
  }
  if (has(q, "certif", "iso", "jas-anz", "standard")) {
    return `Our Premium Heavy-Duty Rubber Gloves (made in Korea) come from an **ISO 9001:2015** production line and carry the JAS-ANZ accreditation mark. For documentation on other products, please contact us at ${siteConfig.email}.`;
  }
  if (has(q, "who are you", "about you", "your company", "what do you do", "what does moongoon", "moongoon kya", "company kya")) {
    return ur
      ? `${siteConfig.company} industrial safety gloves, PPE, packaging aur industrial supplies ka importer aur distributor hai — businesses ke liye. Mazeed: [About Us](/about).`
      : `${siteConfig.company} is an importer and distributor of industrial safety work gloves, hand protection, PPE, packaging supplies and general industrial supplies for business customers. Read more on our [About Us](/about) page.`;
  }

  // Follow-up about a product shown before ("sizes?", "the second one").
  // "What about the red one?" — the same product in another colour first.
  if (context.length && searchWords.length) {
    const families = new Set(context.map((p) => p.parentSlug ?? p.slug));
    const siblings = productIndex.filter((e) => families.has(e.p.parentSlug ?? e.p.slug) && !context.includes(e.p));
    const sib = searchProducts(searchWords, siblings);
    if (sib.length === 1) return productReply(sib[0], intent, ur);
  }
  const foundNow = searchWords.length ? searchProducts(searchWords) : [];
  if (picked && !foundNow.length && (intent || ordinalOf(q, lastList) || refersBack(q) || searchWords.length === 0)) {
    return productReply(picked, intent, ur);
  }
  // Follow-up about several products shown before ("what sizes do they come in?").
  if (context.length > 1 && intent && intent !== "details" && searchWords.length === 0) {
    return context.slice(0, 5).map((p) => productReply(p, intent, ur)).join("\n\n");
  }

  // A brand: list its products, or search inside it ("showa 451").
  const brand = BRANDS.find((b) => {
    const n = b.name.toLowerCase();
    return q.includes(n) || qWords.includes(b.slug) || qWords.includes(n.split(" ")[0]);
  });
  if (brand) {
    const brandWords = new Set(words(brand.name).concat(brand.slug, "glove", "gloves", "boots", "product", "products", "brand", "range"));
    const rest = searchWords.filter((w) => !brandWords.has(w));
    if (rest.length) {
      const pool = productIndex.filter((e) => e.p.brand === brand.slug);
      const found = searchProducts(rest, pool);
      if (found.length === 1) return productReply(found[0], intent, ur);
      if (found.length > 1) return listReply(found, ur);
    }
    return brandReply(brand.slug, ur);
  }
  if (has(q, "brand")) {
    return `${ur ? "Hamare brands" : "We carry"}: ${BRANDS.map((b) => `[${b.name}](/brands/${b.slug})`).join(", ")}. ${ur ? "Sab dekhen" : "See them all on the"} [Brands](/brands)${ur ? "." : " page."}`;
  }

  // Products by keyword.
  const found = foundNow;
  if (found.length === 1) return productReply(found[0], intent, ur);
  if (found.length > 1) return listReply(found, ur);

  if (intent === "sizes" && has(q, "glove", "hand", "dastane")) {
    return ur
      ? `Hamari [glove sizing guide](/sizing-guide) mein haath naapne ka tareeqa hai. Zyada tar work gloves S–XL mein milte hain.`
      : `Our [glove sizing guide](/sizing-guide) shows how to measure your hand and pick the right size. Most of our work gloves come in S–XL.`;
  }

  // A category by name.
  const category = CATEGORIES.find((c) =>
    words(c.name + " " + c.tagline).some((w) => w.length > 3 && searchWords.some((x) => x === w || x + "s" === w || x === w + "s")),
  );
  if (category) {
    return ur
      ? `[${category.name}](/category/${category.slug}) dekhen: ${category.tagline.toLowerCase()}.`
      : `Take a look at [${category.name}](/category/${category.slug}): ${category.tagline.toLowerCase()}.`;
  }

  // A word or two we can't place: treat it like an opener, not an error.
  if (tokens(raw).length <= 2) {
    return ur
      ? `Main ${siteConfig.assistantName} hoon, ${siteConfig.company} ka assistant. Aap kya dhoondh rahe hain? Maslan "nitrile gloves", "safety joote", "SHOWA" ya "quote kaise milega".`
      : `I'm ${siteConfig.assistantName}, the ${siteConfig.company} assistant. What are you looking for? Try "nitrile gloves", "steel toe boots", "SHOWA" or "how do I get a quote".`;
  }

  return ur
    ? `Maaf kijiye, ye mujhe samajh nahi aaya. Product ka naam, item number ya brand likhen (jaise "nitrile gloves" ya "SHOWA"), ya call karen **${siteConfig.phone}**.`
    : `Sorry, I didn't catch that. Try a product name, item number or brand (like "nitrile gloves" or "SHOWA"), or call us at **${siteConfig.phone}** / **${siteConfig.email}**.`;
}
