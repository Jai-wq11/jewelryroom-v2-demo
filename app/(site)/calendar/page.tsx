"use client";

import Link from "next/link";
import { Bell, Sparkles } from "lucide-react";
import { AUCTIONS } from "@/lib/mock/auctions";
import { JewelImage } from "@/components/JewelImage";
import { CountdownTimer } from "@/components/auction/CountdownTimer";
import { FunctionMark } from "@/components/v2/FunctionMark";
import { V2Badge } from "@/components/v2/Badge";
import { useApp } from "@/components/AppProvider";
import { formatPrice } from "@/lib/utils";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function CalendarPage() {
  const { currency, pushToast } = useApp();
  const now = new Date();
  const startOfWeek = new Date(now);
  startOfWeek.setDate(now.getDate() - ((now.getDay() + 6) % 7));
  startOfWeek.setHours(0, 0, 0, 0);

  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(startOfWeek);
    d.setDate(startOfWeek.getDate() + i);
    return d;
  });

  const byDay: Record<number, typeof AUCTIONS> = {};
  weekDays.forEach((_, i) => (byDay[i] = []));
  for (const a of AUCTIONS) {
    const end = new Date(a.endsAt);
    const dayIdx = weekDays.findIndex(
      (d) =>
        end.getFullYear() === d.getFullYear() &&
        end.getMonth() === d.getMonth() &&
        end.getDate() === d.getDate()
    );
    if (dayIdx >= 0) byDay[dayIdx].push(a);
  }

  return (
    <div className="mx-auto max-w-screen-2xl px-5 py-10 lg:px-8">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[color:var(--color-gold)]">
            <Sparkles className="h-3 w-3" /> New in v2
          </p>
          <h1 className="mt-2 font-serif text-4xl text-[color:var(--color-onyx)] lg:text-5xl">Auction calendar</h1>
          <p className="mt-2 max-w-xl text-[15px] text-[color:var(--color-stone-600)]">
            Plan your bidding week. Tap any day to see lots ending then. Set a reminder and we&apos;ll ping you 30 minutes before close.
          </p>
        </div>
        <V2Badge tone="new" label="New module · F10.1" />
      </div>

      {/* Day selector */}
      <div className="mb-8 grid grid-cols-7 gap-2">
        {weekDays.map((d, i) => {
          const today = d.toDateString() === now.toDateString();
          const count = byDay[i].length;
          return (
            <a
              key={i}
              href={`#day-${i}`}
              className={`group flex flex-col items-center justify-center rounded-xl border p-4 transition-all hover:-translate-y-0.5 ${
                today
                  ? "border-[color:var(--color-onyx)] bg-[color:var(--color-onyx)] text-[color:var(--color-cream)]"
                  : "border-[color:var(--color-line)] bg-white text-[color:var(--color-onyx)]"
              }`}
            >
              <span className={`text-[10px] font-semibold uppercase tracking-[0.18em] ${today ? "text-[color:var(--color-gold)]" : "text-[color:var(--color-stone-400)]"}`}>
                {DAYS[i]}
              </span>
              <span className="mt-1 font-serif text-3xl">{d.getDate()}</span>
              <span className={`mt-1 text-[11px] ${today ? "text-[color:var(--color-stone-300)]" : "text-[color:var(--color-stone-500)]"}`}>
                {count} ending
              </span>
            </a>
          );
        })}
      </div>

      {/* Day blocks */}
      <div className="space-y-12">
        {weekDays.map((d, i) => {
          const items = byDay[i];
          if (items.length === 0) return null;
          return (
            <section key={i} id={`day-${i}`} className="scroll-mt-24">
              <div className="mb-4 flex items-baseline justify-between">
                <h2 className="font-serif text-2xl text-[color:var(--color-onyx)]">
                  {DAYS[i]} · {d.toLocaleDateString(undefined, { month: "long", day: "numeric" })}
                </h2>
                <span className="text-[12px] text-[color:var(--color-stone-500)]">{items.length} lot{items.length === 1 ? "" : "s"} ending</span>
              </div>
              <ul className="grid gap-3 lg:grid-cols-2">
                {items.map((a) => (
                  <li key={a.id} className="card-elev flex items-center gap-4 p-4">
                    <Link href={`/auction/${a.id}`} className="block aspect-square h-20 shrink-0 overflow-hidden rounded-lg">
                      <JewelImage seed={a.id} category={a.category} className="h-full w-full" alt="" />
                    </Link>
                    <div className="min-w-0 flex-1">
                      <Link href={`/auction/${a.id}`} className="block">
                        <p className="text-[10px] uppercase tracking-[0.18em] text-[color:var(--color-stone-400)]">{a.category}</p>
                        <p className="line-clamp-1 text-sm font-medium text-[color:var(--color-onyx)]">{a.title}</p>
                      </Link>
                      <div className="mt-1 flex items-center gap-3 text-[12px]">
                        <span className="font-serif text-base text-[color:var(--color-onyx)]">{formatPrice(a.currentBid, currency)}</span>
                        <span className="text-[color:var(--color-stone-500)]">·</span>
                        <CountdownTimer endsAt={a.endsAt} className="text-[color:var(--color-rose)]" />
                      </div>
                    </div>
                    <button
                      onClick={() => pushToast({ title: "Reminder set", body: "We'll ping you 30 min before close.", tone: "success" })}
                      className="btn btn-ghost text-xs"
                    >
                      <Bell className="h-3.5 w-3.5" strokeWidth={1.5} /> Remind me
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>

      <div className="mt-16 rounded-2xl bg-[color:var(--color-cream-soft)] p-6 text-center text-[12px] text-[color:var(--color-stone-500)]">
        <FunctionMark id="F10.1" /> · The calendar respects your timezone (Pacific/Honolulu reference)
      </div>
    </div>
  );
}
