"use client";

import { ShieldCheck } from "lucide-react";
import { FunctionMark } from "@/components/v2/FunctionMark";
import { V2Badge } from "@/components/v2/Badge";

export function CertCard({ auctionId }: { auctionId: string }) {
  // A simple deterministic QR-style svg block (not a real QR)
  const cells = Array.from({ length: 81 }, (_, i) => {
    let h = 0;
    const s = `${auctionId}-${i}`;
    for (let j = 0; j < s.length; j++) h = (h * 31 + s.charCodeAt(j)) >>> 0;
    return h % 100 < 48;
  });

  return (
    <div className="card-elev p-5">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-[color:var(--color-success)]" strokeWidth={1.5} />
          <h3 className="font-serif text-base text-[color:var(--color-onyx)]">Authenticity certificate</h3>
        </div>
        <V2Badge tone="new" /><FunctionMark id="F3.16" />
      </div>
      <div className="flex items-center gap-4">
        {/* Mock QR block */}
        <div className="grid h-20 w-20 shrink-0 grid-cols-9 gap-px rounded-md bg-white p-1.5 ring-1 ring-[color:var(--color-line)]">
          {cells.map((on, i) => (
            <span key={i} className={on ? "bg-[color:var(--color-onyx)]" : "bg-white"} />
          ))}
        </div>
        <div className="flex-1 text-[12px] leading-relaxed text-[color:var(--color-stone-600)]">
          <div className="font-mono text-[11px] text-[color:var(--color-stone-500)]">JR-CERT-{auctionId}-2026</div>
          <p className="mt-1">
            Tamper-evident PDF stored on <span className="font-mono">cert.jewelryroom.com</span>.
            Includes provenance, gemological grading, and high-res macro shots.
          </p>
        </div>
      </div>
      <button className="btn btn-ghost mt-3 w-full text-xs">
        Verify certificate →
      </button>
    </div>
  );
}
