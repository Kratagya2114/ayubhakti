import { SITE_URL } from "@/lib/utils";

export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/cart", "/checkout", "/account", "/orders/", "/login", "/register", "/wishlist", "/admin"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
