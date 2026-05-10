"use client";

import { Brain } from "lucide-react";
import { FunctionMark } from "@/components/v2/FunctionMark";
import { V2Badge } from "@/components/v2/Badge";
import { useApp } from "@/components/AppProvider";
import { formatPrice } from "@/lib/utils";

export function SmartBid({ currentBid, retailPrice, onUseSuggestion }: { currentBid: number; retailPrice: number; onUseSuggestion: (max: number) => void }) {
  const { currency } = useApp();
  // Mock ML suggestion: 62% of retail, capped at 1.4× current bid
  const suggestedMax = Math.min(retailPrice * 0.62, currentBid * 1.4);
  const winProbability = 78;

  return (
    <div className="rounded-xl border border-[color:var(--color-gold)]/40 bg-gradient-to-br from-[color:var(--color-gold)]/8 to-transparent p-4">
      <div className="mb-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[color:var(--color-onyx)] text-[color:var(--color-gold)]">
            <Brain className="h-3.5 w-3.5" strokeWidth={1.5} />
          </span>
          <h3 className="font-serif text-base text-[color:var(--color-onyx)]">Smart bid suggestion</h3>
        </div>
        <V2Badge tone="new" /><FunctionMark id="F3.17" />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[color:var(--color-stone-500)]">Recommended max</div>
          <div className="mt-0.5 font-serif text-2xl text-[color:var(--color-onyx)]">{formatPrice(suggestedMax, currency)}</div>
        </div>
        <div>
          <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[color:var(--color-stone-500)]">Win probability</div>
          <div className="mt-0.5 flex items-baseline gap-1.5">
            <span className="font-serif text-2xl text-[color:var(--color-success)]">{winProbability}%</span>
            <span className="text-[10px] text-[color:var(--color-stone-500)]">at this max</span>
          </div>
        </div>
      </div>
      <p className="mt-2 text-[11px] text-[color:var(--color-stone-500)]">
        Based on 47 similar lots ending in last 90 days · adjusts as new bids arrive.
      </p>
      <button
        onClick={() => onUseSuggestion(suggestedMax)}
        className="btn btn-outline mt-3 w-full text-xs"
      >
        Use as my max auto-bid
      </button>
    </div>
  );
}
