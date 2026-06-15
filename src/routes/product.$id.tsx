import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Heart, Repeat2, Star } from "lucide-react";
import { toast } from "sonner";
import { PageShell } from "@/components/PageShell";
import { getProduct } from "@/lib/products";
import { amazonSearchUrl, flipkartSearchUrl, openExternal } from "@/lib/marketplace";
import { useWishlist, useCompare } from "@/hooks/useLocalList";

export const Route = createFileRoute("/product/$id")({
  loader: ({ params }) => {
    const product = getProduct(params.id);
    if (!product) throw notFound();
    return { product };
  },
  notFoundComponent: () => (
    <PageShell>
      <div className="max-w-7xl mx-auto px-6 py-32 text-center">
        <h1 className="font-serif text-4xl mb-4">Product not found</h1>
        <Link to="/" className="text-gold text-[10px] tracking-luxe uppercase">Back home</Link>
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
  component: ProductPage,
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  const wishlist = useWishlist();
  const compare = useCompare();
  const query = `${product.brand} ${product.name}`;

  return (
    <PageShell>
      <section className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-12 gap-16">
        <div className="lg:col-span-7">
          <img src={product.image} alt={`${product.brand} ${product.name}`} className="w-full aspect-[4/5] object-cover bg-surface" />
        </div>
        <div className="lg:col-span-5 space-y-8">
          <Link to="/category/$slug" params={{ slug: product.category }} className="text-[10px] tracking-luxe uppercase text-gold">
            {product.category}
          </Link>
          <h1 className="font-serif text-4xl md:text-5xl leading-tight">{product.name}</h1>
          <p className="text-foreground/60">{product.brand}</p>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className={`h-3 w-3 ${i < Math.floor(product.rating) ? "fill-gold text-gold" : "text-foreground/20"}`} />
              ))}
            </div>
            <span className="text-[10px] tracking-luxe uppercase text-foreground/40">
              {product.rating.toFixed(1)} / 5
            </span>
          </div>
          <div className="font-serif text-3xl">{product.price}</div>
          <p className="text-foreground/60 leading-relaxed">
            Sourced through trusted marketplaces. Tap below to buy on Amazon or Flipkart — pricing,
            availability, and shipping are managed by the marketplace.
          </p>
          <div className="grid grid-cols-2 gap-3">
            <button onClick={() => openExternal(amazonSearchUrl(query))} className="bg-ivory text-obsidian py-4 text-[10px] tracking-luxe uppercase font-semibold hover:bg-gold transition-colors">
              Buy on Amazon
            </button>
            <button onClick={() => openExternal(flipkartSearchUrl(query))} className="border border-hairline py-4 text-[10px] tracking-luxe uppercase font-semibold hover:border-gold hover:text-gold transition-colors">
              Buy on Flipkart
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => {
                const a = wishlist.toggle(product.id);
                toast.success(a ? "Added to wishlist" : "Removed from wishlist");
              }}
              className={`border py-3 text-[10px] tracking-luxe uppercase flex items-center justify-center gap-2 transition-colors ${
                wishlist.has(product.id) ? "border-gold text-gold" : "border-hairline text-foreground/70 hover:border-gold hover:text-gold"
              }`}
            >
              <Heart className={`h-3 w-3 ${wishlist.has(product.id) ? "fill-current" : ""}`} />
              {wishlist.has(product.id) ? "Saved" : "Wishlist"}
            </button>
            <button
              onClick={() => {
                const a = compare.toggle(product.id);
                toast.success(a ? "Added to compare" : "Removed from compare");
              }}
              className={`border py-3 text-[10px] tracking-luxe uppercase flex items-center justify-center gap-2 transition-colors ${
                compare.has(product.id) ? "border-gold text-gold" : "border-hairline text-foreground/70 hover:border-gold hover:text-gold"
              }`}
            >
              <Repeat2 className="h-3 w-3" /> Compare
            </button>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
