"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { CreditCard, MapPin, User, Heart, Gavel, Trophy, ShoppingBag, Coins, Tag, Bell, Crown, Share2, Search, Sparkles, Copy } from "lucide-react";
import { ME } from "@/lib/mock/customers";
import { AUCTIONS } from "@/lib/mock/auctions";
import { ORDERS, STATUS_LABEL } from "@/lib/mock/orders";
import { OFFERS } from "@/lib/mock/offers";
import { useApp } from "@/components/AppProvider";
import { AuctionCard } from "@/components/auction/AuctionCard";
import { FunctionMark } from "@/components/v2/FunctionMark";
import { V2Badge } from "@/components/v2/Badge";
import { formatPrice, cn } from "@/lib/utils";

const TABS = [
  { id: "profile", label: "Profile", icon: User, mark: "F5.1" },
  { id: "loyalty", label: "Loyalty", icon: Crown, mark: "F5.11" },
  { id: "addresses", label: "Addresses", icon: MapPin, mark: "F5.2" },
  { id: "payments", label: "Payments", icon: CreditCard, mark: "F5.3" },
  { id: "active", label: "Active bids", icon: Gavel, mark: "F5.4" },
  { id: "won", label: "Won", icon: Trophy, mark: "F5.5" },
  { id: "watchlist", label: "Watchlist", icon: Heart, mark: "F5.6" },
  { id: "orders", label: "Orders", icon: ShoppingBag, mark: "F5.7" },
  { id: "points", label: "Points", icon: Coins, mark: "F5.8" },
  { id: "offers", label: "Best Offers", icon: Tag, mark: "F5.9" },
  { id: "saved", label: "Saved searches", icon: Search, mark: "F2.9" },
  { id: "referral", label: "Referrals", icon: Share2, mark: "F5.12" },
  { id: "notifications", label: "Notifications", icon: Bell, mark: "F5.10" },
] as const;

type TabId = (typeof TABS)[number]["id"];

export default function AccountPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-screen-2xl px-6 py-12 text-sm text-stone-500">Loading…</div>}>
      <AccountInner />
    </Suspense>
  );
}

function AccountInner() {
  const params = useSearchParams();
  const initial = (params.get("tab") as TabId) || "profile";
  const [tab, setTab] = useState<TabId>(initial);
  const { watchlist, currency, pushToast } = useApp();

  return (
    <div className="mx-auto max-w-screen-2xl px-4 py-8 lg:px-6">
      <div className="mb-6">
        <p className="text-xs uppercase tracking-widest text-stone-500">My account</p>
        <h1 className="font-serif text-3xl text-onyx lg:text-4xl">Welcome, {ME.name.split(" ")[0]}</h1>
        <p className="mt-1 text-sm text-stone-500">VIP since {new Date(ME.joined).getFullYear()} · {ME.points.toLocaleString()} points · {formatPrice(ME.totalSpent, currency)} lifetime</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
        <aside>
          <nav className="card overflow-hidden">
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={cn(
                  "flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm transition-colors",
                  tab === t.id ? "bg-onyx text-ivory" : "text-stone-700 hover:bg-stone-100"
                )}
              >
                <t.icon className="h-4 w-4" />
                <span className="flex-1">{t.label}</span>
                {t.id === "watchlist" && watchlist.length > 0 ? (
                  <span className={cn("rounded-full px-1.5 py-0.5 text-[10px]", tab === t.id ? "bg-gold text-onyx" : "bg-stone-200 text-stone-700")}>
                    {watchlist.length}
                  </span>
                ) : null}
              </button>
            ))}
          </nav>
        </aside>

        <div>
          {tab === "profile" && (
            <div className="card p-6">
              <div className="mb-3 flex items-center gap-2">
                <h2 className="font-serif text-xl text-onyx">Profile</h2>
                <FunctionMark id="F5.1" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="label">Name</label>
                  <input defaultValue={ME.name} className="input" />
                </div>
                <div>
                  <label className="label">Email</label>
                  <input defaultValue={ME.email} className="input" />
                </div>
                <div>
                  <label className="label">Phone</label>
                  <input defaultValue="+1 (415) 555-0142" className="input" />
                </div>
                <div>
                  <label className="label">Country</label>
                  <input defaultValue={ME.country} className="input" />
                </div>
              </div>
              <button onClick={() => pushToast({ title: "Profile saved (demo)", tone: "success" })} className="btn btn-primary mt-4">Save changes</button>
            </div>
          )}

          {tab === "addresses" && (
            <div className="card p-6">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="font-serif text-xl text-onyx">Address book</h2>
                <FunctionMark id="F5.2" />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {[{ label: "Home (default)", line: "1820 Pacific Ave, San Francisco, CA 94109" }, { label: "Office", line: "44 Tehama St, San Francisco, CA 94105" }].map((a) => (
                  <div key={a.label} className="rounded-sm border border-stone-200 p-4">
                    <div className="text-xs uppercase tracking-wider text-stone-500">{a.label}</div>
                    <p className="mt-1 text-sm text-onyx">{a.line}</p>
                    <div className="mt-3 flex gap-2 text-xs">
                      <button className="text-onyx underline-offset-4 hover:underline">Edit</button>
                      <button className="text-stone-500 hover:text-alert">Delete</button>
                    </div>
                  </div>
                ))}
                <button onClick={() => pushToast({ title: "Add address (demo)" })} className="rounded-sm border border-dashed border-stone-300 p-4 text-sm text-stone-500 hover:border-gold hover:text-onyx">
                  + Add new address
                </button>
              </div>
            </div>
          )}

          {tab === "payments" && (
            <div className="card p-6">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="font-serif text-xl text-onyx">Saved payments</h2>
                <span className="flex items-center gap-2"><V2Badge tone="improved" label="Stripe vault" /><FunctionMark id="F5.3" /></span>
              </div>
              <p className="mb-4 text-xs text-stone-500">Card details are vaulted by Stripe. JewelryRoom never stores raw card numbers — meets PCI-DSS SAQ A scope.</p>
              <div className="grid gap-3 sm:grid-cols-2">
                {[{ b: "Visa", n: "•••• 6411", e: "08 / 28" }, { b: "Mastercard", n: "•••• 2199", e: "11 / 26" }].map((c) => (
                  <div key={c.n} className="rounded-sm border border-stone-200 bg-onyx p-4 text-ivory">
                    <div className="flex justify-between">
                      <span className="text-xs uppercase tracking-wider text-stone-400">{c.b}</span>
                      <span className="text-xs text-stone-400">{c.e}</span>
                    </div>
                    <p className="mt-3 font-mono text-lg">{c.n}</p>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs text-stone-500">
                <input type="checkbox" defaultChecked className="mr-2 accent-gold" />
                Auto-charge default card when I win an auction
                <FunctionMark id="S1.4" className="ml-2" />
              </p>
            </div>
          )}

          {tab === "active" && (
            <div className="card p-6">
              <div className="mb-3 flex items-center gap-2"><h2 className="font-serif text-xl text-onyx">Active bids</h2><FunctionMark id="F5.4" /></div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {AUCTIONS.slice(0, 3).map((a) => <AuctionCard key={a.id} auction={a} />)}
              </div>
            </div>
          )}

          {tab === "won" && (
            <div className="card p-6">
              <div className="mb-3 flex items-center gap-2"><h2 className="font-serif text-xl text-onyx">Won — pending payment</h2><FunctionMark id="F5.5" /></div>
              <ul className="divide-y divide-stone-200 text-sm">
                {ORDERS.filter((o) => o.status === "new").map((o) => (
                  <li key={o.id} className="flex items-center justify-between py-3">
                    <div>
                      <div className="font-medium text-onyx">{o.items[0].title}</div>
                      <div className="text-xs text-stone-500">{o.id} · placed {new Date(o.placedAt).toLocaleDateString()}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium text-onyx">{formatPrice(o.total, currency)}</div>
                      <button onClick={() => pushToast({ title: "Continuing checkout (demo)", tone: "success" })} className="text-xs text-onyx underline-offset-4 hover:underline">Pay now</button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {tab === "watchlist" && (
            <div className="card p-6">
              <div className="mb-3 flex items-center gap-2"><h2 className="font-serif text-xl text-onyx">My watchlist</h2><FunctionMark id="F5.6" /></div>
              {watchlist.length === 0 ? (
                <p className="text-sm text-stone-500">Your watchlist is empty. Tap the heart on any auction to start tracking.</p>
              ) : (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {AUCTIONS.filter((a) => watchlist.includes(a.id)).map((a) => <AuctionCard key={a.id} auction={a} />)}
                </div>
              )}
            </div>
          )}

          {tab === "orders" && (
            <div className="card overflow-hidden">
              <div className="flex items-center gap-2 px-6 py-4">
                <h2 className="font-serif text-xl text-onyx">Order history</h2><FunctionMark id="F5.7" />
              </div>
              <table className="w-full text-sm">
                <thead className="bg-stone-50 text-xs uppercase tracking-wider text-stone-500">
                  <tr>
                    <th className="px-6 py-2 text-left">Order</th>
                    <th className="px-6 py-2 text-left">Item</th>
                    <th className="px-6 py-2 text-left">Status</th>
                    <th className="px-6 py-2 text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200">
                  {ORDERS.slice(0, 5).map((o) => (
                    <tr key={o.id} className="hover:bg-stone-50">
                      <td className="px-6 py-3 font-mono text-xs text-stone-500">{o.id}</td>
                      <td className="px-6 py-3 text-onyx">{o.items[0].title}</td>
                      <td className="px-6 py-3"><span className="rounded-sm bg-stone-100 px-2 py-0.5 text-xs">{STATUS_LABEL[o.status]}</span></td>
                      <td className="px-6 py-3 text-right font-medium">{formatPrice(o.total, currency)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {tab === "points" && (
            <div className="card p-6">
              <div className="mb-3 flex items-center gap-2"><h2 className="font-serif text-xl text-onyx">Loyalty points</h2><FunctionMark id="F5.8" /></div>
              <div className="rounded-sm bg-onyx p-6 text-center text-ivory">
                <div className="text-xs uppercase tracking-wider text-stone-400">Available balance</div>
                <div className="mt-1 font-serif text-5xl text-gold">{ME.points.toLocaleString()}</div>
                <div className="mt-1 text-xs text-stone-400">≈ {formatPrice(ME.points / 100, currency)} discount</div>
              </div>
              <p className="mt-4 text-sm text-stone-600">Earn 1 point for every $1 spent. Redeem any time at checkout (1 point = $0.01).</p>
            </div>
          )}

          {tab === "offers" && (
            <div className="card p-6">
              <div className="mb-3 flex items-center gap-2"><h2 className="font-serif text-xl text-onyx">My Best Offers</h2><FunctionMark id="F5.9" /></div>
              <ul className="divide-y divide-stone-200 text-sm">
                {OFFERS.slice(0, 3).map((o) => (
                  <li key={o.id} className="flex items-center justify-between py-3">
                    <div>
                      <div className="font-medium text-onyx">{o.auctionTitle}</div>
                      <div className="text-xs text-stone-500">{o.id} · {new Date(o.submittedAt).toLocaleDateString()}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">{formatPrice(o.amount, currency)}</div>
                      <span className={cn(
                        "rounded-sm px-1.5 py-0.5 text-[10px] uppercase tracking-wider",
                        o.status === "accepted" ? "bg-success/10 text-success" :
                        o.status === "rejected" ? "bg-alert/10 text-alert" :
                        o.status === "countered" ? "bg-gold/15 text-stone-700" :
                        "bg-stone-100 text-stone-500"
                      )}>{o.status}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {tab === "loyalty" && (
            <div className="space-y-5">
              <div className="card-elev relative overflow-hidden p-7">
                <div
                  className="absolute inset-0 opacity-30"
                  style={{ background: "radial-gradient(circle at 80% 20%, var(--color-gold), transparent 60%)" }}
                />
                <div className="relative">
                  <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[color:var(--color-gold)]">
                    <Crown className="h-3 w-3" /> Gold tier · earn 1,160 more points to reach Platinum
                  </div>
                  <div className="mt-2 font-serif text-4xl text-[color:var(--color-onyx)]">{ME.name}</div>
                  <div className="mt-1 text-[12px] text-[color:var(--color-stone-500)]">Member since {new Date(ME.joined).getFullYear()} · {ME.points.toLocaleString()} points · {formatPrice(ME.totalSpent, currency)} lifetime</div>
                  <V2Badge tone="new" className="mt-3" /> <FunctionMark id="F5.11" />

                  {/* Tier progress */}
                  <div className="mt-5">
                    <div className="grid grid-cols-4 gap-2 text-center text-[11px]">
                      {[
                        { name: "Bronze", min: 0, color: "bg-[color:var(--color-stone-400)]" },
                        { name: "Silver", min: 1000, color: "bg-[color:var(--color-stone-300)]" },
                        { name: "Gold", min: 2500, color: "bg-[color:var(--color-gold)]" },
                        { name: "Platinum", min: 10000, color: "bg-[color:var(--color-onyx)]" },
                      ].map((t) => {
                        const reached = ME.points >= t.min;
                        const current = t.name === "Gold";
                        return (
                          <div key={t.name} className={`rounded-lg p-3 ${current ? "bg-[color:var(--color-onyx)] text-[color:var(--color-cream)]" : reached ? "bg-white ring-1 ring-[color:var(--color-line)]" : "bg-[color:var(--color-cream-soft)] text-[color:var(--color-stone-400)]"}`}>
                            <div className={`mx-auto mb-1 h-3 w-3 rounded-full ${t.color}`} />
                            <div className="font-medium">{t.name}</div>
                            <div className={`mt-0.5 text-[10px] ${current ? "text-[color:var(--color-gold)]" : "opacity-60"}`}>{t.min.toLocaleString()}+ pts</div>
                          </div>
                        );
                      })}
                    </div>
                    <div className="relative mt-3 h-2 overflow-hidden rounded-full bg-[color:var(--color-line-soft)]">
                      <div className="absolute inset-y-0 left-0 bg-[color:var(--color-gold)]" style={{ width: `${Math.min(100, (ME.points / 10000) * 100)}%` }} />
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  { p: "Free insured shipping on every order", earned: true },
                  { p: "10% off Buyer&apos;s Premium", earned: true },
                  { p: "Early access to estate weeks (24h)", earned: true },
                  { p: "Dedicated specialist concierge", earned: false, need: "Platinum" },
                  { p: "Annual private viewing in Honolulu", earned: false, need: "Platinum" },
                  { p: "Custom invoice terms (net-15)", earned: false, need: "Platinum" },
                ].map((perk) => (
                  <div key={perk.p} className={`rounded-xl p-4 text-sm ring-1 ${perk.earned ? "bg-white text-[color:var(--color-onyx)] ring-[color:var(--color-line)]" : "bg-[color:var(--color-cream-soft)] text-[color:var(--color-stone-500)] ring-[color:var(--color-line)]"}`}>
                    <div className={`text-[10px] font-semibold uppercase tracking-[0.18em] ${perk.earned ? "text-[color:var(--color-success)]" : "text-[color:var(--color-stone-400)]"}`}>
                      {perk.earned ? "✓ Active" : `Unlock at ${perk.need}`}
                    </div>
                    <p className="mt-1" dangerouslySetInnerHTML={{ __html: perk.p }} />
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "saved" && (
            <div className="card p-6">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="font-serif text-xl text-[color:var(--color-onyx)]">Saved searches</h2>
                <span className="flex items-center gap-2"><V2Badge tone="new" /><FunctionMark id="F2.9" /></span>
              </div>
              <p className="mb-4 text-sm text-[color:var(--color-stone-600)]">Email + SMS alerts for any saved query — fires within 60 seconds of a matching lot going live.</p>
              <ul className="space-y-2">
                {[
                  { q: "Burmese ruby pendant under $3,000", count: 4, mode: ["Email", "SMS"] },
                  { q: "Vintage Rolex Datejust", count: 12, mode: ["Email"] },
                  { q: "Old mine cut diamond, 1ct+, GIA", count: 7, mode: ["SMS"] },
                  { q: "Edwardian platinum brooch", count: 0, mode: ["Email"] },
                ].map((s) => (
                  <li key={s.q} className="flex items-center justify-between gap-3 rounded-xl bg-[color:var(--color-cream-soft)] p-4 ring-1 ring-[color:var(--color-line)]">
                    <div>
                      <div className="font-medium text-[color:var(--color-onyx)]">{s.q}</div>
                      <div className="mt-0.5 flex items-center gap-2 text-[11px] text-[color:var(--color-stone-500)]">
                        <span>Notify via {s.mode.join(" + ")}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {s.count > 0 ? (
                        <span className="rounded-full bg-[color:var(--color-gold)]/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[color:var(--color-onyx)]">{s.count} new</span>
                      ) : null}
                      <button onClick={() => pushToast({ title: "Search updated (demo)", tone: "success" })} className="text-[11px] text-[color:var(--color-stone-500)] hover:text-[color:var(--color-onyx)]">Edit</button>
                    </div>
                  </li>
                ))}
              </ul>
              <button onClick={() => pushToast({ title: "Open browse to save a new search", tone: "success" })} className="btn btn-outline mt-4 w-full text-xs">+ New saved search</button>
            </div>
          )}

          {tab === "referral" && (
            <div className="card-elev p-7">
              <div className="mb-3 flex items-center gap-2">
                <Share2 className="h-5 w-5 text-[color:var(--color-gold)]" strokeWidth={1.5} />
                <h2 className="font-serif text-xl text-[color:var(--color-onyx)]">Refer a collector</h2>
                <V2Badge tone="new" /><FunctionMark id="F5.12" />
              </div>
              <p className="text-sm text-[color:var(--color-stone-600)]">Share your code. They get 500 points on signup, you get 500 points on their first win.</p>

              <div className="mt-5 flex items-center gap-2 rounded-xl bg-[color:var(--color-onyx)] p-4 text-[color:var(--color-cream)]">
                <span className="font-mono text-2xl tracking-[0.2em] text-[color:var(--color-gold)]">ELEN-2026</span>
                <button
                  onClick={() => { navigator.clipboard?.writeText("ELEN-2026").catch(() => {}); pushToast({ title: "Code copied", tone: "success" }); }}
                  className="ml-auto rounded-full bg-white/10 p-2 hover:bg-white/20"
                  aria-label="Copy code"
                >
                  <Copy className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                <div className="rounded-xl bg-[color:var(--color-cream-soft)] p-4">
                  <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[color:var(--color-stone-500)]">Friends invited</div>
                  <div className="mt-1 font-serif text-3xl text-[color:var(--color-onyx)]">7</div>
                </div>
                <div className="rounded-xl bg-[color:var(--color-cream-soft)] p-4">
                  <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[color:var(--color-stone-500)]">Successful wins</div>
                  <div className="mt-1 font-serif text-3xl text-[color:var(--color-onyx)]">3</div>
                </div>
                <div className="rounded-xl bg-[color:var(--color-cream-soft)] p-4">
                  <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[color:var(--color-stone-500)]">Points earned</div>
                  <div className="mt-1 font-serif text-3xl text-[color:var(--color-gold)]">1,500</div>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-2 text-[11px] text-[color:var(--color-stone-500)]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Public profile <FunctionMark id="F5.13" /> · jewelryroom.com/u/eleanora</span>
              </div>
            </div>
          )}

          {tab === "notifications" && (
            <div className="card p-6">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="font-serif text-xl text-onyx">Notification preferences</h2>
                <FunctionMark id="F5.10" />
              </div>
              <ul className="divide-y divide-stone-200">
                {[
                  { l: "Outbid alerts", v: true },
                  { l: "You won", v: true },
                  { l: "Order shipped", v: true },
                  { l: "Best Offer status", v: true },
                  { l: "Newsletter", v: false },
                ].map((p) => (
                  <li key={p.l} className="flex items-center justify-between py-3 text-sm">
                    <span>{p.l}</span>
                    <label className="flex items-center gap-3 text-xs">
                      <span className="text-stone-500">Email</span>
                      <input type="checkbox" defaultChecked={p.v} className="accent-gold" />
                      <span className="text-stone-500">SMS</span>
                      <input type="checkbox" className="accent-gold" />
                      <V2Badge tone="new" /><FunctionMark id="F9.10" />
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
