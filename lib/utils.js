import { AYU } from "./data";

export const D = AYU;
export const S = AYU.site;
export const ING = AYU.ingredients;

export const inr = (n) => "₹" + Math.round(n).toLocaleString("en-IN");
export const byId = (id) => D.products.find((p) => p.id === id);
export const bySlug = (slug) => D.products.find((p) => p.slug === slug);
/** Every size or flavour of a product, itself included. They share `group` and are listed cheapest first in data.js. */
export const variants = (p) => (p.group ? D.products.filter((x) => x.group === p.group) : [p]);
/** Keeps one entry per product, however many sizes or flavours it has. */
export const onePerGroup = (ps) => ps.filter((p, i) => !p.group || ps.findIndex((x) => x.group === p.group) === i);
export const priceLabel = (p) => {
  const prices = variants(p).map((v) => v.price);
  const min = Math.min(...prices);
  return (Math.max(...prices) > min ? "From " : "") + inr(min);
};
export const off = (p) => Math.round((1 - p.price / p.mrp) * 100);
export const stars = (r) => "★".repeat(Math.round(r)) + "☆".repeat(5 - Math.round(r));
export const sentences = (t) =>
  (t.match(/[^.!?]+[.!?]+["”']?|[^.!?]+$/g) || [t]).map((s) => s.trim()).filter(Boolean);
export const initials = (name) =>
  name.replace(/^(Vaidya|Dr\.)\s+/, "").split(" ").map((w) => w[0]).join("");

/** Text that matches a product in search / shop filtering. */
export const productHaystack = (p) =>
  [p.name, p.sanskritName, p.short, p.category, ...p.concerns, ...p.ingredients.map(([id]) => ING[id].name), ...(p.composition?.items || []).map(([name]) => name)]
    .join(" ")
    .toLowerCase();

export function totals(items, { coupon = "", ship = "standard", payment = "upi" } = {}) {
  const sub = items.reduce((s, i) => s + byId(i.id).price * i.qty, 0);
  const mrp = items.reduce((s, i) => s + byId(i.id).mrp * i.qty, 0);
  const rate = D.coupons[coupon] || 0;
  const disc = Math.round(sub * rate);
  const after = sub - disc;
  const shipping = !items.length
    ? 0
    : ship === "express"
      ? S.shipping.express
      : after >= S.freeShippingAbove
        ? 0
        : S.shipping.standard;
  const cod = payment === "cod" ? S.codFee : 0;
  return { sub, mrp, disc, rate, coupon: rate ? coupon : "", shipping, cod, total: after + shipping + cod };
}

/** Products sharing a concern first, then the rest; up to 4. */
export function relatedProducts(p) {
  const others = onePerGroup(D.products).filter((x) => !variants(p).some((v) => v.id === x.id));
  return others
    .filter((x) => x.concerns.some((c) => p.concerns.includes(c)))
    .concat(others)
    .filter((x, i, a) => a.indexOf(x) === i)
    .slice(0, 4);
}

export const HISTORY = [
  ["c. 1500–500 BCE", "The Vedic Seeds", "Hymns of the Rig Veda and Atharva Veda praise healing plants. Ayurveda is honoured as an Upaveda, a sacred limb of the Atharva Veda."],
  ["c. 6th c. BCE (traditional)", "Sushruta Samhita", "Sushruta, revered as the father of surgery, describes hundreds of procedures, instruments and medicinal plants."],
  ["c. 2nd c. BCE – 2nd c. CE", "Charaka Samhita", "The great treatise of internal medicine sets out the doshas, diagnosis, Rasayana and hundreds of herbal remedies."],
  ["Ancient universities", "Takshashila & Nalanda", "Scholars travelled from across Asia to study Ayurveda. Jivaka, physician to the Buddha, trained at Takshashila."],
  ["7th c. CE", "Ashtanga Hridaya", "Vagbhata unites the wisdom of Charaka and Sushruta in elegant verse, still memorised by students today."],
  ["16th c. CE", "Bhavaprakasha", "Bhavamishra records new herbs and refines the classical Materia Medica, the Nighantu."],
  ["2014 CE", "Ministry of AYUSH", "India establishes a ministry for traditional medicine, setting standards for licensing and quality."],
  ["Today", "Ayubhakti", "We carry this unbroken lineage forward: classical formulas, honest sourcing, and every batch tested."],
];

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://ayubhakti.example").replace(/\/$/, "");
