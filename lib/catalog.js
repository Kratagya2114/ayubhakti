import { API_URL } from "./api";

/**
 * Products, prices, stock and delivery charges from the backend, for server components.
 * Pages stay pre-rendered and pick up changes within a minute. If the backend is briefly
 * down, visitors keep getting the last good copy.
 */
export async function getCatalog() {
  let res;
  try {
    res = await fetch(`${API_URL}/api/products`, { next: { revalidate: 60 } });
  } catch (cause) {
    throw new Error(`Cannot reach the backend at ${API_URL}. Start it first, or set NEXT_PUBLIC_API_URL.`, { cause });
  }
  if (!res.ok) throw new Error(`The backend at ${API_URL} answered ${res.status} for /api/products.`);
  return res.json();
}
