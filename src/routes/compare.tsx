import { createFileRoute, Link } from "@tanstack/react-router";
import { X } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { useCompare } from "@/hooks/useLocalList";
import { PRODUCTS } from "@/lib/products";
import { amazonSearchUrl, flipkartSearchUrl, openExternal } from "@/lib/marketplace";

export const Route = createFileRoute("/compare")({
  head: () => ({ meta: [{ title: "Compare — NKART" }] }),
  component: ComparePage,
});

function ComparePage() {
  const compare = useCompare();
  const items = PRODUCTS.filter((p) => compare.has(p.id));
  return (
    <PageShell>
      <section className="max-w-7xl mx-auto px-6 py-20">
        <span className="text-[10px] tracking-luxe uppercase text-gold">Side by Side</span>
        <h1 className="font-serif text-5xl md:text-6xl mt-3 mb-12">Compare</h1>
        {items.length === 0 ? (
          <div className="text-center py-32 border border-hairline">
            <p className="text-foreground/50 mb-6">Add items to compare from any product.</p>
            <Link to="/categories" className="text-[10px] tracking-luxe uppercase border border-gold text-gold px-6 py-3 hover:bg-gold hover:text-obsidian">
              Browse
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <div className="grid gap-px bg-hairline" style={{ gridTemplateColumns: `repeat(${items.length}, minmax(240px, 1fr))` }}>
              {items.map((p) => {
                const q = `${p.brand} ${p.name}`;
                return (
                  <div key={p.id} className="bg-background p-6 space-y-4">
                    <div className="flex justify-between items-start">
                      <span className="text-[10px] tracking-luxe uppercase text-gold">{p.brand}</span>
                      <button onClick={() => compare.remove(p.id)} aria-label="Remove">
                        <X className="h-3.5 w-3.5 text-foreground/40 hover:text-gold" />
                      </button>
                    </div>
                    <img src={p.image} alt={p.name} className="w-full aspect-[4/5] object-cover bg-surface" />
                    <h3 className="font-serif text-lg">{p.name}</h3>
                    <div className="font-serif text-xl text-gold">{p.price}</div>
                    <div className="text-[10px] tracking-luxe uppercase text-foreground/50">
                      Rating · {p.rating.toFixed(1)} / 5
                    </div>
                    <div className="text-[10px] tracking-luxe uppercase text-foreground/50">
                      Category · {p.category}
                    </div>
                    <div className="grid grid-cols-2 gap-2 pt-2">
                      <button onClick={() => openExternal(amazonSearchUrl(q))} className="bg-ivory text-obsidian py-2 text-[9px] tracking-luxe uppercase font-semibold">Amazon</button>
                      <button onClick={() => openExternal(flipkartSearchUrl(q))} className="border border-hairline py-2 text-[9px] tracking-luxe uppercase font-semibold hover:border-gold hover:text-gold">Flipkart</button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>
    </PageShell>
  );
}
