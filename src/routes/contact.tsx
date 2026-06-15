import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { PageShell } from "@/components/PageShell";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "Contact — NKART" }] }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <PageShell>
      <section className="max-w-3xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12">
        <div className="space-y-4">
          <span className="text-[10px] tracking-luxe uppercase text-gold">Contact</span>
          <h1 className="font-serif text-5xl">Reach the curator.</h1>
          <p className="text-foreground/60">For partnerships, brand requests, or press.</p>
          <div className="pt-6 text-sm text-foreground/60 space-y-2">
            <div>Email: <a href="mailto:nitheshn464@gmail.com" className="text-gold">nitheshn464@gmail.com</a></div>
            <div>Phone: 9025606027</div>
            <div>Published by Netheash Kumar S</div>
          </div>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
            toast.success("Message sent. We'll reply within 48 hours.");
          }}
          className="space-y-4"
        >
          <input required placeholder="Name" className="w-full bg-transparent border border-hairline px-4 py-3 text-sm outline-none focus:border-gold" />
          <input required type="email" placeholder="Email" className="w-full bg-transparent border border-hairline px-4 py-3 text-sm outline-none focus:border-gold" />
          <textarea required placeholder="Your message" rows={5} className="w-full bg-transparent border border-hairline px-4 py-3 text-sm outline-none focus:border-gold resize-none" />
          <button className="w-full bg-gold text-obsidian py-3 text-[10px] tracking-luxe uppercase font-semibold hover:bg-gold-soft" disabled={sent}>
            {sent ? "Sent ✓" : "Send Message"}
          </button>
        </form>
      </section>
    </PageShell>
  );
}
