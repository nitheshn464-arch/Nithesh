import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart, Repeat2, Star } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { ProductCard } from "@/components/ProductCard";
import { CATEGORIES, PRODUCTS } from "@/lib/products";
import { amazonSearchUrl, flipkartSearchUrl, openExternal } from "@/lib/marketplace";
import { useWishlist, useCompare } from "@/hooks/useLocalList";
import { toast } from "sonner";
import heroWatch from "@/assets/hero-watch.jpg";
import featuredSunglasses from "@/assets/featured-sunglasses.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NKART — The Luxury Fashion Discovery Layer" },
      {
        name: "description",
        content:
          "A curated discovery layer for premium fashion. Browse Nike, Adidas, Ray-Ban, Fossil, Calvin Klein and more — buy directly on Amazon or Flipkart.",
      },
    ],
  }),
  component: Home,
});

const BRANDS = ["NIKE", "ADIDAS", "LEVI'S", "TOMMY HILFIGER", "CALVIN KLEIN", "RAY-BAN", "FOSSIL", "TITAN", "PUMA"];

function Home() {
  const featured = PRODUCTS.find((p) => p.id === "rayban-aviator-obsidian")!;
  const wishlist = useWishlist();
  const compare = useCompare();

  return (
    <PageShell>
      {/* HERO */}
      <section className="relative h-[88vh] flex flex-col justify-end pb-24 overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroWatch} alt="Luxury gold mechanical watch on obsidian marble" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/70 to-obsidian/20" />
          <div className="absolute inset-0 bg-gradient-to-r from-obsidian/80 via-transparent to-transparent" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 w-full animate-fade-up">
          <span className="text-[10px] tracking-luxe uppercase text-gold mb-6 block">
            Exhibition No. 04 — Spring / Summer
          </span>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[0.95] max-w-[18ch] mb-8 text-balance">
            The Quiet <span className="italic text-gold-soft">Statement.</span>
          </h1>
          <p className="text-base md:text-lg text-foreground/60 max-w-xl mb-10 leading-relaxed">
            Curated excellence from the world's most enduring houses — discovered through a single
            lens, delivered through the marketplaces you already trust.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/categories"
              className="bg-gold text-obsidian px-10 py-4 text-[11px] tracking-luxe uppercase font-medium hover:bg-gold-soft transition-colors"
            >
              Explore Collection
            </Link>
            <Link
              to="/search"
              search={{ q: "luxury" }}
              className="border border-hairline text-foreground px-10 py-4 text-[11px] tracking-luxe uppercase hover:border-gold hover:text-gold transition-colors"
            >
              Smart Search
            </Link>
          </div>
        </div>
      </section>

      {/* BRAND STRIP */}
      <section className="border-y border-hairline">
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-wrap justify-center md:justify-between items-center gap-x-10 gap-y-4 opacity-60">
          {BRANDS.map((b) => (
            <Link
              key={b}
              to="/search"
              search={{ q: b }}
              className="text-[11px] tracking-luxe text-foreground hover:text-gold transition-colors"
            >
              {b}
            </Link>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="flex justify-between items-end mb-14">
          <div>
            <span className="text-[10px] tracking-luxe uppercase text-gold">The Edit</span>
            <h2 className="font-serif text-4xl md:text-5xl mt-3">Curated Categories</h2>
          </div>
          <Link to="/categories" className="text-[10px] tracking-luxe uppercase border-b border-gold pb-1 text-foreground/80 hover:text-gold">
            View All
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-px bg-hairline">
          {CATEGORIES.map((c) => (
            <Link
              key={c.slug}
              to="/category/$slug"
              params={{ slug: c.slug }}
              className="group bg-background aspect-[4/5] flex flex-col justify-between p-6 hover:bg-surface transition-colors"
            >
              <span className="text-[10px] tracking-luxe uppercase text-foreground/40 group-hover:text-gold transition-colors">
                {c.tag}
              </span>
              <h3 className="font-serif text-2xl md:text-3xl">{c.name}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* TRENDING */}
      <section className="py-24 border-t border-hairline">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-end mb-12">
          <div>
            <span className="text-[10px] tracking-luxe uppercase text-gold">Seasonal</span>
            <h2 className="font-serif text-4xl md:text-5xl mt-3">Trending Artifacts</h2>
          </div>
          <Link to="/categories" className="text-[10px] tracking-luxe uppercase border-b border-gold pb-1 text-foreground/80 hover:text-gold">
            View All
          </Link>
        </div>
        <div className="flex gap-6 px-6 max-w-7xl mx-auto overflow-x-auto no-scrollbar pb-4">
          {PRODUCTS.slice(0, 4).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* FEATURED */}
      <section className="py-28 bg-surface border-y border-hairline">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-7">
            <img src={featuredSunglasses} alt="Ray-Ban gold aviator sunglasses" loading="lazy" className="w-full aspect-[1.1/1] object-cover" />
          </div>
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="text-[10px] tracking-luxe uppercase text-gold">New Arrival</span>
              <h2 className="font-serif text-4xl md:text-5xl mt-3 leading-tight">
                Ray-Ban Aviator <span className="italic text-gold-soft">Obsidian Edition</span>
              </h2>
            </div>
            <p className="text-foreground/60 leading-relaxed max-w-md">
              Polarized black lenses set within a hand-polished gold frame. A limited discovery for
              the discerning eye — sourced through trusted marketplaces.
            </p>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className={`h-3 w-3 ${i < 4 ? "fill-gold text-gold" : "text-foreground/20"}`} />
                ))}
              </div>
              <span className="text-[10px] tracking-luxe uppercase text-foreground/40">4.8 / 5 — 2,431 reviews</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => openExternal(amazonSearchUrl(`${featured.brand} ${featured.name}`))}
                className="bg-ivory text-obsidian py-4 text-[10px] tracking-luxe uppercase font-semibold hover:bg-gold transition-colors"
              >
                Buy on Amazon
              </button>
              <button
                onClick={() => openExternal(flipkartSearchUrl(`${featured.brand} ${featured.name}`))}
                className="bg-surface text-foreground border border-hairline py-4 text-[10px] tracking-luxe uppercase font-semibold hover:border-gold hover:text-gold transition-colors"
              >
                Buy on Flipkart
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => {
                  const added = wishlist.toggle(featured.id);
                  toast.success(added ? "Added to wishlist" : "Removed from wishlist");
                }}
                className={`border py-3 text-[10px] tracking-luxe uppercase hover:text-gold hover:border-gold transition-colors flex items-center justify-center gap-2 ${
                  wishlist.has(featured.id) ? "border-gold text-gold" : "border-hairline text-foreground/70"
                }`}
              >
                <Heart className={`h-3 w-3 ${wishlist.has(featured.id) ? "fill-current" : ""}`} />
                {wishlist.has(featured.id) ? "Saved" : "Wishlist"}
              </button>
              <button
                onClick={() => {
                  const added = compare.toggle(featured.id);
                  toast.success(added ? "Added to compare" : "Removed from compare");
                }}
                className={`border py-3 text-[10px] tracking-luxe uppercase hover:text-gold hover:border-gold transition-colors flex items-center justify-center gap-2 ${
                  compare.has(featured.id) ? "border-gold text-gold" : "border-hairline text-foreground/70"
                }`}
              >
                <Repeat2 className="h-3 w-3" /> Compare
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* AI STYLIST */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-surface border border-hairline p-12 md:p-20 flex flex-col md:flex-row justify-between items-start md:items-center gap-12">
            <div className="max-w-2xl">
              <span className="text-[10px] tracking-luxe uppercase text-gold mb-4 block">
                Intelligent Curation
              </span>
              <h3 className="font-serif text-3xl md:text-5xl leading-tight mb-6">
                An artificial lens for your <span className="italic">personal aesthetic.</span>
              </h3>
              <p className="text-foreground/60 max-w-md leading-relaxed">
                Describe a mood, an occasion, a silhouette. Our AI parses curated listings across
                Amazon and Flipkart to surface only what belongs in your wardrobe.
              </p>
            </div>
            <Link
              to="/search"
              search={{ q: "evening minimalist" }}
              className="bg-gold text-obsidian px-10 py-4 text-[11px] tracking-luxe uppercase font-medium hover:bg-gold-soft transition-colors whitespace-nowrap"
            >
              Consult Stylist
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
