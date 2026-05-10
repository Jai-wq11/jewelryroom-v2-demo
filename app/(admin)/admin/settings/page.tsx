"use client";

import { Shield, Mail, Globe, Database, Diamond, Factory, ShoppingBag } from "lucide-react";
import { FunctionMark } from "@/components/v2/FunctionMark";
import { V2Badge } from "@/components/v2/Badge";

const ADMINS = [
  { name: "Eric T.", role: "SuperAdmin", twoFA: true, last: "2 min ago" },
  { name: "Sarah K.", role: "Ops", twoFA: true, last: "14 min ago" },
  { name: "Daniel L.", role: "Catalog", twoFA: true, last: "1 h ago" },
  { name: "Mira P.", role: "Support", twoFA: false, last: "yesterday" },
  { name: "Anand S.", role: "Read-only", twoFA: false, last: "3 d ago" },
];

const ROLES = [
  ["", "Catalog", "Auctions", "Customers", "Orders", "Settings"],
  ["SuperAdmin", "RWD", "RWD", "RWD", "RWD", "RWD"],
  ["Ops", "RW", "RWD", "R", "RWD", "—"],
  ["Catalog", "RWD", "RW", "—", "—", "—"],
  ["Support", "R", "R", "RW", "RW", "—"],
  ["Read-only", "R", "R", "R", "R", "—"],
];

export default function AdminSettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-widest text-stone-500">Configuration</p>
        <h1 className="font-serif text-3xl text-onyx">Settings</h1>
      </div>

      {/* Admin users */}
      <section className="card overflow-hidden">
        <div className="flex items-center justify-between border-b border-stone-200 px-5 py-3">
          <div className="flex items-center gap-2">
            <Shield className="h-4 w-4 text-gold" />
            <h2 className="font-serif text-lg">Admin users</h2>
            <FunctionMark id="A1.3" />
          </div>
          <V2Badge tone="new" label="2FA required" />
        </div>
        <table className="w-full text-sm">
          <thead className="bg-stone-50 text-xs uppercase tracking-wider text-stone-500">
            <tr>
              <th className="px-5 py-2 text-left">Admin</th>
              <th className="px-5 py-2 text-left">Role</th>
              <th className="px-5 py-2 text-center">2FA <FunctionMark id="A1.8" /></th>
              <th className="px-5 py-2 text-right">Last active</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-200">
            {ADMINS.map((a) => (
              <tr key={a.name}>
                <td className="px-5 py-2 font-medium text-onyx">{a.name}</td>
                <td className="px-5 py-2 text-stone-600">{a.role}</td>
                <td className="px-5 py-2 text-center">
                  {a.twoFA ? (
                    <span className="rounded-sm bg-success/10 px-1.5 py-0.5 text-[10px] text-success">Enabled</span>
                  ) : (
                    <span className="rounded-sm bg-amber-50 px-1.5 py-0.5 text-[10px] text-amber-700">Required</span>
                  )}
                </td>
                <td className="px-5 py-2 text-right text-xs text-stone-500">{a.last}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* RBAC matrix */}
      <section className="card p-5">
        <div className="mb-3 flex items-center gap-2">
          <h2 className="font-serif text-lg">Role matrix (RBAC)</h2>
          <V2Badge tone="improved" label="Was per-page action codes" />
          <FunctionMark id="A1.6" />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <tbody>
              {ROLES.map((row, i) => (
                <tr key={i} className={i === 0 ? "border-b border-stone-200 text-xs uppercase tracking-wider text-stone-500" : "border-b border-stone-100"}>
                  {row.map((cell, j) => (
                    <td key={j} className={i === 0 ? "px-3 py-2 text-left" : j === 0 ? "px-3 py-2 font-medium text-onyx" : "px-3 py-2 text-center font-mono text-xs text-stone-600"}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-3 text-xs text-stone-500">R = read, W = write, D = delete</p>
        </div>
      </section>

      {/* Other groups */}
      <div className="grid gap-4 lg:grid-cols-2">
        <section className="card p-5">
          <div className="mb-2 flex items-center gap-2">
            <Globe className="h-4 w-4 text-gold" />
            <h2 className="font-serif text-lg">Tax & shipping</h2>
            <FunctionMark id="A11.1" />
          </div>
          <ul className="space-y-1.5 text-sm text-stone-700">
            <li className="flex justify-between"><span>Tax classes</span> <FunctionMark id="A11.1" /></li>
            <li className="flex justify-between"><span>Tax rates by zone</span> <FunctionMark id="A11.2" /></li>
            <li className="flex justify-between"><span>Shipping zones</span> <FunctionMark id="A11.5" /></li>
            <li className="flex justify-between"><span>Multi-carrier accounts</span> <span className="flex gap-1"><V2Badge tone="new" /><FunctionMark id="A11.9" /></span></li>
          </ul>
        </section>

        <section className="card p-5">
          <div className="mb-2 flex items-center gap-2">
            <Mail className="h-4 w-4 text-gold" />
            <h2 className="font-serif text-lg">Email & comms</h2>
            <FunctionMark id="A12.1" />
          </div>
          <ul className="space-y-1.5 text-sm text-stone-700">
            <li className="flex justify-between"><span>Templates per event</span> <FunctionMark id="A12.1" /></li>
            <li className="flex justify-between"><span>Common-language phrases</span> <FunctionMark id="A12.2" /></li>
            <li className="flex justify-between"><span>Broadcast composer</span> <FunctionMark id="A12.3" /></li>
            <li className="flex justify-between"><span>Open / click tracking</span> <span className="flex gap-1"><V2Badge tone="new" /><FunctionMark id="A12.5" /></span></li>
          </ul>
        </section>

        <section className="card p-5">
          <div className="mb-2 flex items-center gap-2">
            <Database className="h-4 w-4 text-gold" />
            <h2 className="font-serif text-lg">Backup & maintenance</h2>
            <FunctionMark id="A17.1" />
          </div>
          <ul className="space-y-1.5 text-sm text-stone-700">
            <li className="flex justify-between"><span>Nightly DB backup → S3</span> <V2Badge tone="improved" /></li>
            <li className="flex justify-between"><span>Cache clear / regen</span> <FunctionMark id="A17.4" /></li>
            <li className="flex justify-between"><span>Image regen</span> <FunctionMark id="A17.5" /></li>
            <li className="flex justify-between"><span>Fix-data scripts (legacy)</span> <V2Badge tone="removed" /></li>
          </ul>
        </section>

        <section className="card p-5">
          <div className="mb-2 flex items-center gap-2">
            <Diamond className="h-4 w-4 text-gold" />
            <h2 className="font-serif text-lg">Stones & metals</h2>
            <FunctionMark id="A13.1" />
          </div>
          <ul className="space-y-1.5 text-sm text-stone-700">
            <li className="flex justify-between"><span>Stone master list</span> <FunctionMark id="A13.1" /></li>
            <li className="flex justify-between"><span>Auto-generate stone codes</span> <FunctionMark id="A13.3" /></li>
            <li className="flex justify-between"><span>Metal types & karat</span> <FunctionMark id="A13.4" /></li>
            <li className="flex justify-between"><span>Cert / weight / dim. specs</span> <FunctionMark id="A13.5" /></li>
          </ul>
        </section>

        <section className="card p-5">
          <div className="mb-2 flex items-center gap-2">
            <Factory className="h-4 w-4 text-gold" />
            <h2 className="font-serif text-lg">Manufacturers & SKUs</h2>
            <FunctionMark id="A14.1" />
          </div>
          <ul className="space-y-1.5 text-sm text-stone-700">
            <li className="flex justify-between"><span>Manufacturer list</span> <FunctionMark id="A14.1" /></li>
            <li className="flex justify-between"><span>SKU code mapping</span> <FunctionMark id="A14.2" /></li>
            <li className="flex justify-between"><span>Cost-of-goods tracking</span> <FunctionMark id="A14.3" /></li>
          </ul>
        </section>

        <section className="card p-5">
          <div className="mb-2 flex items-center gap-2">
            <ShoppingBag className="h-4 w-4 text-gold" />
            <h2 className="font-serif text-lg">Marketplace integrations</h2>
            <FunctionMark id="A16.1" />
          </div>
          <ul className="space-y-1.5 text-sm text-stone-700">
            <li className="flex justify-between"><span>eBay listing sync</span> <V2Badge tone="confirm" label="CONFIRM" /></li>
            <li className="flex justify-between"><span>Amazon listing sync</span> <V2Badge tone="confirm" label="CONFIRM" /></li>
            <li className="flex justify-between"><span>Shopify mirror catalog</span> <V2Badge tone="new" /></li>
          </ul>
        </section>
      </div>

      <div className="card p-5">
        <h2 className="mb-2 font-serif text-lg">Background jobs (S1–S4)</h2>
        <p className="mb-3 text-xs text-stone-500">Schedulers running today. v2 keeps the cadence; some triggers move from cron to event-driven.</p>
        <ul className="grid gap-2 text-sm sm:grid-cols-2 lg:grid-cols-3">
          {[
            ["S1.1", "Auto-publish scheduled auctions"],
            ["S1.2", "Auto-end auctions"],
            ["S1.3", "Auto-create invoice for winner"],
            ["S1.4", "Auto-charge saved card on win"],
            ["S2.1", "Daily abandoned-cart reminder"],
            ["S2.2", "Daily unpaid-invoice reminder"],
            ["S2.3", "Weekly newsletter"],
            ["S2.4", "Outbid notification batching"],
            ["S3.1", "Nightly auction export to Excel"],
            ["S3.2", "Daily sales report email"],
            ["S3.3", "Inventory snapshot to Excel"],
            ["S4.1", "DB backup (nightly)"],
            ["S4.2", "Image cleanup (orphaned files)"],
            ["S4.3", "Session table cleanup"],
          ].map(([id, label]) => (
            <li key={id} className="flex items-center gap-2 rounded-sm border border-stone-200 px-3 py-2">
              <FunctionMark id={id} />
              <span className="text-xs text-stone-700">{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
