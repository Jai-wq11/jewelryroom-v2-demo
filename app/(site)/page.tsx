"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Calendar, Gavel, Smartphone, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { AUCTIONS, CATEGORIES } from "@/lib/mock/auctions";
import { AuctionCard } from "@/components/auction/AuctionCard";
import { JewelImage } from "@/components/JewelImage";
import { FunctionMark } from "@/components/v2/FunctionMark";
import { V2Badge } from "@/components/v2/Badge";
import { useApp } from "@/components/AppProvider";

export default function HomePage() {
  const { customAuctions } = useApp();
  const all = [...customAuctions, ...AUCTIONS];
  const featured = all.slice(0, 12);
  const endingSoon = [...all]
    .sort((a, b) => new Date(a.endsAt).getTime() - new Date(b.endsAt).getTime())
    .slice(0, 4);

  return (
    <>
      {/* Hero — editorial, generous */}
      <section className="relative overflow-hidden bg-[color:var(--color-onyx)] text-[color:var(--color-cream)]">
        {/* Subtle ambient gradient */}
        <div
          className="absolute inset-0 opacity-60"
          style={{
            background:
              "radial-gradient(circle at 78% 30%, rgba(184,152,90,0.35), transparent 55%), radial-gradient(circle at 18% 80%, rgba(183,110,121,0.18), transparent 50%)",
          }}
        />
        <div className="absolute inset-0 grain opacity-40" />

        <div className="relative mx-auto grid max-w-screen-2xl items-center gap-16 px-8 pb-24 pt-28 lg:grid-cols-12 lg:gap-12 lg:py-32">
          <div className="lg:col-span-7">
            <p className="mb-6 inline-flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.28em] text-[color:var(--color-gold)]">
              <Sparkles className="h-3 w-3" /> No Reserve · Starts at $1
            </p>
            <h1 className="font-serif text-[64px] leading-[0.98] tracking-tight text-[color:var(--color-cream)] lg:text-[96px]">
              Estate jewelry,
              <br />
              <span className="italic text-[color:var(--color-gold)]">openly auctioned.</span>
            </h1>
            <p className="mt-7 max-w-lg text-[16px] leading-relaxed text-[color:var(--color-stone-300)]">
              Twenty-eight years of authenticated diamonds, gemstones, vintage watches, and
              one-of-a-kind estate pieces — bid live, set a max, or buy it now.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link href="/browse" className="btn btn-gold text-[13px]">
                Browse live auctions <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/help#how" className="btn text-[13px] text-[color:var(--color-cream)] hover:text-[color:var(--color-gold)]">
                How it works <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 text-[12px] text-[color:var(--color-stone-400)]">
              <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-[color:var(--color-gold)]" strokeWidth={1.5} /> Authenticity guaranteed</span>
              <span className="flex items-center gap-2"><Truck className="h-4 w-4 text-[color:var(--color-gold)]" strokeWidth={1.5} /> Insured worldwide shipping</span>
              <span className="flex items-center gap-2"><Gavel className="h-4 w-4 text-[color:var(--color-gold)]" strokeWidth={1.5} /> 24,318 live lots</span>
            </div>
          </div>

          {/* Featured tiles */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="grid grid-cols-2 gap-4">
              {featured.slice(0, 4).map((a, i) => (
                <Link
                  key={a.id}
                  href={`/auction/${a.id}`}
                  className={`group relative aspect-square overflow-hidden rounded-2xl ${i % 3 === 0 ? "translate-y-6" : ""}`}
                >
                  <JewelImage seed={a.id} category={a.category} className="h-full w-full transition-transform duration-700 group-hover:scale-105" alt={a.title} />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent p-4">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[color:var(--color-gold)]">{a.category}</p>
                    <p className="mt-1 line-clamp-2 font-serif text-[15px] leading-snug text-[color:var(--color-cream)]">{a.title}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured banner · F1.1 */}
      <section className="border-b border-[color:var(--color-line)] bg-[color:var(--color-cream-soft)]">
        <div className="mx-auto flex max-w-screen-2xl flex-wrap items-center justify-between gap-4 px-8 py-3.5">
          <div className="flex items-center gap-3 text-[13px]">
            <span className="rounded-full bg-[color:var(--color-onyx)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[color:var(--color-gold)]">
              Featured
            </span>
            <span className="text-[color:var(--color-stone-700)]">
              <span className="font-medium">Estate Week:</span> 142 fresh consignments — first listings since March.
            </span>
            <FunctionMark id="F1.1" />
          </div>
          <Link href="/browse" className="text-[12px] text-[color:var(--color-stone-600)] underline-offset-4 hover:text-[color:var(--color-onyx)] hover:underline">
            View all →
          </Link>
        </div>
      </section>

      {/* Category nav · F1.4 */}
      <section className="mx-auto max-w-screen-2xl px-8 pt-12">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="font-serif text-2xl text-[color:var(--color-onyx)]">Shop by category</h2>
          <FunctionMark id="F1.4" />
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-7">
          {CATEGORIES.map((c) => (
            <Link
              key={c.name}
              href={`/browse?category=${encodeURIComponent(c.name)}`}
              className="group relative aspect-[4/5] overflow-hidden rounded-xl"
            >
              <JewelImage seed={c.name} category={c.name} className="h-full w-full transition-transform duration-700 group-hover:scale-105" alt={c.name} />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-4">
                <div className="font-serif text-lg leading-tight text-[color:var(--color-cream)]">{c.name}</div>
                <div className="mt-0.5 text-[10px] uppercase tracking-[0.16em] text-[color:var(--color-stone-300)]">{c.description}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* No Reserve grid · F1.2 + F1.3 */}
      <section className="mx-auto max-w-screen-2xl px-8 py-20">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[color:var(--color-stone-500)]">Live now · No reserve</p>
            <h2 className="mt-2 font-serif text-4xl text-[color:var(--color-onyx)] lg:text-5xl">Today&apos;s selection</h2>
            <div className="mt-3 flex items-center gap-3">
              <FunctionMark id="F1.2" />
              <FunctionMark id="F1.3" />
            </div>
          </div>
          <Link href="/browse" className="hidden items-center gap-1.5 text-[13px] text-[color:var(--color-onyx)] transition-opacity hover:opacity-60 lg:inline-flex">
            See all 24,318 live <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {featured.map((a) => (
            <AuctionCard key={a.id} auction={a} />
          ))}
        </div>
      </section>

      {/* Ending soon */}
      <section className="border-y border-[color:var(--color-line)] bg-[color:var(--color-cream-soft)] py-20">
        <div className="mx-auto max-w-screen-2xl px-8">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[color:var(--color-stone-500)]">Ending soon</p>
              <h2 className="mt-2 font-serif text-4xl text-[color:var(--color-onyx)]">Last chance to bid</h2>
            </div>
            <Link href="/browse?sort=ending" className="hidden items-center gap-1.5 text-[13px] text-[color:var(--color-onyx)] transition-opacity hover:opacity-60 lg:inline-flex">
              View all <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
            {endingSoon.map((a) => (
              <AuctionCard key={a.id} auction={a} />
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-screen-2xl px-8 py-24">
        <div className="mb-12 text-center">
          <span className="divider-dot text-[10px] font-semibold uppercase tracking-[0.22em]">The process</span>
          <h2 className="mt-4 font-serif text-4xl text-[color:var(--color-onyx)] lg:text-5xl">From browse to box</h2>
          <p className="mx-auto mt-3 max-w-md text-[15px] text-[color:var(--color-stone-600)]">
            Three steps, fully transparent — with anti-snipe extensions and insured shipping.
          </p>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {[
            { n: "01", t: "Browse & watch", d: "Add lots to your watchlist. We’ll alert you when bidding heats up — outbid notifications include SMS in v2." },
            { n: "02", t: "Bid or buy now", d: "Set a max auto-bid and walk away — our proxy bidder works on your behalf, with anti-snipe extensions for fairness." },
            { n: "03", t: "Pay & receive", d: "Pay with Stripe, PayPal, eGift balance, or wire. Insured shipping with tracking from USPS, FedEx, UPS, or DHL (v2)." },
          ].map((s) => (
            <div key={s.t} className="card-elev relative p-8">
              <span className="font-serif text-6xl text-[color:var(--color-gold)]/40">{s.n}</span>
              <h3 className="mt-3 font-serif text-2xl text-[color:var(--color-onyx)]">{s.t}</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-[color:var(--color-stone-600)]">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* New in v2 — feature showcase */}
      <section className="mx-auto max-w-screen-2xl px-8 py-20">
        <div className="mb-10 text-center">
          <V2Badge tone="new" label="Fresh in v2" />
          <h2 className="mt-4 font-serif text-4xl text-[color:var(--color-onyx)] lg:text-5xl">Tools no other auction site has</h2>
          <p className="mx-auto mt-3 max-w-xl text-[15px] text-[color:var(--color-stone-600)]">
            v2 isn&apos;t just a coat of paint — it adds AI search, AR try-on, smart bids, an auction calendar, and a real-time concierge.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: Sparkles, t: "AI semantic search", d: "“Vintage gold ring under $500” → ranked results via embeddings.", m: "F2.7", href: "/browse" },
            { icon: Calendar, t: "Auction calendar", d: "Plan your week, set reminders 30 min before close.", m: "F10.1", href: "/calendar" },
            { icon: Sparkles, t: "Smart bid suggestions", d: "ML model proposes max bid + win-probability per lot.", m: "F3.17", href: "/auction/1001" },
            { icon: ShieldCheck, t: "Digital authenticity certs", d: "QR-linked tamper-proof PDF for every won lot.", m: "F3.16", href: "/auction/1001" },
            { icon: Smartphone, t: "AR try-on", d: "WebXR — see the ring on your hand via webcam.", m: "F3.15", href: "/auction/1001" },
            { icon: Smartphone, t: "Pay your way", d: "Apple Pay, Google Pay, Affirm installments, Stripe vault.", m: "F7.13", href: "/checkout" },
          ].map((f) => (
            <Link key={f.t} href={f.href} className="group card-elev block p-6 transition-transform hover:-translate-y-0.5">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[color:var(--color-onyx)] text-[color:var(--color-gold)]">
                  <f.icon className="h-4 w-4" strokeWidth={1.5} />
                </span>
                <FunctionMark id={f.m} className="ml-auto" />
              </div>
              <h3 className="mt-4 font-serif text-xl text-[color:var(--color-onyx)] group-hover:opacity-70">{f.t}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-[color:var(--color-stone-600)]">{f.d}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-[12px] font-medium text-[color:var(--color-onyx)] group-hover:gap-2 transition-all">
                Try it <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA strip */}
      <section className="mx-auto max-w-screen-2xl px-8 pb-24">
        <div className="overflow-hidden rounded-3xl bg-[color:var(--color-onyx)] px-8 py-16 text-[color:var(--color-cream)] lg:px-16 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[color:var(--color-gold)]">Free to join</p>
              <h2 className="mt-3 font-serif text-4xl leading-tight lg:text-5xl">
                Bid in your first auction in under a minute.
              </h2>
              <p className="mt-4 max-w-md text-[15px] text-[color:var(--color-stone-300)]">
                Sign up with email or Google — no credit card needed to browse, bid, or watch.
              </p>
            </div>
            <div className="flex flex-col items-start gap-3 sm:flex-row lg:justify-end">
              <Link href="/auth/register" className="btn btn-gold">
                Create account <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/auth/login" className="btn text-[color:var(--color-cream)] hover:text-[color:var(--color-gold)]">
                Sign in
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
