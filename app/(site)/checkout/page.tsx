"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, CreditCard, Building2, Wallet, Gift, Leaf, Calendar, Smartphone } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { AUCTIONS } from "@/lib/mock/auctions";
import { ME } from "@/lib/mock/customers";
import { FunctionMark } from "@/components/v2/FunctionMark";
import { V2Badge } from "@/components/v2/Badge";
import { formatPrice, cn } from "@/lib/utils";

const CARRIERS = [
  { id: "usps", name: "USPS Priority", days: "3–5", price: 12.50 },
  { id: "fedex", name: "FedEx 2-Day", days: "2", price: 24.00 },
  { id: "ups", name: "UPS Ground", days: "3–7", price: 14.25 },
  { id: "dhl", name: "DHL Express International", days: "2–4", price: 48.00 },
];

const PAY_METHODS = [
  { id: "stripe", name: "Credit / Debit", icon: CreditCard, mark: "F7.5" },
  { id: "express", name: "Apple / Google Pay", icon: Smartphone, mark: "F7.13", isNew: true },
  { id: "affirm", name: "Pay in installments", icon: Calendar, mark: "F7.11", isNew: true },
  { id: "paypal", name: "PayPal", icon: Wallet, mark: "F7.6" },
  { id: "bank", name: "Bank transfer / COD", icon: Building2, mark: "F7.7" },
  { id: "egift", name: "eGift card", icon: Gift, mark: "F7.8" },
];

export default function CheckoutPage() {
  const { cart, currency, pushToast } = useApp();
  const [carrier, setCarrier] = useState("fedex");
  const [pay, setPay] = useState("stripe");
  const [carbonOffset, setCarbonOffset] = useState(true);
  const [done, setDone] = useState(false);

  const items = AUCTIONS.filter((a) => cart.includes(a.id));
  const subtotal = items.reduce((s, a) => s + (a.buyItNow ?? a.currentBid), 0);
  const ship = CARRIERS.find((c) => c.id === carrier)?.price ?? 0;
  const tax = subtotal * 0.0825;
  const fee = subtotal * 0.0717;
  const carbon = carbonOffset ? 0.40 : 0;
  const total = subtotal + ship + tax + fee + carbon;

  if (done) {
    return (
      <div className="mx-auto max-w-md px-6 py-24 text-center">
        <div className="mx-auto mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-success/10 text-success">
          <Check className="h-8 w-8" />
        </div>
        <h1 className="font-serif text-3xl text-onyx">Order placed</h1>
        <p className="mt-3 text-sm text-stone-600">
          Confirmation #JR-204733 · Payment received via {PAY_METHODS.find((p) => p.id === pay)?.name}.
          A confirmation email is on its way. <FunctionMark id="F7.9" className="ml-1" />
        </p>
        <div className="mt-6 flex flex-col gap-2">
          <Link href="/account?tab=orders" className="btn btn-primary">View order</Link>
          <Link href="/" className="btn btn-ghost">Back to home</Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-md px-6 py-24 text-center">
        <h1 className="font-serif text-3xl text-onyx">Nothing to check out</h1>
        <p className="mt-3 text-sm text-stone-600">Your cart is empty.</p>
        <Link href="/cart" className="btn btn-primary mt-6">Go to cart</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-screen-xl px-4 py-10 lg:px-6">
      <h1 className="mb-6 font-serif text-3xl text-onyx lg:text-4xl">Checkout</h1>

      <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
        <div className="space-y-6">
          {/* Address */}
          <section className="card p-6">
            <div className="mb-3 flex items-center gap-2">
              <h2 className="font-serif text-xl text-onyx">Shipping address</h2>
              <FunctionMark id="F7.1" />
            </div>
            <div className="rounded-sm border border-onyx bg-stone-50 p-4 text-sm">
              <div className="text-xs uppercase tracking-wider text-stone-500">Default · Home</div>
              <p className="mt-1 text-onyx">{ME.name}</p>
              <p className="text-stone-700">1820 Pacific Ave, San Francisco, CA 94109, United States</p>
              <p className="text-stone-700">+1 (415) 555-0142</p>
            </div>
            <button className="mt-2 text-xs text-onyx underline-offset-4 hover:underline">Use different address</button>
          </section>

          {/* Shipping */}
          <section className="card p-6">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-serif text-xl text-onyx">Shipping method</h2>
              <span className="flex items-center gap-2"><V2Badge tone="new" label="Multi-carrier" /><FunctionMark id="F7.2" /></span>
            </div>
            <p className="mb-3 text-xs text-stone-500">Live rates compared across carriers — pick the trade-off you prefer.</p>
            <div className="space-y-2">
              {CARRIERS.map((c) => (
                <label key={c.id} className={cn("flex cursor-pointer items-center justify-between rounded-xl border p-3 text-sm transition-all", carrier === c.id ? "border-[color:var(--color-onyx)] bg-[color:var(--color-cream-soft)]" : "border-[color:var(--color-line)] hover:border-[color:var(--color-stone-400)]")}>
                  <div className="flex items-center gap-3">
                    <input type="radio" name="carrier" checked={carrier === c.id} onChange={() => setCarrier(c.id)} className="accent-[color:var(--color-gold)]" />
                    <div>
                      <div className="font-medium text-[color:var(--color-onyx)]">{c.name}</div>
                      <div className="text-xs text-[color:var(--color-stone-500)]">{c.days} business days · insured up to $50k</div>
                    </div>
                  </div>
                  <div className="font-medium">{formatPrice(c.price, currency)}</div>
                </label>
              ))}
            </div>

            {/* Carbon-neutral toggle */}
            <label className="mt-4 flex cursor-pointer items-center justify-between rounded-xl border border-[color:var(--color-success)]/30 bg-[color:var(--color-success)]/5 p-3 text-sm">
              <div className="flex items-center gap-3">
                <input type="checkbox" checked={carbonOffset} onChange={(e) => setCarbonOffset(e.target.checked)} className="accent-[color:var(--color-success)]" />
                <Leaf className="h-4 w-4 text-[color:var(--color-success)]" strokeWidth={1.5} />
                <div>
                  <div className="font-medium text-[color:var(--color-onyx)]">Carbon-neutral shipping</div>
                  <div className="text-xs text-[color:var(--color-stone-500)]">Verified offset via CarbonClick · {formatPrice(0.40, currency)}</div>
                </div>
              </div>
              <V2Badge tone="new" /><FunctionMark id="F7.12" />
            </label>
          </section>

          {/* Payment */}
          <section className="card p-6">
            <div className="mb-3 flex items-center gap-2">
              <h2 className="font-serif text-xl text-onyx">Payment</h2>
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              {PAY_METHODS.map((m) => (
                <label key={m.id} className={cn("flex cursor-pointer items-center gap-3 rounded-xl border p-3 text-sm transition-all", pay === m.id ? "border-[color:var(--color-onyx)] bg-[color:var(--color-cream-soft)]" : "border-[color:var(--color-line)] hover:border-[color:var(--color-stone-400)]")}>
                  <input type="radio" name="pay" checked={pay === m.id} onChange={() => setPay(m.id)} className="accent-[color:var(--color-gold)]" />
                  <m.icon className="h-4 w-4 text-[color:var(--color-stone-600)]" strokeWidth={1.5} />
                  <span className="flex-1 font-medium">{m.name}</span>
                  {m.isNew ? <V2Badge tone="new" /> : null}
                  <FunctionMark id={m.mark} />
                </label>
              ))}
            </div>

            {pay === "affirm" ? (
              <div className="mt-4 rounded-xl border border-[color:var(--color-gold)]/40 bg-[color:var(--color-gold)]/5 p-4">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-[color:var(--color-gold)]" strokeWidth={1.5} />
                  <h3 className="font-serif text-base">Choose a plan</h3>
                  <V2Badge tone="new" />
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                  {[
                    { mo: 3, apr: "0%" },
                    { mo: 6, apr: "0%" },
                    { mo: 12, apr: "9.99%" },
                  ].map((p) => (
                    <button key={p.mo} className="rounded-lg border border-[color:var(--color-line)] bg-white p-3 text-sm hover:border-[color:var(--color-onyx)]">
                      <div className="font-serif text-lg">{formatPrice(total / p.mo, currency)}</div>
                      <div className="text-[10px] uppercase tracking-[0.16em] text-[color:var(--color-stone-500)]">{p.mo} mo · {p.apr}</div>
                    </button>
                  ))}
                </div>
                <p className="mt-2 text-[11px] text-[color:var(--color-stone-500)]">Powered by Affirm · soft credit check, no impact on score.</p>
              </div>
            ) : pay === "express" ? (
              <div className="mt-4 grid grid-cols-2 gap-2">
                <button className="rounded-xl bg-black px-4 py-3 text-sm font-medium text-white"> Pay</button>
                <button className="rounded-xl bg-[#1a73e8] px-4 py-3 text-sm font-medium text-white">G Pay</button>
              </div>
            ) : pay === "stripe" ? (
              <div className="mt-4 space-y-3 rounded-xl border border-[color:var(--color-line)] bg-[color:var(--color-cream-soft)] p-4">
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="col-span-2">
                    <label className="label">Card number</label>
                    <input className="input bg-white" placeholder="4242 4242 4242 4242" />
                  </div>
                  <div>
                    <label className="label">Expiry</label>
                    <input className="input bg-white" placeholder="MM / YY" />
                  </div>
                  <div>
                    <label className="label">CVC</label>
                    <input className="input bg-white" placeholder="123" />
                  </div>
                </div>
                <p className="text-[11px] text-[color:var(--color-stone-500)]">Powered by Stripe — card details never touch JewelryRoom servers.</p>
              </div>
            ) : null}
          </section>
        </div>

        <aside className="lg:sticky lg:top-32 lg:self-start">
          <div className="card p-6">
            <h2 className="font-serif text-xl text-onyx">Summary</h2>
            <ul className="mt-4 max-h-44 divide-y divide-stone-200 overflow-y-auto text-sm">
              {items.map((a) => (
                <li key={a.id} className="flex items-center justify-between py-2">
                  <span className="line-clamp-1 pr-2 text-onyx">{a.title}</span>
                  <span>{formatPrice(a.buyItNow ?? a.currentBid, currency)}</span>
                </li>
              ))}
            </ul>
            <dl className="mt-4 hairline space-y-2 pt-4 text-sm">
              <div className="flex justify-between"><dt className="text-stone-500">Subtotal</dt><dd>{formatPrice(subtotal, currency)}</dd></div>
              <div className="flex justify-between"><dt className="text-stone-500">Shipping</dt><dd>{formatPrice(ship, currency)}</dd></div>
              <div className="flex justify-between"><dt className="text-stone-500">Tax (8.25%) <FunctionMark id="F7.3" /></dt><dd>{formatPrice(tax, currency)}</dd></div>
              <div className="flex justify-between"><dt className="text-stone-500">Buyer fee (7.17%)</dt><dd>{formatPrice(fee, currency)}</dd></div>
              {carbonOffset ? <div className="flex justify-between text-[color:var(--color-success)]"><dt className="flex items-center gap-1"><Leaf className="h-3 w-3" /> Carbon offset</dt><dd>{formatPrice(carbon, currency)}</dd></div> : null}
              <div className="hairline flex justify-between pt-2 font-serif text-xl text-onyx">
                <dt>Total</dt><dd>{formatPrice(total, currency)}</dd>
              </div>
            </dl>

            <button
              onClick={() => { setDone(true); pushToast({ title: "Payment captured (demo)", body: "Your order has been placed.", tone: "success" }); }}
              className="btn btn-primary mt-5 w-full"
            >
              Place order · {formatPrice(total, currency)}
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
