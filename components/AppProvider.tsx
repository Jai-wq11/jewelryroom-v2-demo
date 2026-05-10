"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { Auction } from "@/lib/mock/auctions";

type Currency = "USD" | "EUR" | "GBP";
type Lang = "EN" | "ES" | "FR" | "DE" | "JA" | "ZH";

type Toast = { id: number; title: string; body?: string; tone?: "default" | "success" | "alert" };

type AppCtx = {
  currency: Currency;
  setCurrency: (c: Currency) => void;
  lang: Lang;
  setLang: (l: Lang) => void;
  watchlist: string[];
  toggleWatch: (id: string) => void;
  cart: string[];
  addToCart: (id: string) => void;
  removeFromCart: (id: string) => void;
  toasts: Toast[];
  pushToast: (t: Omit<Toast, "id">) => void;
  liveBids: Record<string, number>;
  bumpBid: (id: string, next: number) => void;
  customAuctions: Auction[];
  addAuction: (a: Auction) => void;
};

const Ctx = createContext<AppCtx | null>(null);

function loadInitial<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch { return fallback; }
}

function loadInitialString<T extends string>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  const v = localStorage.getItem(key);
  return (v as T) ?? fallback;
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  // Initialize state by reading directly from localStorage on the first client render.
  // SSR uses fallback; React's hydration mismatch is acceptable for this client-only state.
  const [currency, setCurrency] = useState<Currency>(() => loadInitialString("jr_currency", "USD"));
  const [lang, setLang] = useState<Lang>(() => loadInitialString("jr_lang", "EN"));
  const [watchlist, setWatchlist] = useState<string[]>(() => loadInitial("jr_watchlist", []));
  const [cart, setCart] = useState<string[]>(() => loadInitial("jr_cart", []));
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [liveBids, setLiveBids] = useState<Record<string, number>>({});
  const [customAuctions, setCustomAuctions] = useState<Auction[]>(() => loadInitial<Auction[]>("jr_customAuctions", []));

  useEffect(() => { try { localStorage.setItem("jr_customAuctions", JSON.stringify(customAuctions)); } catch {} }, [customAuctions]);

  const addAuction = useCallback((a: Auction) => {
    setCustomAuctions((prev) => [a, ...prev]);
  }, []);

  // Persist on change. Effects only call external system (localStorage), not setState.
  useEffect(() => { try { localStorage.setItem("jr_currency", currency); } catch {} }, [currency]);
  useEffect(() => { try { localStorage.setItem("jr_lang", lang); } catch {} }, [lang]);
  useEffect(() => { try { localStorage.setItem("jr_watchlist", JSON.stringify(watchlist)); } catch {} }, [watchlist]);
  useEffect(() => { try { localStorage.setItem("jr_cart", JSON.stringify(cart)); } catch {} }, [cart]);

  const toggleWatch = useCallback((id: string) => {
    setWatchlist((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
  }, []);

  const addToCart = useCallback((id: string) => {
    setCart((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setCart((prev) => prev.filter((x) => x !== id));
  }, []);

  const pushToast = useCallback((t: Omit<Toast, "id">) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { ...t, id }]);
    setTimeout(() => setToasts((prev) => prev.filter((x) => x.id !== id)), 4500);
  }, []);

  const bumpBid = useCallback((id: string, next: number) => {
    setLiveBids((prev) => ({ ...prev, [id]: next }));
  }, []);

  const value = useMemo(
    () => ({
      currency, setCurrency, lang, setLang,
      watchlist, toggleWatch,
      cart, addToCart, removeFromCart,
      toasts, pushToast,
      liveBids, bumpBid,
      customAuctions, addAuction,
    }),
    [currency, lang, watchlist, cart, toasts, liveBids, customAuctions, toggleWatch, addToCart, removeFromCart, pushToast, bumpBid, addAuction]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useApp must be used inside AppProvider");
  return v;
}

export function ToastDock() {
  const { toasts } = useApp();
  return (
    <div className="pointer-events-none fixed bottom-6 right-6 z-[60] flex w-[320px] flex-col gap-2">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={
            "pointer-events-auto rounded-sm border bg-white px-4 py-3 shadow-lg " +
            (t.tone === "success" ? "border-success/40" : t.tone === "alert" ? "border-alert/50" : "border-stone-300")
          }
        >
          <div className="text-sm font-medium text-onyx">{t.title}</div>
          {t.body ? <div className="mt-0.5 text-xs text-stone-500">{t.body}</div> : null}
        </div>
      ))}
    </div>
  );
}
