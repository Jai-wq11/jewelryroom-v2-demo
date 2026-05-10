"use client";

import { useState } from "react";
import { Search, Ban, Mail, Coins } from "lucide-react";
import { CUSTOMERS, type Customer } from "@/lib/mock/customers";
import { FunctionMark } from "@/components/v2/FunctionMark";
import { useApp } from "@/components/AppProvider";
import { formatPrice, cn } from "@/lib/utils";

export default function AdminCustomersPage() {
  const { currency, pushToast } = useApp();
  const [q, setQ] = useState("");
  const [active, setActive] = useState<Customer | null>(null);

  const filtered = CUSTOMERS.filter((c) =>
    `${c.name} ${c.email} ${c.country}`.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div className="space-y-5">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-xs uppercase tracking-widest text-stone-500">CRM</p>
          <h1 className="font-serif text-3xl text-onyx">Customers</h1>
        </div>
        <div className="flex items-center gap-2">
          <FunctionMark id="A5.9" />
          <button onClick={() => pushToast({ title: "Customer export queued (demo)", tone: "success" })} className="btn btn-ghost text-sm">Export</button>
        </div>
      </div>

      <div className="card flex items-center gap-2 p-3">
        <Search className="h-4 w-4 text-stone-400" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name, email, country" className="flex-1 bg-transparent text-sm focus:outline-none" />
        <FunctionMark id="A5.1" />
      </div>

      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-stone-50 text-xs uppercase tracking-wider text-stone-500">
            <tr>
              <th className="px-4 py-2 text-left">Customer</th>
              <th className="px-4 py-2 text-left">Country</th>
              <th className="px-4 py-2 text-right">Lifetime</th>
              <th className="px-4 py-2 text-right">Bids</th>
              <th className="px-4 py-2 text-right">Points</th>
              <th className="px-4 py-2 text-center">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-200">
            {filtered.map((c) => (
              <tr key={c.id} onClick={() => setActive(c)} className="cursor-pointer hover:bg-stone-50">
                <td className="px-4 py-2">
                  <div className="font-medium text-onyx">{c.name}</div>
                  <div className="text-xs text-stone-500">{c.email}</div>
                </td>
                <td className="px-4 py-2 text-stone-600">{c.country}</td>
                <td className="px-4 py-2 text-right font-medium">{formatPrice(c.totalSpent, currency)}</td>
                <td className="px-4 py-2 text-right text-stone-600">{c.totalBids.toLocaleString()}</td>
                <td className="px-4 py-2 text-right text-stone-600">{c.points.toLocaleString()}</td>
                <td className="px-4 py-2 text-center">
                  <span className={cn(
                    "rounded-sm px-1.5 py-0.5 text-[10px] uppercase tracking-wider",
                    c.status === "vip" ? "bg-gold/15 text-stone-700" :
                    c.status === "suspended" ? "bg-alert/10 text-alert" :
                    "bg-success/10 text-success"
                  )}>{c.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {active ? (
        <div className="fixed inset-0 z-50 flex justify-end bg-onyx/40">
          <aside className="flex h-full w-full max-w-md flex-col bg-ivory shadow-2xl">
            <div className="flex items-center justify-between border-b border-stone-200 px-5 py-4">
              <h2 className="font-serif text-xl text-onyx">{active.name}</h2>
              <button onClick={() => setActive(null)} className="text-stone-500 hover:text-onyx">✕</button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-4 text-sm">
              <dl className="space-y-2 text-xs">
                <div className="flex justify-between"><dt className="text-stone-500">Email <FunctionMark id="A5.2" /></dt><dd className="text-onyx">{active.email}</dd></div>
                <div className="flex justify-between"><dt className="text-stone-500">Country</dt><dd>{active.country}</dd></div>
                <div className="flex justify-between"><dt className="text-stone-500">Joined</dt><dd>{active.joined}</dd></div>
                <div className="flex justify-between"><dt className="text-stone-500">Last login <FunctionMark id="A5.10" /></dt><dd>{new Date(active.lastLogin).toLocaleString()}</dd></div>
                <div className="flex justify-between"><dt className="text-stone-500">Lifetime</dt><dd className="font-medium">{formatPrice(active.totalSpent, currency)}</dd></div>
                <div className="flex justify-between"><dt className="text-stone-500">Total bids</dt><dd>{active.totalBids.toLocaleString()}</dd></div>
                <div className="flex justify-between"><dt className="text-stone-500">Points</dt><dd>{active.points.toLocaleString()}</dd></div>
              </dl>

              <div className="mt-5 hairline pt-4">
                <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-stone-500">Actions</h3>
                <div className="flex flex-wrap gap-2">
                  <button onClick={() => pushToast({ title: "Message sent (demo)", tone: "success" })} className="btn btn-outline text-xs"><Mail className="h-3.5 w-3.5" /> Send message <FunctionMark id="A5.7" /></button>
                  <button onClick={() => pushToast({ title: "Points adjusted +500 (demo)", tone: "success" })} className="btn btn-outline text-xs"><Coins className="h-3.5 w-3.5" /> Adjust points <FunctionMark id="A5.6" /></button>
                  <button onClick={() => pushToast({ title: "Reset link sent (demo)", tone: "success" })} className="btn btn-outline text-xs">Reset password <FunctionMark id="A5.5" /></button>
                  <button onClick={() => pushToast({ title: active.status === "suspended" ? "Customer reactivated" : "Customer suspended", tone: "alert" })} className="btn btn-outline text-xs text-alert">
                    <Ban className="h-3.5 w-3.5" /> {active.status === "suspended" ? "Reactivate" : "Suspend"} <FunctionMark id="A5.4" />
                  </button>
                </div>
              </div>

              <div className="mt-5 hairline pt-4">
                <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-stone-500">Internal notes <FunctionMark id="A5.8" /></h3>
                <textarea className="input min-h-[80px]" placeholder="Add a note visible to staff only…" />
              </div>
            </div>
          </aside>
        </div>
      ) : null}
    </div>
  );
}
