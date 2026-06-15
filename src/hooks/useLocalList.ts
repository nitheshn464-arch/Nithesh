import { useEffect, useState, useCallback } from "react";

// A tiny localStorage-backed set of product ids, shared across tabs/components
// via a custom event. Used for wishlist + compare.
export function useLocalList(key: string) {
  const [ids, setIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw) setIds(JSON.parse(raw));
    } catch {}
    const handler = (e: Event) => {
      const ce = e as CustomEvent<string[]>;
      setIds(ce.detail ?? []);
    };
    window.addEventListener(`locallist:${key}`, handler);
    return () => window.removeEventListener(`locallist:${key}`, handler);
  }, [key]);

  const persist = useCallback(
    (next: string[]) => {
      localStorage.setItem(key, JSON.stringify(next));
      window.dispatchEvent(new CustomEvent(`locallist:${key}`, { detail: next }));
      setIds(next);
    },
    [key],
  );

  const toggle = useCallback(
    (id: string) => {
      const has = ids.includes(id);
      const next = has ? ids.filter((x) => x !== id) : [...ids, id];
      persist(next);
      return !has;
    },
    [ids, persist],
  );

  const remove = useCallback(
    (id: string) => persist(ids.filter((x) => x !== id)),
    [ids, persist],
  );

  const clear = useCallback(() => persist([]), [persist]);

  return { ids, has: (id: string) => ids.includes(id), toggle, remove, clear };
}

export const useWishlist = () => useLocalList("nkart:wishlist");
export const useCompare = () => useLocalList("nkart:compare");
