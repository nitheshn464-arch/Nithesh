import { createFileRoute } from "@tanstack/react-router";
import { Heart, Repeat2, Star } from "lucide-react";
import heroWatch from "@/assets/hero-watch.jpg";
import productBag from "@/assets/product-bag.jpg";
import productWatch from "@/assets/product-watch.jpg";
import productSneaker from "@/assets/product-sneaker.jpg";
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
      { property: "og:title", content: "NKART — The Luxury Fashion Discovery Layer" },
      {
        property: "og:description",
        content:
          "Curated excellence from the world's most enduring houses, discovered through a lens of absolute precision.",
      },
    ],
  }),
  component: Home,
});

const NAV = [
  { label: "Categories", href: "#categories" },
  { label: "Trending", href: "#trending" },
  { label: "AI Stylist", href: "#ai" },
  { label: "Wishlist", href: "#wishlist" },
  { label: "Compare", href: "#compare" },
];

const BRANDS = [
  "NIKE",
  "ADIDAS",
  "LEVI'S",
  "TOMMY HILFIGER",
  "CALVIN KLEIN",
  "RAY-BAN",
  "FOSSIL",
  "TITAN",
  "PUMA",
];

const CATEGORIES = [
  { name: "Footwear", tag: "The Sole Collection" },
  { name: "Timepieces", tag: "Precision & Legacy" },
  { name: "Eyewear", tag: "Modern Optics" },
  { name: "Leather", tag: "Heritage & Craft" },
  { name: "Jewelry", tag: "Quiet Statements" },
  { name: "Apparel", tag: "Considered Cuts" },
];

const TRENDING = [
  {
    image: productBag,
    brand: "Calvin Klein",
    name: "Minimalist Sculptural Tote",
    price: "₹34,500",
    rating: 4.8,
  },
  {
    image: productWatch,
    brand: "Fossil",
    name: "Chronograph IV Gold",
    price: "₹28,900",
    rating: 4.7,
  },
  {
    image: productSneaker,
    brand: "Adidas Originals",
    name: "Stan Smith Lux",
    price: "₹14,200",
    rating: 4.9,
  },
];

function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      {/* NAV */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-hairline">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="/" className="text-2xl font-serif tracking-tight">
            NKART
          </a>
          <div className="hidden md:flex items-center gap-10 text-xs text-foreground/70">
            {NAV.map((n) => (
              <a key={n.label} href={n.href} className="hover:text-gold transition-colors">
                {n.label}
              </a>
            ))}
          </div>
          <button className="text-[10px] tracking-luxe uppercase border border-hairline px-4 py-2 hover:bg-gold hover:text-obsidian hover:border-gold transition-all">
            Sign In
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative h-[92vh] flex flex-col justify-end pb-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroWatch}
            alt="Luxury gold mechanical watch on obsidian marble"
            width={1920}
            height={1280}
            className="w-full h-full object-cover"
          />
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
            <a
              href="#trending"
              className="bg-gold text-obsidian px-10 py-4 text-[11px] tracking-luxe uppercase font-medium hover:bg-gold-soft transition-colors"
            >
              Explore Collection
            </a>
            <a
              href="#ai"
              className="border border-hairline text-foreground px-10 py-4 text-[11px] tracking-luxe uppercase hover:border-gold hover:text-gold transition-colors"
            >
              AI Stylist
            </a>
          </div>
        </div>
      </section>

      {/* BRAND STRIP */}
      <section className="border-y border-hairline">
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-wrap justify-center md:justify-between items-center gap-x-10 gap-y-4 opacity-50">
          {BRANDS.map((b) => (
            <span
              key={b}
              className="text-[11px] tracking-luxe text-foreground hover:text-gold transition-colors cursor-default"
            >
              {b}
            </span>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section id="categories" className="max-w-7xl mx-auto px-6 py-28">
        <div className="flex justify-between items-end mb-14">
          <div>
            <span className="text-[10px] tracking-luxe uppercase text-gold">The Edit</span>
            <h2 className="font-serif text-4xl md:text-5xl mt-3">Curated Categories</h2>
          </div>
          <a
            href="#categories"
            className="text-[10px] tracking-luxe uppercase border-b border-gold pb-1 text-foreground/80 hover:text-gold"
          >
            View All
          </a>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-px bg-hairline">
          {CATEGORIES.map((c) => (
            <a
              key={c.name}
              href="#categories"
              className="group bg-background aspect-[4/5] flex flex-col justify-between p-6 hover:bg-surface transition-colors"
            >
              <span className="text-[10px] tracking-luxe uppercase text-foreground/40 group-hover:text-gold transition-colors">
                {c.tag}
              </span>
              <h3 className="font-serif text-2xl md:text-3xl">{c.name}</h3>
            </a>
          ))}
        </div>
      </section>

      {/* TRENDING RAIL */}
      <section id="trending" className="py-24 border-t border-hairline">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-end mb-12">
          <div>
            <span className="text-[10px] tracking-luxe uppercase text-gold">Seasonal</span>
            <h2 className="font-serif text-4xl md:text-5xl mt-3">Trending Artifacts</h2>
          </div>
          <a
            href="#trending"
            className="text-[10px] tracking-luxe uppercase border-b border-gold pb-1 text-foreground/80 hover:text-gold"
          >
            View All
          </a>
        </div>
        <div className="flex gap-6 px-6 max-w-7xl mx-auto overflow-x-auto no-scrollbar pb-4">
          {TRENDING.map((p) => (
            <ProductCard key={p.name} product={p} />
          ))}
        </div>
      </section>

      {/* FEATURED OBJECT */}
      <section className="py-32 bg-surface border-y border-hairline">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-7">
            <img
              src={featuredSunglasses}
              alt="Ray-Ban gold aviator sunglasses with polarized lenses"
              loading="lazy"
              width={1200}
              height={1400}
              className="w-full aspect-[1.1/1] object-cover"
            />
          </div>
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="text-[10px] tracking-luxe uppercase text-gold">New Arrival</span>
              <h2 className="font-serif text-4xl md:text-5xl mt-3 leading-tight">
                Ray-Ban Aviator <span className="italic text-gold-soft">Obsidian Edition</span>
              </h2>
            </div>
            <p className="text-foreground/60 leading-relaxed max-w-md">
              Polarized black lenses set within a hand-polished gold frame. A limited discovery
              for the discerning eye — sourced through trusted marketplaces.
            </p>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star
                    key={i}
                    className={`h-3 w-3 ${i < 4 ? "fill-gold text-gold" : "text-foreground/20"}`}
                  />
                ))}
              </div>
              <span className="text-[10px] tracking-luxe uppercase text-foreground/40">
                4.8 / 5 — 2,431 reviews
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <a
                href="#amazon"
                className="bg-ivory text-obsidian py-4 text-[10px] tracking-luxe uppercase font-semibold text-center hover:bg-gold transition-colors"
              >
                Buy on Amazon
              </a>
              <a
                href="#flipkart"
                className="bg-surface text-foreground border border-hairline py-4 text-[10px] tracking-luxe uppercase font-semibold text-center hover:border-gold hover:text-gold transition-colors"
              >
                Buy on Flipkart
              </a>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button className="border border-hairline py-3 text-[10px] tracking-luxe uppercase text-foreground/70 hover:text-gold hover:border-gold transition-colors flex items-center justify-center gap-2">
                <Heart className="h-3 w-3" /> Wishlist
              </button>
              <button className="border border-hairline py-3 text-[10px] tracking-luxe uppercase text-foreground/70 hover:text-gold hover:border-gold transition-colors flex items-center justify-center gap-2">
                <Repeat2 className="h-3 w-3" /> Compare
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* AI STYLIST */}
      <section id="ai" className="py-28">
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
                Describe a mood, an occasion, a silhouette. Our AI parses thousands of curated
                listings across Amazon and Flipkart to surface only what belongs in your wardrobe.
              </p>
            </div>
            <button className="bg-gold text-obsidian px-10 py-4 text-[11px] tracking-luxe uppercase font-medium hover:bg-gold-soft transition-colors whitespace-nowrap">
              Consult Stylist
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-hairline pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2 md:col-span-1 space-y-5">
              <div className="text-2xl font-serif">NKART</div>
              <p className="text-xs text-foreground/40 leading-relaxed max-w-[28ch]">
                The discovery layer for global luxury fashion. Sourced with intent, delivered with
                trust.
              </p>
            </div>
            <FooterCol
              title="Discover"
              links={["Categories", "Trending", "New Arrivals", "Premium Brands"]}
            />
            <FooterCol title="Company" links={["About Us", "Contact", "AI Stylist", "Help Center"]} />
            <FooterCol
              title="Legal"
              links={["Privacy Policy", "Terms & Conditions", "FAQ", "Affiliate Disclosure"]}
            />
          </div>
          <div className="pt-8 border-t border-hairline flex flex-col md:flex-row justify-between items-center gap-4">
            <span className="text-[10px] tracking-luxe uppercase text-foreground/30">
              © 2026 NKART Discovery Lab
            </span>
            <div className="flex flex-col md:flex-row items-center gap-2 md:gap-6">
              <span className="text-[10px] tracking-luxe uppercase text-foreground/30">
                Published by Netheash Kumar S
              </span>
              <span className="text-[10px] tracking-luxe uppercase text-foreground/30">
                Phone: 9025606027
              </span>
              <a
                href="mailto:nitheshn464@gmail.com"
                className="text-[10px] tracking-luxe uppercase text-foreground/30 hover:text-gold transition-colors"
              >
                nitheshn464@gmail.com
              </a>
            </div>
            <span className="text-[10px] tracking-luxe uppercase text-foreground/30">
              Curated · Ad-Free · Always Premium
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

function ProductCard({
  product,
}: {
  product: { image: string; brand: string; name: string; price: string; rating: number };
}) {
  return (
    <article className="min-w-[320px] md:min-w-[380px] group flex flex-col">
      <div className="relative aspect-[4/5] overflow-hidden bg-surface">
        <img
          src={product.image}
          alt={`${product.brand} ${product.name}`}
          loading="lazy"
          width={800}
          height={1000}
          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
        />
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            aria-label="Add to wishlist"
            className="size-9 grid place-items-center bg-background/80 backdrop-blur-sm border border-hairline hover:bg-gold hover:text-obsidian hover:border-gold transition-colors"
          >
            <Heart className="h-3.5 w-3.5" />
          </button>
          <button
            aria-label="Compare"
            className="size-9 grid place-items-center bg-background/80 backdrop-blur-sm border border-hairline hover:bg-gold hover:text-obsidian hover:border-gold transition-colors"
          >
            <Repeat2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
      <div className="pt-5 space-y-3">
        <div className="flex justify-between items-baseline">
          <span className="text-[10px] tracking-luxe uppercase text-gold">{product.brand}</span>
          <span className="font-serif text-base text-foreground/80">{product.price}</span>
        </div>
        <h3 className="font-serif text-xl">{product.name}</h3>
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
          <a
            href="#amazon"
            className="bg-ivory text-obsidian py-2.5 text-[9px] tracking-luxe uppercase font-semibold text-center hover:bg-gold transition-colors"
          >
            Amazon
          </a>
          <a
            href="#flipkart"
            className="border border-hairline py-2.5 text-[9px] tracking-luxe uppercase font-semibold text-center hover:border-gold hover:text-gold transition-colors"
          >
            Flipkart
          </a>
        </div>
      </div>
    </article>
  );
}

function FooterCol({ title, links }: { title: string; links: string[] }) {
  return (
    <div className="space-y-4">
      <h5 className="text-[10px] tracking-luxe uppercase text-gold">{title}</h5>
      <ul className="space-y-3">
        {links.map((l) => (
          <li key={l}>
            <a href="#" className="text-xs text-foreground/60 hover:text-gold transition-colors">
              {l}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
