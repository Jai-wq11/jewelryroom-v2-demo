"use client";

import { useState } from "react";
import { Check, X, Send } from "lucide-react";
import { OFFERS as INITIAL, type Offer } from "@/lib/mock/offers";
import { FunctionMark } from "@/components/v2/FunctionMark";
import { useApp } from "@/components/AppProvider";
import { formatPrice, cn } from "@/lib/utils";

const STATUS_TONE = {
  pending: "bg-stone-100 text-stone-600",
  accepted: "bg-success/10 text-success",
  rejected: "bg-alert/10 text-alert",
  countered: "bg-gold/15 text-stone-700",
};

export default function AdminOffersPage() {
  const { currency, pushToast } = useApp();
  const [offers, setOffers] = useState<Offer[]>(INITIAL);
  const [counter, setCounter] = useState<{ id: string; v: string } | null>(null);

  const update = (id: string, patch: Partial<Offer>) => setOffers((p) => p.map((o) => (o.id === id ? { ...o, ...patch } : o)));

  return (
    <div className="space-y-5">
      <div>
        <p className="text-xs uppercase tracking-widest text-stone-500">Negotiation</p>
        <h1 className="font-serif text-3xl text-onyx">Best Offers</h1>
      </div>

      <div className="card overflow-hidden">
        <div className="flex items-center justify-between border-b border-stone-200 px-5 py-3">
          <h2 className="font-serif text-lg">Incoming offers</h2>
          <FunctionMark id="A7.1" />
        </div>
        <ul className="divide-y divide-stone-200">
          {offers.map((o) => {
            const pct = o.buyItNow ? Math.round((o.amount / o.buyItNow) * 100) : Math.round((o.amount / o.retailPrice) * 100);
            return (
              <li key={o.id} className="px-5 py-4 text-sm">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="font-medium text-onyx">{o.auctionTitle}</div>
                    <div className="text-xs text-stone-500">{o.id} · {o.customerName} · {o.customerEmail}</div>
                    {o.message ? <p className="mt-1 text-xs italic text-stone-600">&ldquo;{o.message}&rdquo;</p> : null}
                  </div>
                  <div className="text-right">
                    <div className="font-serif text-2xl">{formatPrice(o.amount, currency)}</div>
                    <div className="text-xs text-stone-500">
                      {o.buyItNow ? `${pct}% of BIN ${formatPrice(o.buyItNow, currency)}` : `${pct}% of retail ${formatPrice(o.retailPrice, currency)}`}
                    </div>
                    <span className={cn("mt-1 inline-block rounded-sm px-1.5 py-0.5 text-[10px] uppercase tracking-wider", STATUS_TONE[o.status])}>{o.status}</span>
                  </div>
                </div>

                {o.status === "pending" && counter?.id !== o.id ? (
                  <div className="mt-3 flex flex-wrap items-center justify-end gap-2">
                    <button onClick={() => { update(o.id, { status: "rejected" }); pushToast({ title: "Offer rejected (demo)" }); }} className="btn btn-ghost text-xs"><X className="h-3.5 w-3.5" /> Reject</button>
                    <button onClick={() => setCounter({ id: o.id, v: String(Math.round(o.amount * 1.1)) })} className="btn btn-outline text-xs"><Send className="h-3.5 w-3.5" /> Counter <FunctionMark id="A7.3" /></button>
                    <button onClick={() => { update(o.id, { status: "accepted" }); pushToast({ title: "Offer accepted — invoice queued (demo)", tone: "success" }); }} className="btn btn-primary text-xs"><Check className="h-3.5 w-3.5" /> Accept <FunctionMark id="A7.2" /></button>
                  </div>
                ) : counter?.id === o.id ? (
                  <div className="mt-3 flex items-center justify-end gap-2">
                    <span className="text-xs text-stone-500">Counter at:</span>
                    <input value={counter.v} onChange={(e) => setCounter({ ...counter, v: e.target.value })} className="input w-32 text-right text-sm" />
                    <button onClick={() => setCounter(null)} className="btn btn-ghost text-xs">Cancel</button>
                    <button
                      onClick={() => { update(o.id, { status: "countered" }); setCounter(null); pushToast({ title: `Counter sent at ${formatPrice(parseFloat(counter.v), currency)}`, tone: "success" }); }}
                      className="btn btn-primary text-xs"
                    >Send counter</button>
                  </div>
                ) : null}
              </li>
            );
          })}
        </ul>
      </div>

      <div className="card p-4 text-xs text-stone-500">
        <div className="mb-2 flex items-center gap-2">
          <h3 className="text-sm font-semibold text-onyx">Auto-rules</h3>
          <FunctionMark id="A7.4" />
        </div>
        <p>Auto-accept offers ≥ <strong className="text-onyx">85%</strong> of Buy It Now. Auto-reject offers ≤ <strong className="text-onyx">40%</strong>. Everything in between routes here.</p>
      </div>
    </div>
  );
}
