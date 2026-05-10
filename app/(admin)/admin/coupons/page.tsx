"use client";

import { useState } from "react";
import { Plus, Power } from "lucide-react";
import { FunctionMark } from "@/components/v2/FunctionMark";
import { useApp } from "@/components/AppProvider";
import { cn } from "@/lib/utils";

const SAMPLE = [
  { code: "ESTATE10", type: "% off", value: "10%", uses: 142, max: 1000, min: 250, expires: "2026-08-31", active: true },
  { code: "WELCOME25", type: "$ off", value: "$25", uses: 1207, max: 0, min: 100, expires: "2026-12-31", active: true },
  { code: "VIP15", type: "% off", value: "15%", uses: 64, max: 500, min: 0, expires: "2026-06-15", active: true },
  { code: "BLKFRI50", type: "% off", value: "50%", uses: 0, max: 200, min: 500, expires: "2026-11-30", active: false },
];

export default function AdminCouponsPage() {
  const { pushToast } = useApp();
  const [open, setOpen] = useState(false);

  return (
    <div className="space-y-5">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-xs uppercase tracking-widest text-stone-500">Promotions</p>
          <h1 className="font-serif text-3xl text-onyx">Coupons</h1>
        </div>
        <button onClick={() => setOpen(true)} className="btn btn-primary text-sm">
          <Plus className="h-4 w-4" /> New coupon <FunctionMark id="A10.1" />
        </button>
      </div>

      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-stone-50 text-xs uppercase tracking-wider text-stone-500">
            <tr>
              <th className="px-4 py-2 text-left">Code</th>
              <th className="px-4 py-2 text-left">Discount</th>
              <th className="px-4 py-2 text-right">Uses</th>
              <th className="px-4 py-2 text-right">Min spend</th>
              <th className="px-4 py-2 text-right">Expires</th>
              <th className="px-4 py-2 text-center">Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-200">
            {SAMPLE.map((c) => (
              <tr key={c.code} className="hover:bg-stone-50">
                <td className="px-4 py-2 font-mono font-medium text-onyx">{c.code}</td>
                <td className="px-4 py-2 text-stone-700">{c.value} <span className="text-xs text-stone-500">{c.type}</span></td>
                <td className="px-4 py-2 text-right text-stone-700">{c.uses.toLocaleString()}{c.max ? <span className="text-stone-400"> / {c.max}</span> : null}</td>
                <td className="px-4 py-2 text-right text-stone-600">{c.min ? `$${c.min}` : "—"}</td>
                <td className="px-4 py-2 text-right text-stone-600">{c.expires}</td>
                <td className="px-4 py-2 text-center">
                  <span className={cn("rounded-sm px-1.5 py-0.5 text-[10px] uppercase", c.active ? "bg-success/10 text-success" : "bg-stone-100 text-stone-500")}>
                    {c.active ? "Active" : "Disabled"}
                  </span>
                </td>
                <td className="px-4 py-2 text-right">
                  <button onClick={() => pushToast({ title: `${c.active ? "Disabled" : "Enabled"} ${c.code}`, tone: "success" })} className="text-xs text-stone-500 hover:text-onyx">
                    <Power className="inline h-3.5 w-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid gap-3 text-xs text-stone-500 sm:grid-cols-3">
        <div className="card p-3"><FunctionMark id="A10.2" /> Date / usage / min-spend rules</div>
        <div className="card p-3"><FunctionMark id="A10.4" /> Per-coupon usage report</div>
        <div className="card p-3"><FunctionMark id="A10.5" /> Bulk-generate single-use codes</div>
      </div>

      {open ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-onyx/40 p-4" onClick={() => setOpen(false)}>
          <div className="card w-full max-w-md p-6" onClick={(e) => e.stopPropagation()}>
            <h2 className="font-serif text-2xl">New coupon</h2>
            <div className="mt-4 grid gap-3">
              <div><label className="label">Code</label><input className="input" placeholder="ESTATE10" /></div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="label">Type</label><select className="input"><option>% off</option><option>$ off</option></select></div>
                <div><label className="label">Value</label><input className="input" placeholder="10" /></div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="label">Min spend</label><input className="input" placeholder="$0" /></div>
                <div><label className="label">Usage limit</label><input className="input" placeholder="Unlimited" /></div>
              </div>
              <div><label className="label">Expires</label><input className="input" type="date" /></div>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button onClick={() => setOpen(false)} className="btn btn-ghost">Cancel</button>
              <button onClick={() => { setOpen(false); pushToast({ title: "Coupon created (demo)", tone: "success" }); }} className="btn btn-primary">Create</button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
