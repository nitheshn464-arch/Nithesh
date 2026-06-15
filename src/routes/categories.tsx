import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { CATEGORIES, productsByCategory } from "@/lib/products";

export const Route = createFileRoute("/categories")({
  head: () => ({ meta: [{ title: "All Categories — NKART" }] }),
  component: CategoriesPage,
});

function CategoriesPage() {
  return (
    <PageShell>
      <section className="max-w-7xl mx-auto px-6 py-20">
        <span className="text-[10px] tracking-luxe uppercase text-gold">Browse</span>
        <h1 className="font-serif text-5xl md:text-6xl mt-3 mb-12">All Categories</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-hairline">
          {CATEGORIES.map((c) => {
            const count = productsByCategory(c.slug).length;
            return (
              <Link
                key={c.slug}
                to="/category/$slug"
                params={{ slug: c.slug }}
                className="bg-background p-10 hover:bg-surface transition-colors flex flex-col gap-4 aspect-[5/3]"
              >
                <span className="text-[10px] tracking-luxe uppercase text-gold">{c.tag}</span>
                <h2 className="font-serif text-4xl flex-1">{c.name}</h2>
                <span className="text-[10px] tracking-luxe uppercase text-foreground/40">
                  {count} curated piece{count === 1 ? "" : "s"}
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </PageShell>
  );
}
