import productBag from "@/assets/product-bag.jpg";
import productWatch from "@/assets/product-watch.jpg";
import productSneaker from "@/assets/product-sneaker.jpg";
import featuredSunglasses from "@/assets/featured-sunglasses.jpg";

export type Product = {
  id: string;
  image: string;
  brand: string;
  name: string;
  price: string;
  rating: number;
  category: CategorySlug;
};

export type CategorySlug =
  | "footwear"
  | "timepieces"
  | "eyewear"
  | "leather"
  | "jewelry"
  | "apparel";

export const CATEGORIES: { slug: CategorySlug; name: string; tag: string }[] = [
  { slug: "footwear", name: "Footwear", tag: "The Sole Collection" },
  { slug: "timepieces", name: "Timepieces", tag: "Precision & Legacy" },
  { slug: "eyewear", name: "Eyewear", tag: "Modern Optics" },
  { slug: "leather", name: "Leather", tag: "Heritage & Craft" },
  { slug: "jewelry", name: "Jewelry", tag: "Quiet Statements" },
  { slug: "apparel", name: "Apparel", tag: "Considered Cuts" },
];

export const PRODUCTS: Product[] = [
  {
    id: "ck-tote-01",
    image: productBag,
    brand: "Calvin Klein",
    name: "Minimalist Sculptural Tote",
    price: "₹34,500",
    rating: 4.8,
    category: "leather",
  },
  {
    id: "fossil-chrono-iv",
    image: productWatch,
    brand: "Fossil",
    name: "Chronograph IV Gold",
    price: "₹28,900",
    rating: 4.7,
    category: "timepieces",
  },
  {
    id: "adidas-stansmith-lux",
    image: productSneaker,
    brand: "Adidas Originals",
    name: "Stan Smith Lux",
    price: "₹14,200",
    rating: 4.9,
    category: "footwear",
  },
  {
    id: "rayban-aviator-obsidian",
    image: featuredSunglasses,
    brand: "Ray-Ban",
    name: "Aviator Obsidian Edition",
    price: "₹12,990",
    rating: 4.8,
    category: "eyewear",
  },
  {
    id: "nike-air-classic",
    image: productSneaker,
    brand: "Nike",
    name: "Air Classic Leather",
    price: "₹11,499",
    rating: 4.6,
    category: "footwear",
  },
  {
    id: "titan-edge-gold",
    image: productWatch,
    brand: "Titan",
    name: "Edge Slim Gold",
    price: "₹18,750",
    rating: 4.5,
    category: "timepieces",
  },
];

export function getProduct(id: string) {
  return PRODUCTS.find((p) => p.id === id);
}

export function productsByCategory(slug: CategorySlug) {
  return PRODUCTS.filter((p) => p.category === slug);
}

export function searchProducts(q: string) {
  const needle = q.trim().toLowerCase();
  if (!needle) return [];
  return PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(needle) ||
      p.brand.toLowerCase().includes(needle) ||
      p.category.toLowerCase().includes(needle),
  );
}
