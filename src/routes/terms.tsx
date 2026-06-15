import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";

export const Route = createFileRoute("/terms")({
  head: () => ({ meta: [{ title: "Terms & Conditions — NKART" }] }),
  component: () => (
    <PageShell>
      <article className="max-w-3xl mx-auto px-6 py-24 space-y-6 text-foreground/70 leading-relaxed">
        <span className="text-[10px] tracking-luxe uppercase text-gold">Legal</span>
        <h1 className="font-serif text-5xl text-foreground">Terms & Conditions</h1>
        <p>NKART provides editorial curation and links to third-party marketplaces. Prices, availability and product details are owned by the marketplace listing.</p>
        <p>By using NKART you agree that all transactions, returns and disputes are between you and the marketplace (Amazon, Flipkart, etc.).</p>
        <p>Curated content, copy and visual design © 2026 NKART Discovery Lab. All rights reserved.</p>
      </article>
    </PageShell>
  ),
});
