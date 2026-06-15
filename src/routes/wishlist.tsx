import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { ProductCard } from "@/components/ProductCard";
import { useWishlist } from "@/hooks/useLocalList";
import { PRODUCTS } from "@/lib/products";

export const Route = createFileRoute("/wishlist")({
  head: () => ({ meta: [{ title: "Your Wishlist — NKART" }] }),
  component: WishlistPage,
});

function WishlistPage() {
  const wishlist = useWishlist();
  const items = PRODUCTS.filter((p) => wishlist.has(p.id));
  return (
    <PageShell>
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex justify-between items-end mb-12">
          <div>
            <span className="text-[10px] tracking-luxe uppercase text-gold">Saved</span>
            <h1 className="font-serif text-5xl md:text-6xl mt-3">Wishlist</h1>
          </div>
          {items.length > 0 && (
            <button
              onClick={() => wishlist.clear()}
              className="text-[10px] tracking-luxe uppercase border border-hairline px-4 py-2 hover:border-gold hover:text-gold"
            >
              Clear all
            </button>
          )}
        </div>
        {items.length === 0 ? (
          <div className="text-center py-32 border border-hairline">
            <p className="text-foreground/50 mb-6">Your wishlist is empty.</p>
            <Link to="/categories" className="text-[10px] tracking-luxe uppercase border border-gold text-gold px-6 py-3 hover:bg-gold hover:text-obsidian transition-colors">
              Discover Pieces
            </Link>
          </div>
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
