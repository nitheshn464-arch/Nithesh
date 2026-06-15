import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "About — NKART" }] }),
  component: () => (
    <PageShell>
      <article className="max-w-3xl mx-auto px-6 py-24 space-y-6">
        <span className="text-[10px] tracking-luxe uppercase text-gold">About</span>
        <h1 className="font-serif text-5xl">A discovery layer, not a store.</h1>
        <p className="text-foreground/60 leading-relaxed">
          NKART is a curated lens onto premium fashion. We don't hold inventory. We surface the
          most considered pieces from Amazon, Flipkart and other trusted marketplaces — so you
          spend less time scrolling and more time wearing what matters.
        </p>
        <p className="text-foreground/60 leading-relaxed">
          Every artifact in our edit is hand-picked for craftsmanship, brand integrity and quiet
          taste. From Ray-Ban to Calvin Klein, Adidas Originals to Fossil — what you find here is
          worth keeping.
        </p>
      </article>
    </PageShell>
  ),
});
