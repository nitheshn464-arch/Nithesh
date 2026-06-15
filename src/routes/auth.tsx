import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { PageShell } from "@/components/PageShell";

export const Route = createFileRoute("/auth")({
  head: () => ({ meta: [{ title: "Sign In — NKART" }] }),
  component: AuthPage,
});

function AuthPage() {
  const [mode, setMode] = useState<"in" | "up">("in");
  return (
    <PageShell>
      <section className="max-w-md mx-auto px-6 py-24">
        <span className="text-[10px] tracking-luxe uppercase text-gold">Members</span>
        <h1 className="font-serif text-4xl mt-3 mb-10">
          {mode === "in" ? "Sign In" : "Create Account"}
        </h1>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            toast.success(
              mode === "in"
                ? "Sign-in is coming soon. Enable Lovable Cloud to go live."
                : "Account creation is coming soon.",
            );
          }}
          className="space-y-5"
        >
          {mode === "up" && (
            <input required placeholder="Full name" className="w-full bg-transparent border border-hairline px-4 py-3 text-sm outline-none focus:border-gold" />
          )}
          <input required type="email" placeholder="Email" className="w-full bg-transparent border border-hairline px-4 py-3 text-sm outline-none focus:border-gold" />
          <input required type="password" placeholder="Password" className="w-full bg-transparent border border-hairline px-4 py-3 text-sm outline-none focus:border-gold" />
          <button className="w-full bg-gold text-obsidian py-3 text-[10px] tracking-luxe uppercase font-semibold hover:bg-gold-soft">
            {mode === "in" ? "Sign In" : "Create Account"}
          </button>
        </form>
        <button
          onClick={() => setMode(mode === "in" ? "up" : "in")}
          className="mt-6 text-[10px] tracking-luxe uppercase text-foreground/50 hover:text-gold"
        >
          {mode === "in" ? "New here? Create an account →" : "Have an account? Sign in →"}
        </button>
      </section>
    </PageShell>
  );
}
