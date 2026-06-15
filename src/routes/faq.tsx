import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";

const FAQ = [
  { q: "Does NKART sell products directly?", a: "No. NKART is a discovery layer. We surface curated pieces and link you to Amazon or Flipkart to complete the purchase." },
  { q: "How are products curated?", a: "Hand-picked for brand integrity, craftsmanship, and taste — never algorithmic filler." },
  { q: "Do you handle payments or shipping?", a: "All payment, shipping, returns and customer service are handled by the marketplace you buy from." },
  { q: "How does the AI Stylist work?", a: "Describe a mood or occasion and we parse our curated edit to surface only what fits." },
  { q: "Can brands request to be featured?", a: "Yes — write to nitheshn464@gmail.com with your brand and collection details." },
];

export const Route = createFileRoute("/faq")({
  head: () => ({ meta: [{ title: "FAQ — NKART" }] }),
  component: () => (
    <PageShell>
      <section className="max-w-3xl mx-auto px-6 py-24">
        <span className="text-[10px] tracking-luxe uppercase text-gold">Help</span>
        <h1 className="font-serif text-5xl mt-3 mb-12">Frequently Asked.</h1>
        <div className="divide-y divide-hairline border-y border-hairline">
          {FAQ.map((f) => (
            <details key={f.q} className="py-6 group">
              <summary className="font-serif text-xl cursor-pointer flex justify-between items-center">
                {f.q}
                <span className="text-gold text-sm group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="mt-4 text-foreground/60 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </PageShell>
  ),
});
