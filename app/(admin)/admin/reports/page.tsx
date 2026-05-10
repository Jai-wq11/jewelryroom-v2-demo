"use client";

import { TrendingUp, BarChart3, Users, Package, Clock, Activity, Receipt, Calculator } from "lucide-react";
import { FunctionMark } from "@/components/v2/FunctionMark";
import { useApp } from "@/components/AppProvider";
import { formatPrice } from "@/lib/utils";

const REPORTS = [
  { id: "A8.1", icon: TrendingUp, name: "Auction profit (P&L)", desc: "Per-auction margin: realized price − cost of goods − fees", val: "$184,210", trend: "+12.4%" },
  { id: "A8.2", icon: BarChart3, name: "Sales by date", desc: "Daily, weekly, monthly aggregations", val: "Last 30 days", trend: "+8.2%" },
  { id: "A8.3", icon: Package, name: "Sales by category", desc: "Rings · Watches · Loose stones · …", val: "Rings #1", trend: "—" },
  { id: "A8.4", icon: Users, name: "Top customers", desc: "Lifetime value, bid count, win rate", val: "Marcus A.", trend: "$86,400" },
  { id: "A8.5", icon: Clock, name: "Inventory aging", desc: "Time-since-listed, slow-mover alerts", val: "127 lots > 60d", trend: "Action" },
  { id: "A8.6", icon: Activity, name: "Bid activity", desc: "Bids per hour, peak times by region", val: "12,440/day", trend: "+3.1%" },
  { id: "A8.7", icon: Receipt, name: "Tax summary", desc: "By state, by zone, for accounting export", val: "$24,180 q2", trend: "—" },
  { id: "A8.8", icon: Calculator, name: "Pricing calculator", desc: "Margin / commission scenario tool", val: "Open tool", trend: "—" },
];

export default function AdminReportsPage() {
  const { currency } = useApp();
  return (
    <div className="space-y-5">
      <div>
        <p className="text-xs uppercase tracking-widest text-stone-500">Analytics</p>
        <h1 className="font-serif text-3xl text-onyx">Reports</h1>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {REPORTS.map((r) => (
          <div key={r.id} className="card flex flex-col p-5">
            <div className="flex items-center justify-between">
              <r.icon className="h-5 w-5 text-gold" />
              <FunctionMark id={r.id} />
            </div>
            <h3 className="mt-3 font-serif text-lg text-onyx">{r.name}</h3>
            <p className="mt-1 flex-1 text-xs text-stone-500">{r.desc}</p>
            <div className="mt-4 flex items-baseline justify-between">
              <span className="font-medium text-onyx">{r.val}</span>
              <span className="text-xs text-success">{r.trend}</span>
            </div>
            <button className="btn btn-outline mt-3 text-xs">Open report</button>
          </div>
        ))}
      </div>

      <div className="card p-5">
        <div className="mb-3 flex items-center gap-2">
          <h2 className="font-serif text-lg text-onyx">Sales — last 14 days</h2>
        </div>
        <div className="flex h-40 items-end gap-1.5">
          {[28, 42, 35, 51, 48, 60, 72, 65, 70, 88, 79, 95, 102, 118].map((h, i) => (
            <div key={i} className="group relative flex-1">
              <div
                className="w-full rounded-t-sm bg-gradient-to-t from-onyx to-stone-600 transition-colors group-hover:from-gold group-hover:to-gold-soft"
                style={{ height: `${h}%` }}
              />
              <span className="absolute -top-5 left-1/2 hidden -translate-x-1/2 text-[10px] text-stone-500 group-hover:block">
                {formatPrice(h * 1240, currency).replace(/\.\d{2}$/, "")}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
