import { OrderView } from "@/components/account";

export const metadata = { title: "Order confirmed", robots: { index: false } };

export default async function OrderPage({ params }) {
  const { id } = await params;
  return <OrderView id={id} />;
}
