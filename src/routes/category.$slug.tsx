import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { ProductCard } from "@/components/ProductCard";
import { CATEGORIES, productsByCategory, type CategorySlug } from "@/lib/products";

export const Route = createFileRoute("/category/$slug")({
  loader: ({ params }) => {
    const meta = CATEGORIES.find((c) => c.slug === params.slug);
    if (!meta) throw notFound();
    return { meta };
  },
  notFoundComponent: () => (
    <PageShell>
      <div className="max-w-7xl mx-auto px-6 py-32 text-center">
        <h1 className="font-serif text-4xl mb-4">Category not found</h1>
        <Link to="/categories" className="text-gold text-[10px] tracking-luxe uppercase">
          Browse all categories
        </Link>
      </div>
    </PageShell>
  ),
  errorComponent: ({ error }) => (
    <PageShell>
      <div className="max-w-7xl mx-auto px-6 py-32 text-center text-foreground/60">
        {error.message}
      </div>
    </PageShell>
  ),
  component: CategoryPage,
});

function CategoryPage() {
  const { slug } = Route.useParams();
  const { meta } = Route.useLoaderData();
  const items = productsByCategory(slug as CategorySlug);
  return (
    <PageShell>
      <section className="max-w-7xl mx-auto px-6 py-20">
        <Link to="/categories" className="text-[10px] tracking-luxe uppercase text-foreground/40 hover:text-gold">
          ← All Categories
        </Link>
        <span className="text-[10px] tracking-luxe uppercase text-gold mt-6 block">{meta.tag}</span>
        <h1 className="font-serif text-5xl md:text-6xl mt-3 mb-12">{meta.name}</h1>
        {items.length === 0 ? (
          <p className="text-foreground/50 text-sm">No artifacts yet. Check back soon.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
            {items.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>
    </PageShell>
  );
}
