"use client";

import { useState } from "react";
import { Camera, X } from "lucide-react";
import { FunctionMark } from "@/components/v2/FunctionMark";
import { V2Badge } from "@/components/v2/Badge";

export function ARTryOnButton({ category, title }: { category: string; title: string }) {
  const [open, setOpen] = useState(false);
  const eligible = category === "Rings" || category === "Earrings" || category === "Necklaces" || category === "Bracelets" || category === "Watches";
  if (!eligible) return null;

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="btn btn-outline w-full text-sm"
      >
        <Camera className="h-4 w-4" strokeWidth={1.5} />
        Try it on (AR)
        <V2Badge tone="new" className="ml-1" /><FunctionMark id="F3.15" />
      </button>

      {open ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm" onClick={() => setOpen(false)}>
          <div className="card-elev w-full max-w-md p-7" onClick={(e) => e.stopPropagation()}>
            <div className="mb-3 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[color:var(--color-gold)]">AR try-on</p>
                <h2 className="mt-1 font-serif text-2xl">See it on you</h2>
              </div>
              <button onClick={() => setOpen(false)} className="rounded-full p-2 hover:bg-[color:var(--color-line-soft)]"><X className="h-4 w-4" /></button>
            </div>
            <div className="aspect-[3/4] overflow-hidden rounded-xl bg-gradient-to-b from-[color:var(--color-onyx)] to-[color:var(--color-onyx-soft)]">
              <div className="flex h-full flex-col items-center justify-center gap-3 text-[color:var(--color-cream)]">
                <Camera className="h-10 w-10 text-[color:var(--color-gold)]" strokeWidth={1.5} />
                <p className="text-sm">Camera permission required</p>
                <p className="text-[11px] text-[color:var(--color-stone-400)]">{title}</p>
              </div>
            </div>
            <button className="btn btn-primary mt-4 w-full">
              Enable camera & start
            </button>
            <p className="mt-3 text-center text-[10px] text-[color:var(--color-stone-400)]">
              WebXR · processed on-device · no images leave your phone
            </p>
          </div>
        </div>
      ) : null}
    </>
  );
}
