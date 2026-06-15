import { Link, useNavigate } from "@tanstack/react-router";
import { Heart, Repeat2, Search, User } from "lucide-react";
import { useState } from "react";
import { useWishlist, useCompare } from "@/hooks/useLocalList";

export function Header() {
  const navigate = useNavigate();
  const wishlist = useWishlist();
  const compare = useCompare();
  const [q, setQ] = useState("");

  return (
    <nav className="sticky top-0 z-50 bg-background/85 backdrop-blur-md border-b border-hairline">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center gap-6">
        <Link to="/" className="text-2xl font-serif tracking-tight shrink-0">
          NKART
        </Link>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!q.trim()) return;
            navigate({ to: "/search", search: { q: q.trim() } });
          }}
          className="hidden md:flex flex-1 max-w-xl items-center border border-hairline focus-within:border-gold transition-colors"
        >
          <Search className="h-3.5 w-3.5 mx-3 text-foreground/40" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search brand, product, category…"
            className="bg-transparent outline-none text-xs py-3 w-full placeholder:text-foreground/30"
          />
          <button
            type="submit"
            className="text-[10px] tracking-luxe uppercase px-4 py-3 border-l border-hairline hover:text-gold"
          >
            Search
          </button>
        </form>

        <div className="hidden md:flex items-center gap-6 text-xs text-foreground/70 ml-auto">
          <Link to="/categories" className="hover:text-gold">Categories</Link>
          <Link to="/wishlist" className="hover:text-gold flex items-center gap-1.5">
            <Heart className="h-3.5 w-3.5" />
            {wishlist.ids.length > 0 && (
              <span className="text-[10px] text-gold">{wishlist.ids.length}</span>
            )}
          </Link>
          <Link to="/compare" className="hover:text-gold flex items-center gap-1.5">
            <Repeat2 className="h-3.5 w-3.5" />
            {compare.ids.length > 0 && (
              <span className="text-[10px] text-gold">{compare.ids.length}</span>
            )}
          </Link>
          <Link
            to="/auth"
            className="text-[10px] tracking-luxe uppercase border border-hairline px-4 py-2 hover:bg-gold hover:text-obsidian hover:border-gold transition-all flex items-center gap-2"
          >
            <User className="h-3 w-3" /> Sign In
          </Link>
        </div>

        <Link to="/wishlist" className="md:hidden ml-auto">
          <Heart className="h-4 w-4" />
        </Link>
      </div>
    </nav>
  );
}
