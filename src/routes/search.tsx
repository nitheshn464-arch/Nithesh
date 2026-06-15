import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { PageShell } from "@/components/PageShell";
import { ProductCard } from "@/components/ProductCard";
import { searchProducts } from "@/lib/products";
import { amazonSearchUrl, flipkartSearchUrl } from "@/lib/marketplace";

const searchSchema = z.object({ q: z.string().optional().default("") });

export const Route = createFileRoute("/search")({
  validateSearch: searchSchema,
  head: () => ({ meta: [{ title: "Search — NKART" }] }),
  component: SearchPage,
});

function SearchPage() {
  const { q } = Route.useSearch();
  const results = searchProducts(q);
  return (
    <PageShell>
      <section className="max-w-7xl mx-auto px-6 py-20">
        <span className="text-[10px] tracking-luxe uppercase text-gold">Search</span>
        <h1 className="font-serif text-4xl md:text-5xl mt-3 mb-2">
          Results for <span className="italic text-gold-soft">"{q || "…"}"</span>
        </h1>
        <p className="text-foreground/50 text-sm mb-10">
          {results.length} curated match{results.length === 1 ? "" : "es"} · also try{" "}
          <a href={amazonSearchUrl(q)} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">Amazon</a>{" "}
          ·{" "}
          <a href={flipkartSearchUrl(q)} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">Flipkart</a>
        </p>
        {results.length === 0 ? (
          <div className="border border-hairline p-16 text-center">
            <p className="text-foreground/50 mb-6">Nothing in our curated edit matches that yet.</p>
            <Link to="/categories" className="text-[10px] tracking-luxe uppercase border border-gold text-gold px-6 py-3 hover:bg-gold hover:text-obsidian">
              Browse Categories
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
            {results.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>
    </PageShell>
  );
}
