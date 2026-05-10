"use client";

import Link from "next/link";
import { Search, Heart, ShoppingBag, User, Bell, Menu } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { CATEGORIES } from "@/lib/mock/auctions";
import { useState } from "react";

const CURRENCIES = ["USD", "EUR", "GBP"] as const;
const LANGS = ["EN", "ES", "FR", "DE", "JA", "ZH"] as const;

export function Header() {
  const { currency, setCurrency, lang, setLang, watchlist, cart } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-[color:var(--color-line)] glass">
      {/* Top utility bar */}
      <div className="hidden text-[11px] text-[color:var(--color-stone-500)] lg:block">
        <div className="mx-auto flex max-w-screen-2xl items-center justify-between px-8 py-2">
          <div className="flex items-center gap-5">
            <span>Free insured shipping over $1,000</span>
            <span className="text-[color:var(--color-stone-300)]">·</span>
            <span>30-day returns</span>
            <span className="text-[color:var(--color-stone-300)]">·</span>
            <span>Authenticity guaranteed</span>
          </div>
          <div className="flex items-center gap-4">
            <select
              aria-label="Currency"
              value={currency}
              onChange={(e) => setCurrency(e.target.value as typeof currency)}
              className="cursor-pointer bg-transparent text-[11px] uppercase tracking-[0.14em] text-[color:var(--color-stone-600)] focus:outline-none"
            >
              {CURRENCIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <span className="text-[color:var(--color-stone-300)]">·</span>
            <select
              aria-label="Language"
              value={lang}
              onChange={(e) => setLang(e.target.value as typeof lang)}
              className="cursor-pointer bg-transparent text-[11px] uppercase tracking-[0.14em] text-[color:var(--color-stone-600)] focus:outline-none"
            >
              {LANGS.map((l) => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
            <span className="text-[color:var(--color-stone-300)]">·</span>
            <Link href="/auth/login" className="hover:text-[color:var(--color-onyx)]">Sign in</Link>
            <Link href="/admin" className="rounded-full border border-[color:var(--color-stone-300)] px-2.5 py-0.5 text-[10px] uppercase tracking-[0.16em] text-[color:var(--color-stone-600)] transition-colors hover:border-[color:var(--color-onyx)] hover:text-[color:var(--color-onyx)]">
              Admin demo
            </Link>
          </div>
        </div>
      </div>

      {/* Main row */}
      <div className="mx-auto flex max-w-screen-2xl items-center justify-between gap-6 px-5 py-5 lg:px-8">
        <button
          className="lg:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>
        <Link href="/" className="flex items-baseline gap-1.5">
          <span className="font-serif text-2xl tracking-tight text-[color:var(--color-onyx)] lg:text-[28px]">JewelryRoom</span>
          <span className="font-serif text-xs italic text-[color:var(--color-gold)]">v2</span>
        </Link>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="hidden flex-1 max-w-2xl items-center gap-2.5 rounded-full bg-white/80 px-5 py-2.5 ring-1 ring-[color:var(--color-line)] transition-all focus-within:ring-2 focus-within:ring-[color:var(--color-onyx)]/20 lg:flex"
        >
          <Search className="h-4 w-4 text-[color:var(--color-stone-400)]" />
          <input
            type="search"
            placeholder="Search 24,318 live auctions"
            className="flex-1 bg-transparent text-sm placeholder:text-[color:var(--color-stone-400)] focus:outline-none"
          />
          <span className="rounded-md bg-[color:var(--color-line-soft)] px-1.5 py-0.5 font-mono text-[10px] text-[color:var(--color-stone-500)]">
            ⌘K
          </span>
        </form>

        <nav className="flex items-center gap-1">
          <Link
            href="/notifications"
            aria-label="Notifications"
            className="relative rounded-full p-3 text-[color:var(--color-onyx)] transition-colors hover:bg-[color:var(--color-line-soft)]"
          >
            <Bell className="h-5 w-5" strokeWidth={1.5} />
            <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-[color:var(--color-rose)] pulse-rose" />
          </Link>
          <Link
            href="/account"
            aria-label="Account"
            className="rounded-full p-3 text-[color:var(--color-onyx)] transition-colors hover:bg-[color:var(--color-line-soft)]"
          >
            <User className="h-5 w-5" strokeWidth={1.5} />
          </Link>
          <Link
            href="/account?tab=watchlist"
            aria-label="Watchlist"
            className="relative rounded-full p-3 text-[color:var(--color-onyx)] transition-colors hover:bg-[color:var(--color-line-soft)]"
          >
            <Heart className="h-5 w-5" strokeWidth={1.5} />
            {watchlist.length > 0 ? (
              <span className="absolute right-0.5 top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[color:var(--color-rose)] px-1 text-[9px] font-semibold text-white">
                {watchlist.length}
              </span>
            ) : null}
          </Link>
          <Link
            href="/cart"
            aria-label="Cart"
            className="relative rounded-full p-3 text-[color:var(--color-onyx)] transition-colors hover:bg-[color:var(--color-line-soft)]"
          >
            <ShoppingBag className="h-5 w-5" strokeWidth={1.5} />
            {cart.length > 0 ? (
              <span className="absolute right-0.5 top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[color:var(--color-onyx)] px-1 text-[9px] font-semibold text-[color:var(--color-cream)]">
                {cart.length}
              </span>
            ) : null}
          </Link>
        </nav>
      </div>

      {/* Category nav */}
      <div className="hidden border-t border-[color:var(--color-line)] lg:block">
        <div className="mx-auto flex max-w-screen-2xl items-center gap-8 px-8 py-4 text-[15px]">
          <Link href="/browse" className="font-medium text-[color:var(--color-onyx)] transition-opacity hover:opacity-60">All Auctions</Link>
          {CATEGORIES.map((c) => (
            <Link key={c.name} href={`/browse?category=${encodeURIComponent(c.name)}`} className="font-medium text-[color:var(--color-stone-600)] transition-colors hover:text-[color:var(--color-onyx)]">
              {c.name}
            </Link>
          ))}
          <Link href="/calendar" className="ml-2 inline-flex items-center gap-1.5 rounded-full bg-[color:var(--color-gold)]/12 px-3.5 py-1.5 text-[12px] font-semibold text-[color:var(--color-onyx)] ring-1 ring-[color:var(--color-gold)]/40 transition-colors hover:bg-[color:var(--color-gold)]/20">
            Calendar
            <span className="rounded-full bg-[color:var(--color-gold)] px-1.5 py-0.5 text-[9px] font-bold text-[color:var(--color-onyx)]">v2</span>
          </Link>
          <span className="ml-auto inline-flex items-center gap-2 rounded-full bg-[color:var(--color-rose)]/10 px-3.5 py-1.5 text-[12px] font-medium text-[color:var(--color-rose)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--color-rose)] pulse-rose" />
            247 ending within the hour
          </span>
        </div>
      </div>

      {mobileOpen ? (
        <div className="border-t border-[color:var(--color-line)] lg:hidden">
          <div className="grid grid-cols-2 gap-2 px-5 py-4 text-sm">
            <Link href="/browse" onClick={() => setMobileOpen(false)} className="rounded-full bg-[color:var(--color-onyx)] px-4 py-2.5 text-center text-[color:var(--color-cream)]">
              All Auctions
            </Link>
            {CATEGORIES.map((c) => (
              <Link
                key={c.name}
                href={`/browse?category=${encodeURIComponent(c.name)}`}
                onClick={() => setMobileOpen(false)}
                className="rounded-full border border-[color:var(--color-line)] px-4 py-2.5 text-[color:var(--color-onyx)]"
              >
                {c.name}
              </Link>
            ))}
            <Link href="/admin" onClick={() => setMobileOpen(false)} className="col-span-2 rounded-full border border-[color:var(--color-gold)] px-4 py-2.5 text-center text-[color:var(--color-onyx)]">
              Admin Demo
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
