"use client";

import { TrendingUp, Users, Gavel, Tag, AlertTriangle, ArrowRight, ArrowUpRight, Zap, LayoutGrid } from "lucide-react";
import Link from "next/link";
import { AUCTIONS } from "@/lib/mock/auctions";
import { OFFERS } from "@/lib/mock/offers";
import { ORDERS } from "@/lib/mock/orders";
import { useApp } from "@/components/AppProvider";
import { FunctionMark } from "@/components/v2/FunctionMark";
import { V2Badge } from "@/components/v2/Badge";
import { formatPrice } from "@/lib/utils";

export default function AdminDashboard() {
  const { currency } = useApp();
  const liveCount = AUCTIONS.length * 2031;
  const salesToday = ORDERS.reduce((s, o) => s + o.total, 0);
  const newCustomers = 28;
  const pendingOffers = OFFERS.filter((o) => o.status === "pending").length;

  const kpis = [
    { label: "Live auctions", value: liveCount.toLocaleString(), trend: "+1.2%", icon: Gavel, mark: "A18.1" },
    { label: "Sales today", value: formatPrice(salesToday, currency), trend: "+8.4%", icon: TrendingUp, mark: "A18.1" },
    { label: "New customers", value: newCustomers.toString(), trend: "+12", icon: Users, mark: "A18.1" },
    { label: "Pending offers", value: pendingOffers.toString(), trend: "Action", icon: Tag, mark: "A18.3" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[color:var(--color-stone-500)]">Dashboard</p>
          <h1 className="mt-2 font-serif text-4xl text-[color:var(--color-onyx)]">
            Today, {new Date().toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" })}
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <button className="btn btn-outline text-xs">
            <LayoutGrid className="h-3.5 w-3.5" strokeWidth={1.5} /> Customize
            <V2Badge tone="new" /><FunctionMark id="A18.5" />
          </button>
          <span className="text-[12px] text-[color:var(--color-stone-500)]">
            Pacific/Honolulu · 5 admins online
          </span>
        </div>
      </div>

      {/* Real-time anomaly alerts */}
      <div className="card-elev flex items-center gap-3 border border-[color:var(--color-rose)]/30 p-4">
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[color:var(--color-rose)]/10 text-[color:var(--color-rose)]">
          <Zap className="h-4 w-4" strokeWidth={1.5} />
        </span>
        <div className="flex-1 text-[13px]">
          <div className="flex items-center gap-2">
            <strong className="text-[color:var(--color-onyx)]">Real-time anomaly alerts:</strong>
            <V2Badge tone="new" /><FunctionMark id="A18.4" />
          </div>
          <div className="mt-0.5 text-[color:var(--color-stone-600)]">2 failed Stripe webhooks (last 1h) · 1 unusual login burst from new region · everything else nominal</div>
        </div>
        <button className="btn btn-ghost text-xs">View all</button>
      </div>

      {/* KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((k) => (
          <div key={k.label} className="card-elev p-6">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[color:var(--color-stone-500)]">{k.label}</span>
              <k.icon className="h-4 w-4 text-[color:var(--color-stone-400)]" strokeWidth={1.5} />
            </div>
            <div className="mt-3 font-serif text-4xl text-[color:var(--color-onyx)]">{k.value}</div>
            <div className="mt-2 flex items-center justify-between">
              <span className="inline-flex items-center gap-1 text-[12px] text-[color:var(--color-success)]">
                <ArrowUpRight className="h-3 w-3" /> {k.trend}
              </span>
              <FunctionMark id={k.mark} />
            </div>
          </div>
        ))}
      </div>

      {/* Low-stock alert */}
      <div className="flex items-center gap-3 rounded-xl bg-amber-50 p-4 ring-1 ring-amber-200">
        <AlertTriangle className="h-5 w-5 text-amber-600" strokeWidth={1.5} />
        <div className="flex-1 text-[13px]">
          <strong className="text-[color:var(--color-onyx)]">3 SKUs below low-stock threshold.</strong>
          <span className="ml-2 text-[color:var(--color-stone-600)]">Sapphire studs (SKU 9921), Pearl pendants (SKU 8412), Diamond hoops (SKU 7705).</span>
        </div>
        <V2Badge tone="new" /><FunctionMark id="A4.8" />
        <Link href="/admin/products" className="btn btn-ghost text-xs">Review</Link>
      </div>

      {/* Two columns: activity + tasks */}
      <div className="grid gap-5 lg:grid-cols-3">
        <section className="card lg:col-span-2">
          <div className="flex items-center justify-between border-b border-[color:var(--color-line)] px-6 py-4">
            <h2 className="font-serif text-xl text-[color:var(--color-onyx)]">Live activity</h2>
            <FunctionMark id="A18.2" />
          </div>
          <ul className="divide-y divide-[color:var(--color-line)]">
            {[
              { t: "New bid · $4,780 on Art Deco Emerald Ring · by E***a", at: "12s ago", dot: "bg-[color:var(--color-success)]" },
              { t: "Order JR-204731 marked Shipped (FedEx 778201294581)", at: "4m ago", dot: "bg-[color:var(--color-onyx)]" },
              { t: "Best Offer $5,400 received on Vintage Rolex Datejust", at: "9m ago", dot: "bg-[color:var(--color-gold)]" },
              { t: "New customer: Beatrice Olsen (Norway) — verified", at: "22m ago", dot: "bg-[color:var(--color-stone-400)]" },
              { t: "Anti-snipe extension: South Sea Pearl Strand +60s", at: "31m ago", dot: "bg-[color:var(--color-rose)]" },
              { t: "Auto-bid armed: $2,000 max on Burmese Ruby Pendant", at: "47m ago", dot: "bg-[color:var(--color-stone-400)]" },
            ].map((a, i) => (
              <li key={i} className="flex items-center gap-4 px-6 py-3 text-[13px]">
                <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${a.dot}`} />
                <span className="flex-1 text-[color:var(--color-stone-700)]">{a.t}</span>
                <span className="text-[11px] text-[color:var(--color-stone-400)]">{a.at}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="card">
          <div className="flex items-center justify-between border-b border-[color:var(--color-line)] px-6 py-4">
            <h2 className="font-serif text-xl text-[color:var(--color-onyx)]">Pending tasks</h2>
            <FunctionMark id="A18.3" />
          </div>
          <ul className="divide-y divide-[color:var(--color-line)] text-[13px]">
            {[
              { l: `${pendingOffers} Best Offers awaiting review`, href: "/admin/offers" },
              { l: "1 refund request to process", href: "/admin/orders" },
              { l: "12 invoices unpaid > 5 days", href: "/admin/orders" },
              { l: "3 low-stock SKUs to reorder", href: "/admin/products" },
              { l: "Webhook log: 2 failed Stripe deliveries", href: "/admin/logs" },
            ].map((t, i) => (
              <li key={i}>
                <Link href={t.href} className="group flex items-center justify-between gap-3 px-6 py-3 transition-colors hover:bg-[color:var(--color-cream-soft)]">
                  <span className="text-[color:var(--color-onyx)]">{t.l}</span>
                  <ArrowRight className="h-4 w-4 text-[color:var(--color-stone-400)] transition-transform group-hover:translate-x-0.5 group-hover:text-[color:var(--color-onyx)]" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
