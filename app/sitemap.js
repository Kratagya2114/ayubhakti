import { getCatalog } from "@/lib/catalog";
import { ING, SITE_URL } from "@/lib/utils";

export default async function sitemap() {
  const { products } = await getCatalog();
  const pages = ["", "/shop", "/herbs", "/heritage"];
  return [
    ...pages.map((p) => ({ url: SITE_URL + p, changeFrequency: "weekly", priority: p ? 0.8 : 1 })),
    ...products.map((p) => ({ url: `${SITE_URL}/product/${p.slug}`, changeFrequency: "weekly", priority: 0.9 })),
    ...Object.keys(ING).map((id) => ({ url: `${SITE_URL}/herbs/${id}`, changeFrequency: "monthly", priority: 0.6 })),
  ];
}
