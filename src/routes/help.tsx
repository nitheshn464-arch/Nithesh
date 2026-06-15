import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";

export const Route = createFileRoute("/help")({
  head: () => ({ meta: [{ title: "Help Center — NKART" }] }),
  component: () => (
    <PageShell>
      <section className="max-w-3xl mx-auto px-6 py-24 space-y-10">
        <div>
          <span className="text-[10px] tracking-luxe uppercase text-gold">Support</span>
          <h1 className="font-serif text-5xl mt-3">Help Center</h1>
        </div>
        <div className="grid sm:grid-cols-2 gap-6">
          <Link to="/faq" className="border border-hairline p-8 hover:border-gold transition-colors">
            <h2 className="font-serif text-2xl mb-2">FAQ</h2>
            <p className="text-sm text-foreground/60">Common answers about discovery, payment and shipping.</p>
          </Link>
          <Link to="/contact" className="border border-hairline p-8 hover:border-gold transition-colors">
            <h2 className="font-serif text-2xl mb-2">Contact</h2>
            <p className="text-sm text-foreground/60">Reach the curator directly for anything else.</p>
          </Link>
          <Link to="/wishlist" className="border border-hairline p-8 hover:border-gold transition-colors">
            <h2 className="font-serif text-2xl mb-2">Wishlist</h2>
            <p className="text-sm text-foreground/60">Pieces you've saved for later.</p>
          </Link>
          <Link to="/compare" className="border border-hairline p-8 hover:border-gold transition-colors">
            <h2 className="font-serif text-2xl mb-2">Compare</h2>
            <p className="text-sm text-foreground/60">Side-by-side comparisons across brands.</p>
          </Link>
        </div>
      </section>
    </PageShell>
  ),
});
