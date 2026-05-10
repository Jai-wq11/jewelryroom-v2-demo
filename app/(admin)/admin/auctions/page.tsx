"use client";

import { useEffect, useState } from "react";
import { Wifi, AlertOctagon, Calendar, Video, ShieldAlert, Plus } from "lucide-react";
import { AUCTIONS, type Auction } from "@/lib/mock/auctions";
import { AuctionEditDrawer } from "@/components/admin/AuctionEditDrawer";
import { NewAuctionDrawer } from "@/components/admin/NewAuctionDrawer";
import { JewelImage } from "@/components/JewelImage";
import { CountdownTimer } from "@/components/auction/CountdownTimer";
import { FunctionMark } from "@/components/v2/FunctionMark";
import { V2Badge } from "@/components/v2/Badge";
import { useApp } from "@/components/AppProvider";
import { formatPrice } from "@/lib/utils";
import { useNow } from "@/lib/useNow";

const NAMES = ["E***a", "M***s", "P***a", "C***b", "Y***i", "A***e", "T***s", "B***e"];

type StreamEvent = { id: string; line: string; tone: string; at: string };

export default function AdminAuctionsPage() {
  const { currency, pushToast, liveBids, customAuctions } = useApp();
  const [stream, setStream] = useState<StreamEvent[]>([
    { id: "s1", line: "Bid $4,780 on JR-1001 by E***a", tone: "text-success", at: "12s" },
    { id: "s2", line: "Bid $1,240 on JR-1002 by P***a", tone: "text-success", at: "34s" },
    { id: "s3", line: "Anti-snipe extension: JR-1003 +60s", tone: "text-rose", at: "1m" },
  ]);

  useEffect(() => {
    const t = setInterval(() => {
      const a = AUCTIONS[Math.floor(Math.random() * Math.min(8, AUCTIONS.length))];
      const b = NAMES[Math.floor(Math.random() * NAMES.length)];
      const amt = (liveBids[a.id] ?? a.currentBid) * (1 + Math.random() * 0.04);
      setStream((prev) => [
        { id: String(Date.now()), line: `Bid ${formatPrice(amt, currency)} on JR-${a.id} by ${b}`, tone: "text-success", at: "now" },
        ...prev.slice(0, 14),
      ]);
    }, 4000);
    return () => clearInterval(t);
  }, [currency, liveBids]);

  const now = useNow();
  const allAuctions = [...customAuctions, ...AUCTIONS];
  const live = allAuctions.filter((a) => !now || new Date(a.endsAt).getTime() > now);
  const [editing, setEditing] = useState<Auction | null>(null);
  const [creating, setCreating] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[color:var(--color-stone-500)]">Live monitor</p>
          <h1 className="mt-2 font-serif text-4xl text-[color:var(--color-onyx)]">Auctions</h1>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setCreating(true)} className="btn btn-primary text-sm">
            <Plus className="h-4 w-4" strokeWidth={1.5} /> New auction
          </button>
          <button onClick={() => pushToast({ title: "Live room scheduled (demo)", body: "Estate Week Live · Sat 7pm HST", tone: "success" })} className="btn btn-outline text-sm">
            <Video className="h-4 w-4" strokeWidth={1.5} /> Host live room
            <V2Badge tone="new" /><FunctionMark id="A3.15" />
          </button>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[color:var(--color-success)]/10 px-3 py-1.5 text-[11px] text-[color:var(--color-success)]">
            <Wifi className="h-3 w-3" /> WebSocket live
          </span>
        </div>
      </div>

      {/* Fraud / shill bid pace monitor */}
      <div className="card-elev flex items-center gap-3 p-4">
        <ShieldAlert className="h-5 w-5 text-[color:var(--color-rose)]" strokeWidth={1.5} />
        <div className="flex-1 text-[13px]">
          <strong className="text-[color:var(--color-onyx)]">Bid-pace monitor:</strong>
          <span className="ml-2 text-[color:var(--color-stone-600)]">No anomalies in last 1h. Last alert: 3 days ago (account c-007 rate-limited).</span>
        </div>
        <V2Badge tone="new" /><FunctionMark id="A3.16" />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="card overflow-hidden">
          <div className="flex items-center justify-between border-b border-stone-200 px-5 py-3">
            <h2 className="font-serif text-lg text-onyx">Live auctions ({live.length.toLocaleString()})</h2>
            <button className="btn btn-outline text-xs">
              <Calendar className="h-3.5 w-3.5" /> Schedule batch
              <FunctionMark id="A3.6" />
            </button>
          </div>
          <table className="w-full text-sm">
            <thead className="bg-stone-50 text-xs uppercase tracking-wider text-stone-500">
              <tr>
                <th className="px-4 py-2 text-left">Auction</th>
                <th className="px-4 py-2 text-right">Current</th>
                <th className="px-4 py-2 text-right">Bids</th>
                <th className="px-4 py-2 text-right">Ends</th>
                <th className="px-4 py-2 text-center">Reserve</th>
                <th className="px-4 py-2"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200">
              {live.map((a) => (
                <tr key={a.id} onClick={() => setEditing(a)} className="cursor-pointer hover:bg-[color:var(--color-cream-soft)]">
                  <td className="px-4 py-2">
                    <div className="flex items-center gap-3">
                      <span className="block aspect-square h-9 overflow-hidden rounded-sm border border-stone-200">
                        <JewelImage seed={a.id} category={a.category} className="h-full w-full" alt="" />
                      </span>
                      <div>
                        <div className="line-clamp-1 font-medium text-onyx">{a.title}</div>
                        <div className="font-mono text-xs text-stone-400">JR-{a.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-2 text-right font-medium">{formatPrice(liveBids[a.id] ?? a.currentBid, currency)}</td>
                  <td className="px-4 py-2 text-right text-stone-600">{a.bidCount}</td>
                  <td className="px-4 py-2 text-right">
                    <CountdownTimer endsAt={a.endsAt} className="font-mono text-xs text-stone-700" />
                  </td>
                  <td className="px-4 py-2 text-center">
                    {a.reserveMet ? (
                      <span className="text-xs text-success">Met</span>
                    ) : (
                      <span className="text-xs text-stone-400">Not met</span>
                    )}
                  </td>
                  <td className="px-4 py-2 text-right">
                    <button onClick={(e) => { e.stopPropagation(); pushToast({ title: "Force-end requires confirmation (demo)", tone: "alert" }); }} className="text-xs text-[color:var(--color-alert)] hover:underline">
                      <AlertOctagon className="mr-1 inline h-3 w-3" /> Force-end
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <aside>
          <div className="card overflow-hidden">
            <div className="flex items-center justify-between border-b border-stone-200 px-4 py-3">
              <h3 className="font-serif text-base">Bid stream</h3>
              <span className="flex items-center gap-1 text-[10px] text-success">
                <span className="h-1.5 w-1.5 rounded-full bg-success pulse-rose" /> live
              </span>
            </div>
            <ul className="scrollbar-thin max-h-[600px] overflow-y-auto divide-y divide-stone-200 text-xs">
              {stream.map((s) => (
                <li key={s.id} className="flex justify-between gap-2 px-4 py-2">
                  <span className={s.tone}>{s.line}</span>
                  <span className="text-stone-400">{s.at}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      <div className="grid gap-3 text-xs text-stone-500 sm:grid-cols-3">
        <div className="card p-3"><FunctionMark id="A3.10" /> Anti-snipe rule: bids in last 5 min extend by 60s</div>
        <div className="card p-3"><FunctionMark id="A3.14" /> Resync removed in v2 (WebSocket monotonic clock)</div>
        <div className="card p-3"><FunctionMark id="S1.2" /> Auto-end via cron (legacy) → event-driven (v2)</div>
      </div>

      <AuctionEditDrawer auction={editing} open={!!editing} onClose={() => setEditing(null)} />
      <NewAuctionDrawer open={creating} onClose={() => setCreating(false)} />
    </div>
  );
}
