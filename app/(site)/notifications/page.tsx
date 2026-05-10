"use client";

import { useState } from "react";
import { Mail, Phone, Trophy, Truck, Tag, Newspaper, AlertTriangle } from "lucide-react";
import { NOTIFICATIONS } from "@/lib/mock/notifications";
import { FunctionMark } from "@/components/v2/FunctionMark";
import { V2Badge } from "@/components/v2/Badge";
import { cn } from "@/lib/utils";

const ICONS = {
  outbid: AlertTriangle,
  won: Trophy,
  shipped: Truck,
  offer: Tag,
  newsletter: Newspaper,
  welcome: Mail,
};

export default function NotificationsPage() {
  const [items, setItems] = useState(NOTIFICATIONS);

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 lg:px-6">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-widest text-stone-500">Inbox</p>
          <h1 className="font-serif text-3xl text-onyx lg:text-4xl">Notifications</h1>
        </div>
        <div className="flex items-center gap-3 text-xs">
          <button onClick={() => setItems((p) => p.map((n) => ({ ...n, unread: false })))} className="text-onyx underline-offset-4 hover:underline">
            Mark all as read
          </button>
        </div>
      </div>

      <div className="card mb-6 flex items-center justify-between gap-4 p-4">
        <div className="flex items-center gap-3">
          <Phone className="h-5 w-5 text-gold" />
          <div className="text-sm">
            <div className="font-medium text-onyx">Get SMS alerts <V2Badge tone="new" /></div>
            <div className="text-xs text-stone-500">Outbid, won, and shipped events delivered to your phone via Twilio.</div>
          </div>
        </div>
        <FunctionMark id="F9.10" />
        <button className="btn btn-outline">Enable SMS</button>
      </div>

      <ul className="card divide-y divide-stone-200">
        {items.map((n) => {
          const Icon = ICONS[n.type];
          return (
            <li
              key={n.id}
              className={cn("flex items-start gap-4 p-4 transition-colors", n.unread ? "bg-stone-50" : "")}
            >
              <span className={cn(
                "mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full",
                n.type === "outbid" ? "bg-alert/10 text-alert" :
                n.type === "won" ? "bg-gold/15 text-gold" :
                n.type === "shipped" ? "bg-success/10 text-success" :
                "bg-stone-100 text-stone-600"
              )}>
                <Icon className="h-4 w-4" />
              </span>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-medium text-onyx">{n.title}</h3>
                  {n.unread ? <span className="h-1.5 w-1.5 rounded-full bg-rose" /> : null}
                </div>
                <p className="mt-0.5 text-sm text-stone-600">{n.body}</p>
                <p className="mt-1 text-xs text-stone-400">
                  {new Date(n.at).toLocaleString(undefined, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
