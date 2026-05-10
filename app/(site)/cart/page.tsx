"use client";

import Link from "next/link";
import { useState } from "react";
import { Trash2, Tag, Coins, Shield, Zap, Check, Plus } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { AUCTIONS } from "@/lib/mock/auctions";
import { ME } from "@/lib/mock/customers";
import { JewelImage } from "@/components/JewelImage";
import { FunctionMark } from "@/components/v2/FunctionMark";
import { V2Badge } from "@/components/v2/Badge";
import { formatPrice, cn } from "@/lib/utils";

export default function CartPage() {
  const { cart, removeFromCart, currency, addToCart, pushToast } = useApp();
  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState<{ code: string; pct: number } | null>(null);
  const [points, setPoints] = useState(0);
  const [shipProtect, setShipProtect] = useState(false);
  const [fastDelivery, setFastDelivery] = useState(false);

  const items = AUCTIONS.filter((a) => cart.includes(a.id));
  const subtotal = items.reduce((s, a) => s + (a.buyItNow ?? a.currentBid), 0);
  const couponAmt = couponApplied ? subtotal * (couponApplied.pct / 100) : 0;
  const pointsAmt = points / 100;
  const fee = (subtotal - couponAmt - pointsAmt) * 0.0717;
  // Shipping protection scales with order value (1.2% of subtotal, $4.99 minimum)
  const protectAmt = shipProtect ? Math.max(4.99, subtotal * 0.012) : 0;
  const fastDelAmt = fastDelivery ? 19.99 : 0;
  const total = Math.max(0, subtotal - couponAmt - pointsAmt + fee + protectAmt + fastDelAmt);

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-md px-6 py-24 text-center">
        <h1 className="font-serif text-3xl text-onyx">Your cart is empty</h1>
        <p className="mt-3 text-sm text-stone-600">Won an auction? It will appear here. Or start browsing.</p>
        <div className="mt-6 flex flex-col gap-2">
          <Link href="/browse" className="btn btn-primary">Browse auctions</Link>
          <button onClick={() => { addToCart("1003"); addToCart("1006"); }} className="btn btn-ghost text-xs">
            Add demo items to cart
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-screen-xl px-4 py-10 lg:px-6">
      <h1 className="mb-6 font-serif text-3xl text-onyx lg:text-4xl">Your cart</h1>

      <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
        <div>
          <ul className="card divide-y divide-stone-200">
            {items.map((a) => (
              <li key={a.id} className="flex items-center gap-4 p-4">
                <Link href={`/auction/${a.id}`} className="block aspect-square w-20 overflow-hidden rounded-sm border border-stone-200">
                  <JewelImage seed={a.id} category={a.category} className="h-full w-full" alt={a.title} />
                </Link>
                <div className="flex-1">
                  <Link href={`/auction/${a.id}`} className="text-sm font-medium text-onyx hover:text-gold">
                    {a.title}
                  </Link>
                  <p className="text-xs text-stone-500">{a.category} · qty 1 <FunctionMark id="F6.2" className="ml-1" /></p>
                </div>
                <div className="text-right">
                  <div className="font-serif text-lg">{formatPrice(a.buyItNow ?? a.currentBid, currency)}</div>
                  <button onClick={() => removeFromCart(a.id)} className="mt-1 inline-flex items-center gap-1 text-xs text-stone-500 hover:text-alert">
                    <Trash2 className="h-3.5 w-3.5" /> Remove <FunctionMark id="F6.3" className="ml-1" />
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex flex-wrap gap-3 text-xs text-stone-500">
            <span className="rounded-sm border border-stone-300 px-2 py-1">Cart saved for 30 days <FunctionMark id="F6.6" /></span>
            <span className="rounded-sm border border-stone-300 px-2 py-1">Combine multiple wins into one shipment <FunctionMark id="F7.10" /></span>
          </div>

          {/* One-click upsells */}
          <div className="mt-6 space-y-3">
            <h2 className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[color:var(--color-stone-500)]">
              Add to your order
              <V2Badge tone="new" />
            </h2>

            {/* Shipping protection */}
            <button
              type="button"
              onClick={() => {
                setShipProtect((v) => !v);
                pushToast({ title: shipProtect ? "Shipping protection removed" : "Shipping protection added", body: "Lost, stolen, or damaged in transit — fully covered.", tone: "success" });
              }}
              className={cn(
                "group flex w-full items-center gap-4 rounded-xl p-5 text-left transition-all",
                shipProtect
                  ? "bg-[color:var(--color-success)]/8 ring-2 ring-[color:var(--color-success)]"
                  : "card-elev hover:-translate-y-0.5 ring-1 ring-[color:var(--color-line)]"
              )}
            >
              <span className={cn(
                "inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full transition-colors",
                shipProtect ? "bg-[color:var(--color-success)] text-white" : "bg-[color:var(--color-success)]/10 text-[color:var(--color-success)]"
              )}>
                {shipProtect ? <Check className="h-5 w-5" strokeWidth={2} /> : <Shield className="h-5 w-5" strokeWidth={1.5} />}
              </span>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-serif text-lg text-[color:var(--color-onyx)]">Shipping protection</h3>
                  <span className="rounded-full bg-[color:var(--color-success)]/10 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-[color:var(--color-success)]">Recommended</span>
                </div>
                <p className="mt-1 text-[13px] leading-snug text-[color:var(--color-stone-600)]">
                  Full reimbursement if your package is lost, stolen, or damaged in transit. Filing takes 60 seconds.
                </p>
                <div className="mt-1 text-[11px] text-[color:var(--color-stone-400)]">
                  98% of jewelry buyers add this · powered by Route insurance
                </div>
              </div>
              <div className="flex flex-col items-end gap-1.5 shrink-0">
                <div className="font-serif text-xl text-[color:var(--color-onyx)]">+{formatPrice(Math.max(4.99, subtotal * 0.012), currency)}</div>
                <div className={cn("rounded-full px-3 py-1 text-[11px] font-semibold transition-colors", shipProtect ? "bg-[color:var(--color-success)] text-white" : "bg-[color:var(--color-onyx)] text-[color:var(--color-cream)] group-hover:bg-[color:var(--color-ink)]")}>
                  {shipProtect ? "✓ Added" : "+ One-click add"}
                </div>
              </div>
            </button>

            {/* Faster delivery */}
            <button
              type="button"
              onClick={() => {
                setFastDelivery((v) => !v);
                pushToast({ title: fastDelivery ? "Standard delivery restored" : "Express delivery added", body: "Arrives next business day with signature.", tone: "success" });
              }}
              className={cn(
                "group flex w-full items-center gap-4 rounded-xl p-5 text-left transition-all",
                fastDelivery
                  ? "bg-[color:var(--color-gold)]/10 ring-2 ring-[color:var(--color-gold)]"
                  : "card-elev hover:-translate-y-0.5 ring-1 ring-[color:var(--color-line)]"
              )}
            >
              <span className={cn(
                "inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full transition-colors",
                fastDelivery ? "bg-[color:var(--color-gold)] text-[color:var(--color-onyx)]" : "bg-[color:var(--color-gold)]/15 text-[color:var(--color-gold)]"
              )}>
                {fastDelivery ? <Check className="h-5 w-5" strokeWidth={2} /> : <Zap className="h-5 w-5" strokeWidth={1.5} />}
              </span>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-serif text-lg text-[color:var(--color-onyx)]">Express delivery</h3>
                  <span className="rounded-full bg-[color:var(--color-gold)]/15 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-[color:var(--color-onyx)]">Fastest</span>
                </div>
                <p className="mt-1 text-[13px] leading-snug text-[color:var(--color-stone-600)]">
                  Arrives next business day, fully insured, with adult signature on delivery. Order by 2pm HST today.
                </p>
                <div className="mt-1 text-[11px] text-[color:var(--color-stone-400)]">
                  vs. 3–5 day standard · save 2–4 days
                </div>
              </div>
              <div className="flex flex-col items-end gap-1.5 shrink-0">
                <div className="font-serif text-xl text-[color:var(--color-onyx)]">+{formatPrice(19.99, currency)}</div>
                <div className={cn("rounded-full px-3 py-1 text-[11px] font-semibold transition-colors", fastDelivery ? "bg-[color:var(--color-gold)] text-[color:var(--color-onyx)]" : "bg-[color:var(--color-onyx)] text-[color:var(--color-cream)] group-hover:bg-[color:var(--color-ink)]")}>
                  {fastDelivery ? "✓ Added" : <><Plus className="mr-0.5 inline h-3 w-3" />One-click add</>}
                </div>
              </div>
            </button>
          </div>
        </div>

        <aside className="lg:sticky lg:top-32 lg:self-start">
          <div className="card p-6">
            <h2 className="font-serif text-xl text-onyx">Order summary</h2>

            <div className="mt-4 hairline pt-4">
              <label className="label flex items-center gap-2">
                <Tag className="h-3.5 w-3.5" /> Coupon code <FunctionMark id="F6.4" />
              </label>
              <div className="flex gap-2">
                <input value={coupon} onChange={(e) => setCoupon(e.target.value.toUpperCase())} placeholder="ESTATE10" className="input flex-1" />
                <button
                  onClick={() => {
                    if (coupon === "ESTATE10") { setCouponApplied({ code: coupon, pct: 10 }); pushToast({ title: "10% coupon applied", tone: "success" }); }
                    else pushToast({ title: "Invalid code", body: "Try ESTATE10 for 10% off in the demo.", tone: "alert" });
                  }}
                  className="btn btn-outline"
                >Apply</button>
              </div>
              {couponApplied ? (
                <p className="mt-1 text-xs text-success">{couponApplied.code} · {couponApplied.pct}% off</p>
              ) : null}
            </div>

            <div className="mt-4">
              <label className="label flex items-center gap-2">
                <Coins className="h-3.5 w-3.5" /> Use store points <FunctionMark id="F6.5" />
              </label>
              <input
                type="range" min="0" max={ME.points} step="100"
                value={points}
                onChange={(e) => setPoints(parseInt(e.target.value))}
                className="w-full accent-gold"
              />
              <div className="mt-1 flex justify-between text-xs text-stone-500">
                <span>{points.toLocaleString()} points</span>
                <span>−{formatPrice(pointsAmt, currency)}</span>
              </div>
            </div>

            <dl className="mt-5 hairline space-y-2 pt-4 text-sm">
              <div className="flex justify-between"><dt className="text-stone-500">Subtotal</dt><dd>{formatPrice(subtotal, currency)}</dd></div>
              {couponAmt > 0 && <div className="flex justify-between text-success"><dt>Coupon</dt><dd>−{formatPrice(couponAmt, currency)}</dd></div>}
              {pointsAmt > 0 && <div className="flex justify-between text-success"><dt>Points</dt><dd>−{formatPrice(pointsAmt, currency)}</dd></div>}
              <div className="flex justify-between text-stone-500">
                <dt className="flex items-center gap-1">
                  Buyer fee (7.17%)
                  <V2Badge tone="confirm" label="CONFIRM" />
                </dt>
                <dd>{formatPrice(fee, currency)}</dd>
              </div>
              <p className="text-xs text-stone-400">
                Surfaced in cart instead of at checkout — addresses Trustpilot complaint about hidden fees.
                <FunctionMark id="F7.4" className="ml-1" />
              </p>
              {shipProtect ? (
                <div className="flex justify-between text-[color:var(--color-success)]">
                  <dt className="flex items-center gap-1"><Shield className="h-3 w-3" /> Shipping protection</dt>
                  <dd>{formatPrice(protectAmt, currency)}</dd>
                </div>
              ) : null}
              {fastDelivery ? (
                <div className="flex justify-between text-[color:var(--color-onyx)]">
                  <dt className="flex items-center gap-1"><Zap className="h-3 w-3 text-[color:var(--color-gold)]" /> Express delivery</dt>
                  <dd>{formatPrice(fastDelAmt, currency)}</dd>
                </div>
              ) : null}
              <div className="hairline flex justify-between pt-2 font-serif text-xl text-onyx">
                <dt>Total</dt><dd>{formatPrice(total, currency)}</dd>
              </div>
            </dl>

            <Link href="/checkout" className="btn btn-primary mt-5 w-full">Proceed to checkout</Link>
            <p className="mt-2 text-center text-xs text-stone-500">Shipping calculated next</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
