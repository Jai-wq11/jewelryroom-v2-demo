"use client";

import { useState } from "react";
import { FunctionMark } from "@/components/v2/FunctionMark";
import { V2Badge } from "@/components/v2/Badge";
import { cn } from "@/lib/utils";

const TABS = [
  { id: "admin", label: "Admin", mark: "A15.1" },
  { id: "login", label: "Customer login", mark: "A15.2" },
  { id: "bid", label: "Bid audit", mark: "A15.3" },
  { id: "email", label: "Email send", mark: "A15.4" },
  { id: "webhook", label: "Payment webhook", mark: "A15.5", v2: true },
] as const;

const ROWS = {
  admin: [
    { at: "08:14", who: "Eric T.", action: "Edited product JR-1003 (price)", ip: "—" },
    { at: "08:09", who: "Sarah K.", action: "Created coupon ESTATE10", ip: "—" },
    { at: "07:52", who: "Daniel L.", action: "Imported 47 SKUs via Excel", ip: "—" },
    { at: "07:30", who: "Mira P.", action: "Sent message to customer c-007", ip: "—" },
  ],
  login: [
    { at: "08:14", who: "eleanora@example.com", action: "Login success", ip: "73.92.18.41" },
    { at: "08:11", who: "m.albright@gmail.com", action: "Login success", ip: "98.244.7.182" },
    { at: "07:58", who: "tomasw@example.com", action: "Login failed (3rd attempt)", ip: "121.5.99.4" },
    { at: "07:45", who: "y.tanaka@example.jp", action: "Login success", ip: "203.74.21.180" },
  ],
  bid: [
    { at: "08:14:31", who: "E***a", action: "Bid $4,780 on JR-1001", ip: "—" },
    { at: "08:14:18", who: "M***s", action: "Bid $4,650 on JR-1004", ip: "—" },
    { at: "08:13:55", who: "P***a", action: "Bid $1,240 on JR-1002", ip: "—" },
    { at: "08:13:21", who: "C***b", action: "Bid $920 on JR-1006", ip: "—" },
  ],
  email: [
    { at: "08:10", who: "y.tanaka@example.jp", action: "won_auction · sent · 245ms", ip: "Postmark" },
    { at: "08:09", who: "praman@protonmail.com", action: "shipped · sent · 198ms", ip: "Postmark" },
    { at: "08:08", who: "tomasw@example.com", action: "outbid · sent · 312ms", ip: "Postmark" },
    { at: "08:07", who: "x@invalid.tld", action: "verification · BOUNCE · hard", ip: "Postmark" },
  ],
  webhook: [
    { at: "08:14", who: "stripe.payment_intent.succeeded", action: "Verified · order JR-204731", ip: "200" },
    { at: "08:12", who: "paypal.checkout.completed", action: "Verified · order JR-204730", ip: "200" },
    { at: "08:01", who: "stripe.charge.dispute.created", action: "Verified · alert raised", ip: "200" },
    { at: "07:48", who: "stripe.payment_intent.succeeded", action: "Signature mismatch · 401", ip: "401" },
  ],
};

type TabId = keyof typeof ROWS;

export default function AdminLogsPage() {
  const [tab, setTab] = useState<TabId>("admin");

  return (
    <div className="space-y-5">
      <div>
        <p className="text-xs uppercase tracking-widest text-stone-500">Audit & observability</p>
        <h1 className="font-serif text-3xl text-onyx">Logs</h1>
      </div>

      <div className="card overflow-hidden">
        <nav className="flex border-b border-stone-200 text-sm">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id as TabId)}
              className={cn(
                "flex items-center gap-2 px-4 py-3 transition-colors",
                tab === t.id ? "border-b-2 border-onyx font-medium text-onyx" : "text-stone-500 hover:text-onyx"
              )}
            >
              {t.label}
              <FunctionMark id={t.mark} />
              {"v2" in t && t.v2 ? <V2Badge tone="new" /> : null}
            </button>
          ))}
        </nav>

        <table className="w-full text-sm">
          <thead className="bg-stone-50 text-xs uppercase tracking-wider text-stone-500">
            <tr>
              <th className="px-4 py-2 text-left">Time</th>
              <th className="px-4 py-2 text-left">{tab === "webhook" ? "Event" : "Actor"}</th>
              <th className="px-4 py-2 text-left">Action</th>
              <th className="px-4 py-2 text-right">{tab === "webhook" ? "Status" : "IP"}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-200">
            {ROWS[tab].map((r, i) => (
              <tr key={i} className="hover:bg-stone-50">
                <td className="px-4 py-2 font-mono text-xs text-stone-500">{r.at}</td>
                <td className="px-4 py-2 text-onyx">{r.who}</td>
                <td className="px-4 py-2 text-stone-700">{r.action}</td>
                <td className="px-4 py-2 text-right font-mono text-xs text-stone-500">{r.ip}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
