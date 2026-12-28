/** Address of the Ayubhakti backend, without a trailing slash. */
export const API_URL = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000").replace(/\/$/, "");

/** Calls the backend from the browser. Throws an Error with a customer-friendly message and the HTTP `status` (0 = unreachable). */
export async function api(path, { method = "GET", body, token } = {}) {
  let res;
  let data = null;
  try {
    res = await fetch(`${API_URL}/api${path}`, {
      method,
      cache: "no-store",
      headers: {
        ...(body && { "Content-Type": "application/json" }),
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: body && JSON.stringify(body),
    });
    data = await res.json().catch(() => null);
  } catch {
    throw Object.assign(new Error("We can't reach the store right now. Please check your connection and try again."), { status: 0 });
  }
  if (!res.ok) {
    const msg = (res.status < 500 && data?.error) || "Something went wrong on our side. Please try again.";
    throw Object.assign(new Error(msg), { status: res.status });
  }
  return data;
}
