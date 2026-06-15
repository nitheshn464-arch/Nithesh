import { Link } from "@tanstack/react-router";

const COLS: { title: string; links: { label: string; to: string }[] }[] = [
  {
    title: "Discover",
    links: [
      { label: "Categories", to: "/categories" },
      { label: "Wishlist", to: "/wishlist" },
      { label: "Compare", to: "/compare" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", to: "/about" },
      { label: "Contact", to: "/contact" },
      { label: "Help Center", to: "/help" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", to: "/privacy" },
      { label: "Terms & Conditions", to: "/terms" },
      { label: "FAQ", to: "/faq" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-hairline pt-20 pb-12 mt-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2 md:col-span-1 space-y-5">
            <div className="text-2xl font-serif">NKART</div>
            <p className="text-xs text-foreground/40 leading-relaxed max-w-[28ch]">
              The discovery layer for global luxury fashion. Sourced with intent, delivered with
              trust.
            </p>
          </div>
          {COLS.map((c) => (
            <div key={c.title} className="space-y-4">
              <h5 className="text-[10px] tracking-luxe uppercase text-gold">{c.title}</h5>
              <ul className="space-y-3">
                {c.links.map((l) => (
                  <li key={l.to}>
                    <Link
                      to={l.to}
                      className="text-xs text-foreground/60 hover:text-gold transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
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
        </div>
      </div>
    </footer>
  );
}
