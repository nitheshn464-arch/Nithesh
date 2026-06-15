import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";

export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [{ title: "Privacy Policy — NKART" }] }),
  component: () => (
    <PageShell>
      <article className="max-w-3xl mx-auto px-6 py-24 space-y-6 text-foreground/70 leading-relaxed">
        <span className="text-[10px] tracking-luxe uppercase text-gold">Legal</span>
        <h1 className="font-serif text-5xl text-foreground">Privacy Policy</h1>
        <p>NKART respects your privacy. We collect only what's needed to run the discovery layer — your wishlist and compare lists are stored locally in your browser by default.</p>
        <p>When you click "Buy on Amazon" or "Buy on Flipkart", you're handed off to those marketplaces, which apply their own privacy policies.</p>
        <p>We never sell personal data. For any questions, email nitheshn464@gmail.com.</p>
      </article>
    </PageShell>
  ),
});
