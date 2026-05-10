"use client";

import { useMemo } from "react";
import { TrendingUp } from "lucide-react";
import { FunctionMark } from "@/components/v2/FunctionMark";
import { V2Badge } from "@/components/v2/Badge";
import { useApp } from "@/components/AppProvider";
import { formatPrice } from "@/lib/utils";

export function PriceHistory({ seed, currentBid }: { seed: string; currentBid: number }) {
  const { currency } = useApp();

  const points = useMemo(() => {
    let h = 5381;
    for (let i = 0; i < seed.length; i++) h = ((h << 5) + h + seed.charCodeAt(i)) >>> 0;
    const arr: { day: string; price: number }[] = [];
    let p = currentBid * 0.7;
    for (let i = 0; i < 12; i++) {
      h = (h * 1103515245 + 12345) >>> 0;
      const noise = ((h % 1000) / 1000 - 0.5) * currentBid * 0.18;
      p = Math.max(50, p + noise + currentBid * 0.025);
      arr.push({
        day: `Lot ${12 - i}`,
        price: parseFloat(p.toFixed(2)),
      });
    }
    return arr;
  }, [seed, currentBid]);

  const max = Math.max(...points.map((p) => p.price), currentBid);
  const min = Math.min(...points.map((p) => p.price), currentBid * 0.5);
  const avg = points.reduce((s, p) => s + p.price, 0) / points.length;
  const w = 320;
  const h = 80;
  const yFor = (v: number) => h - ((v - min) / (max - min)) * (h - 8) - 4;
  const xFor = (i: number) => (i / (points.length - 1)) * w;

  const path = points.map((p, i) => `${i === 0 ? "M" : "L"} ${xFor(i)} ${yFor(p.price)}`).join(" ");
  const area = `${path} L ${w} ${h} L 0 ${h} Z`;

  return (
    <div className="card-elev p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-[color:var(--color-gold)]" strokeWidth={1.5} />
            <h3 className="font-serif text-lg text-[color:var(--color-onyx)]">Sold comparables</h3>
            <V2Badge tone="new" /><FunctionMark id="F3.14" />
          </div>
          <p className="mt-0.5 text-[12px] text-[color:var(--color-stone-500)]">
            Last 12 sold lots in this category · helps you set a max
          </p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 text-center">
        <div className="rounded-lg bg-[color:var(--color-cream-soft)] p-3">
          <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[color:var(--color-stone-500)]">Median</div>
          <div className="mt-0.5 font-serif text-lg text-[color:var(--color-onyx)]">{formatPrice(avg, currency)}</div>
        </div>
        <div className="rounded-lg bg-[color:var(--color-cream-soft)] p-3">
          <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[color:var(--color-stone-500)]">Low</div>
          <div className="mt-0.5 font-serif text-lg text-[color:var(--color-onyx)]">{formatPrice(min, currency)}</div>
        </div>
        <div className="rounded-lg bg-[color:var(--color-cream-soft)] p-3">
          <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[color:var(--color-stone-500)]">High</div>
          <div className="mt-0.5 font-serif text-lg text-[color:var(--color-onyx)]">{formatPrice(max, currency)}</div>
        </div>
      </div>

      <div className="mt-4">
        <svg viewBox={`0 0 ${w} ${h}`} className="h-20 w-full" preserveAspectRatio="none">
          <defs>
            <linearGradient id={`pg-${seed}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--color-gold)" stopOpacity="0.4" />
              <stop offset="100%" stopColor="var(--color-gold)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={area} fill={`url(#pg-${seed})`} />
          <path d={path} fill="none" stroke="var(--color-onyx)" strokeWidth="1.5" />
          {/* current bid marker */}
          <line x1="0" x2={w} y1={yFor(currentBid)} y2={yFor(currentBid)} stroke="var(--color-rose)" strokeWidth="0.8" strokeDasharray="2,3" />
        </svg>
        <div className="mt-2 flex items-center justify-between text-[10px] text-[color:var(--color-stone-400)]">
          <span>12 lots ago</span>
          <span className="text-[color:var(--color-rose)]">— current bid</span>
          <span>most recent</span>
        </div>
      </div>
    </div>
  );
}
