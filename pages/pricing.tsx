import { PricingTable } from "@clerk/nextjs";

import { Header } from "../components";

export default function Pricing() {
  return (
    <>
      <Header page="pricing" />

      <main className="min-h-screen pt-28 pb-32 px-6 max-w-7xl mx-auto">
        <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "2rem" }}>
          <section className="mb-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
              <div className="max-w-2xl">
                <span className="label-md uppercase tracking-[0.2em] text-primary-fixed-dim font-label text-xs mb-4 block">PLANS</span>
                <h2 className="text-5xl md:text-7xl font-headline font-bold tracking-tighter leading-none text-white">CHOOSE YOUR PLAN</h2>
              </div>
            </div>
          </section>

          <PricingTable
            newSubscriptionRedirectUrl="/gallery"
            checkoutProps={{ appearance: { variables: { fontWeight: { bold: 700 } } } }}
          />
        </div>
      </main>
    </>
  );
}