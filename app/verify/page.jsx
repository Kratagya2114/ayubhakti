import { VerifyBox } from "@/components/shop";

export const metadata = {
  title: "Verify a batch",
  description:
    "Enter the batch code on your Ayubhakti pack to see its full laboratory certificate: heavy metals, microbial purity, herb origins and approving vaidya.",
  alternates: { canonical: "/verify" },
};

export default async function VerifyPage({ searchParams }) {
  const raw = (await searchParams).code;
  const code = String((Array.isArray(raw) ? raw[0] : raw) || "").toUpperCase();
  return (
    <>
      <section className="page-head container">
        <span className="eyebrow">Authenticity check</span>
        <h1>Verify your batch</h1>
        <p>
          Counterfeit Ayurvedic products are a real problem. Our answer is complete transparency: every batch we make
          has a public laboratory certificate.
        </p>
      </section>
      <section className="container" style={{ paddingBottom: 90 }}>
        <VerifyBox key={code} initialCode={code} />
      </section>
    </>
  );
}
