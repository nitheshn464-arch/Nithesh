import { Heart, Repeat2, Star } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { toast } from "sonner";
import type { Product } from "@/lib/products";
import { useWishlist, useCompare } from "@/hooks/useLocalList";
import { amazonSearchUrl, flipkartSearchUrl, openExternal } from "@/lib/marketplace";

export function ProductCard({ product }: { product: Product }) {
  const wishlist = useWishlist();
  const compare = useCompare();
  const query = `${product.brand} ${product.name}`;

  return (
    <article className="min-w-[280px] md:min-w-[360px] group flex flex-col">
      <Link
        to="/product/$id"
        params={{ id: product.id }}
        className="relative aspect-[4/5] overflow-hidden bg-surface block"
      >
        <img
          src={product.image}
          alt={`${product.brand} ${product.name}`}
          loading="lazy"
          width={800}
          height={1000}
          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
        />
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={(e) => {
              e.preventDefault();
              const added = wishlist.toggle(product.id);
              toast[added ? "success" : "message"](
                added ? "Added to wishlist" : "Removed from wishlist",
              );
            }}
            aria-label="Add to wishlist"
            className={`size-9 grid place-items-center backdrop-blur-sm border transition-colors ${
              wishlist.has(product.id)
                ? "bg-gold text-obsidian border-gold"
                : "bg-background/80 border-hairline hover:bg-gold hover:text-obsidian hover:border-gold"
            }`}
          >
            <Heart className={`h-3.5 w-3.5 ${wishlist.has(product.id) ? "fill-current" : ""}`} />
          </button>
          <button
            onClick={(e) => {
              e.preventDefault();
              const added = compare.toggle(product.id);
              toast[added ? "success" : "message"](
                added ? "Added to compare" : "Removed from compare",
              );
            }}
            aria-label="Compare"
            className={`size-9 grid place-items-center backdrop-blur-sm border transition-colors ${
              compare.has(product.id)
                ? "bg-gold text-obsidian border-gold"
                : "bg-background/80 border-hairline hover:bg-gold hover:text-obsidian hover:border-gold"
            }`}
          >
            <Repeat2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </Link>
      <div className="pt-5 space-y-3">
        <div className="flex justify-between items-baseline">
          <span className="text-[10px] tracking-luxe uppercase text-gold">{product.brand}</span>
          <span className="font-serif text-base text-foreground/80">{product.price}</span>
        </div>
        <Link to="/product/$id" params={{ id: product.id }}>
          <h3 className="font-serif text-xl hover:text-gold transition-colors">{product.name}</h3>
        </Link>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-0.5">
            {[0, 1, 2, 3, 4].map((i) => (
              <Star
                key={i}
                className={`h-2.5 w-2.5 ${
                  i < Math.floor(product.rating) ? "fill-gold text-gold" : "text-foreground/20"
                }`}
              />
            ))}
          </div>
          <span className="text-[10px] tracking-luxe uppercase text-foreground/40">
            {product.rating.toFixed(1)}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2 pt-2">
          <button
            onClick={() => openExternal(amazonSearchUrl(query))}
            className="bg-ivory text-obsidian py-2.5 text-[9px] tracking-luxe uppercase font-semibold text-center hover:bg-gold transition-colors"
          >
            Amazon
          </button>
          <button
            onClick={() => openExternal(flipkartSearchUrl(query))}
            className="border border-hairline py-2.5 text-[9px] tracking-luxe uppercase font-semibold text-center hover:border-gold hover:text-gold transition-colors"
          >
            Flipkart
          </button>
        </div>
      </div>
    </article>
  );
}
