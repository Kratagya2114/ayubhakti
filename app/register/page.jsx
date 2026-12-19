import { AuthView } from "@/components/account";

export const metadata = { title: "Create account", robots: { index: false } };

export default async function RegisterPage({ searchParams }) {
  const { next } = await searchParams;
  return <AuthView mode="register" next={Array.isArray(next) ? next[0] : next} />;
}
