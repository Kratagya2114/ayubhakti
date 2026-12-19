import { D, ING, SITE_URL } from "@/lib/utils";

export default function sitemap() {
  const pages = ["", "/shop", "/herbs", "/heritage", "/verify"];
  return [
    ...pages.map((p) => ({ url: SITE_URL + p, changeFrequency: "weekly", priority: p ? 0.8 : 1 })),
    ...D.products.map((p) => ({ url: `${SITE_URL}/product/${p.slug}`, changeFrequency: "weekly", priority: 0.9 })),
    ...Object.keys(ING).map((id) => ({ url: `${SITE_URL}/herbs/${id}`, changeFrequency: "monthly", priority: 0.6 })),
  ];
}
