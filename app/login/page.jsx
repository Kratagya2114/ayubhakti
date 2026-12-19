import { AuthView } from "@/components/account";

export const metadata = { title: "Sign in", robots: { index: false } };

export default async function LoginPage({ searchParams }) {
  const { next } = await searchParams;
  return <AuthView mode="login" next={Array.isArray(next) ? next[0] : next} />;
}
