"use client";

import { useState } from "react";
import { Save, AlertOctagon, RefreshCw, Pause, Ban, Tag } from "lucide-react";
import { EditDrawer } from "./EditDrawer";
import { JewelImage } from "@/components/JewelImage";
import { CountdownTimer } from "@/components/auction/CountdownTimer";
import { FunctionMark } from "@/components/v2/FunctionMark";
import { V2Badge } from "@/components/v2/Badge";
import type { Auction } from "@/lib/mock/auctions";
import { useApp } from "@/components/AppProvider";
import { formatPrice, maskBidder, cn } from "@/lib/utils";

type Tab = "schedule" | "pricing" | "rules" | "bids";

const TABS: { id: Tab; label: string; mark: string }[] = [
  { id: "schedule", label: "Schedule", mark: "A3.1" },
  { id: "pricing", label: "Pricing", mark: "A3.7" },
  { id: "rules", label: "Bid rules", mark: "A3.9" },
  { id: "bids", label: "Live bids", mark: "A3.12" },
];

export function AuctionEditDrawer({ auction, open, onClose }: { auction: Auction | null; open: boolean; onClose: () => void }) {
  const { currency, pushToast } = useApp();
  const [tab, setTab] = useState<Tab>("schedule");

  if (!auction) return null;

  const save = () => {
    pushToast({ title: `Auction ${`JR-${auction.id}`} updated`, body: "Audit entry created.", tone: "success" });
    onClose();
  };

  const dangerAction = (label: string, mark: string) => () => {
    pushToast({ title: label, body: `Confirmed (demo) · audit entry created · ${mark}`, tone: "alert" });
  };

  return (
    <EditDrawer
      open={open}
      onClose={onClose}
      subtitle={`JR-${auction.id} · ${auction.bidCount} bids · ${auction.watcherCount} watchers`}
      title={auction.title}
      footer={
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <button onClick={dangerAction("Auction paused", "A3.4")} className="btn btn-ghost text-xs">
              <Pause className="h-3.5 w-3.5" strokeWidth={1.5} /> Pause <FunctionMark id="A3.4" />
            </button>
            <button onClick={dangerAction("Auction force-ended", "A3.13")} className="btn btn-ghost text-xs text-[color:var(--color-rose)]">
              <AlertOctagon className="h-3.5 w-3.5" strokeWidth={1.5} /> Force end <FunctionMark id="A3.13" />
            </button>
            <button onClick={dangerAction("Auction cancelled", "A3.4")} className="btn btn-ghost text-xs text-[color:var(--color-alert)]">
              <Ban className="h-3.5 w-3.5" strokeWidth={1.5} /> Cancel
            </button>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={onClose} className="btn btn-ghost text-sm">Close</button>
            <button onClick={save} className="btn btn-primary text-sm">
              <Save className="h-4 w-4" strokeWidth={1.5} /> Save changes
            </button>
          </div>
        </div>
      }
    >
      {/* Hero summary */}
      <div className="mb-6 flex items-center gap-5 rounded-2xl bg-white p-5 ring-1 ring-[color:var(--color-line)]">
        <div className="aspect-square h-24 shrink-0 overflow-hidden rounded-xl">
          <JewelImage seed={auction.id} category={auction.category} className="h-full w-full" alt="" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[color:var(--color-rose)]/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[color:var(--color-rose)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--color-rose)] pulse-rose" />
              Live
            </span>
            <span className="text-[12px] text-[color:var(--color-stone-500)]">ends in <CountdownTimer endsAt={auction.endsAt} /></span>
          </div>
          <div className="mt-2 grid grid-cols-3 gap-3">
            <div>
              <div className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[color:var(--color-stone-500)]">Current</div>
              <div className="font-serif text-xl">{formatPrice(auction.currentBid, currency)}</div>
            </div>
            <div>
              <div className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[color:var(--color-stone-500)]">Reserve</div>
              <div className={cn("font-serif text-xl", auction.reserveMet ? "text-[color:var(--color-success)]" : "text-[color:var(--color-stone-400)]")}>
                {auction.reserveMet ? "Met" : "Not met"}
              </div>
            </div>
            <div>
              <div className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[color:var(--color-stone-500)]">Buy It Now</div>
              <div className="font-serif text-xl">{auction.buyItNow ? formatPrice(auction.buyItNow, currency) : "—"}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <nav className="mb-6 flex gap-1 rounded-full bg-white p-1 ring-1 ring-[color:var(--color-line)]">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={cn(
              "flex flex-1 items-center justify-center gap-1.5 rounded-full px-3 py-2 text-[12px] font-medium transition-all",
              tab === t.id ? "bg-[color:var(--color-onyx)] text-[color:var(--color-cream)]" : "text-[color:var(--color-stone-600)] hover:text-[color:var(--color-onyx)]"
            )}
          >
            {t.label}
            <FunctionMark id={t.mark} />
          </button>
        ))}
      </nav>

      {tab === "schedule" && (
        <div className="space-y-4">
          <div className="card p-5">
            <h3 className="mb-3 font-serif text-base text-[color:var(--color-onyx)]">Schedule <FunctionMark id="A3.1" className="ml-1" /></h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label">Start time</label>
                <input type="datetime-local" defaultValue={new Date(auction.startsAt).toISOString().slice(0, 16)} className="input" />
              </div>
              <div>
                <label className="label">End time</label>
                <input type="datetime-local" defaultValue={new Date(auction.endsAt).toISOString().slice(0, 16)} className="input" />
                <p className="mt-1 text-[10px] text-[color:var(--color-stone-400)]"><FunctionMark id="A3.3" /></p>
              </div>
              <div className="sm:col-span-2">
                <label className="label">Reference timezone</label>
                <select defaultValue="HST" className="input">
                  <option>Pacific/Honolulu (HST)</option>
                  <option>UTC</option>
                  <option>America/New_York (ET)</option>
                </select>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2 rounded-xl bg-amber-50 p-3 text-[11px] text-amber-800 ring-1 ring-amber-200">
              <AlertOctagon className="h-3.5 w-3.5 shrink-0" />
              Auction has {auction.bidCount} bids — end-time changes trigger a notification to all watchers and a SuperAdmin re-confirm per A3.3.
            </div>
          </div>

          <div className="card p-5">
            <h3 className="mb-3 font-serif text-base text-[color:var(--color-onyx)]">Lifecycle <FunctionMark id="S1.1" className="ml-1" /></h3>
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between rounded-lg bg-[color:var(--color-cream-soft)] px-3 py-2">
                <span>Auto-publish on schedule</span>
                <FunctionMark id="S1.1" />
              </div>
              <div className="flex items-center justify-between rounded-lg bg-[color:var(--color-cream-soft)] px-3 py-2">
                <span>Auto-end at expiry</span>
                <FunctionMark id="S1.2" />
              </div>
              <div className="flex items-center justify-between rounded-lg bg-[color:var(--color-cream-soft)] px-3 py-2">
                <span>Auto-create invoice for winner</span>
                <FunctionMark id="S1.3" />
              </div>
              <div className="flex items-center justify-between rounded-lg bg-[color:var(--color-cream-soft)] px-3 py-2">
                <span className="flex items-center gap-2">Auto-charge winner&apos;s saved card <V2Badge tone="new" /></span>
                <FunctionMark id="S1.4" />
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === "pricing" && (
        <div className="card p-5">
          <h3 className="mb-3 font-serif text-base text-[color:var(--color-onyx)]">Pricing</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label">Start price <FunctionMark id="A3.1" /></label>
              <input defaultValue={auction.startingBid} className="input" />
            </div>
            <div>
              <label className="label">Reserve price <FunctionMark id="A3.7" /></label>
              <input placeholder="hidden" defaultValue="1200" className="input" />
            </div>
            <div>
              <label className="label">Buy It Now <FunctionMark id="A3.8" /></label>
              <input defaultValue={auction.buyItNow ?? ""} placeholder="optional" className="input" />
            </div>
            <div>
              <label className="label">Best Offer minimum %</label>
              <input defaultValue="60" className="input" />
              <p className="mt-1 text-[10px] text-[color:var(--color-stone-400)]"><FunctionMark id="A7.4" /></p>
            </div>
          </div>
        </div>
      )}

      {tab === "rules" && (
        <div className="space-y-4">
          <div className="card p-5">
            <h3 className="mb-3 font-serif text-base text-[color:var(--color-onyx)]">Bid increment tier <FunctionMark id="A3.9" className="ml-1" /></h3>
            <select defaultValue="standard" className="input">
              <option value="standard">Standard ($1 → $25 step, $25 → $100 step…)</option>
              <option value="fine">Fine art (10% step)</option>
              <option value="custom">Custom (define below)</option>
            </select>
          </div>

          <div className="card p-5">
            <h3 className="mb-3 font-serif text-base text-[color:var(--color-onyx)]">Anti-snipe <FunctionMark id="A3.10" className="ml-1" /></h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label">Trigger window</label>
                <input defaultValue="5 minutes" className="input" />
              </div>
              <div>
                <label className="label">Extend by</label>
                <input defaultValue="60 seconds" className="input" />
              </div>
            </div>
            <div className="mt-3 rounded-xl bg-[color:var(--color-cream-soft)] p-3 text-[11px] text-[color:var(--color-stone-600)]">
              When a bid is placed in the last 5 minutes, the auction extends by 60s. Repeats up to 12 times.
            </div>
          </div>

          <div className="card p-5">
            <h3 className="mb-3 font-serif text-base text-[color:var(--color-onyx)]">Fraud monitor <FunctionMark id="A3.16" className="ml-1" /></h3>
            <div className="flex items-center gap-3 rounded-xl bg-[color:var(--color-success)]/8 p-3 text-[12px] text-[color:var(--color-success)] ring-1 ring-[color:var(--color-success)]/30">
              <RefreshCw className="h-3.5 w-3.5" strokeWidth={1.5} />
              No anomalies detected on this auction. Last scan: 12 seconds ago.
              <V2Badge tone="new" className="ml-auto" />
            </div>
          </div>
        </div>
      )}

      {tab === "bids" && (
        <div className="card overflow-hidden">
          <div className="flex items-center justify-between border-b border-[color:var(--color-line)] px-5 py-3">
            <h3 className="font-serif text-base text-[color:var(--color-onyx)]">Live bid log</h3>
            <FunctionMark id="A3.12" />
          </div>
          <ul className="scrollbar-thin max-h-96 divide-y divide-[color:var(--color-line)] overflow-y-auto text-sm">
            {auction.bids.slice(0, 30).map((b, i) => (
              <li key={i} className="flex items-center justify-between gap-4 px-5 py-2.5">
                <span className="font-mono text-[11px] text-[color:var(--color-stone-500)]">
                  {new Date(b.at).toLocaleString(undefined, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}
                </span>
                <span className="flex-1 text-[color:var(--color-stone-700)]">{maskBidder(b.bidder)}</span>
                <span className="font-medium text-[color:var(--color-onyx)]">{formatPrice(b.amount, currency)}</span>
                <button
                  onClick={dangerAction(`Bid ${formatPrice(b.amount, currency)} cancelled`, "A3.11")}
                  className="rounded-full p-1.5 text-[color:var(--color-stone-400)] hover:bg-[color:var(--color-line-soft)] hover:text-[color:var(--color-alert)]"
                  title="Cancel this bid"
                >
                  <Ban className="h-3.5 w-3.5" strokeWidth={1.5} />
                </button>
              </li>
            ))}
          </ul>
          <div className="border-t border-[color:var(--color-line)] bg-[color:var(--color-cream-soft)] px-5 py-2 text-[10px] text-[color:var(--color-stone-500)]">
            <FunctionMark id="A3.11" /> Per-bid cancellation requires a reason and notifies the bidder.
          </div>
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-2 text-[10px] text-[color:var(--color-stone-400)]">
        <Tag className="h-3 w-3" /> Functions on this drawer:
        <FunctionMark id="A3.1" />
        <FunctionMark id="A3.3" />
        <FunctionMark id="A3.4" />
        <FunctionMark id="A3.5" />
        <FunctionMark id="A3.7" />
        <FunctionMark id="A3.8" />
        <FunctionMark id="A3.9" />
        <FunctionMark id="A3.10" />
        <FunctionMark id="A3.11" />
        <FunctionMark id="A3.12" />
        <FunctionMark id="A3.13" />
        <FunctionMark id="A3.16" />
      </div>
    </EditDrawer>
  );
}
