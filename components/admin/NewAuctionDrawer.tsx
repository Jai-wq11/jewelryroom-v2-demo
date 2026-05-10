"use client";

import { useState } from "react";
import { Save, Sparkles, AlertTriangle } from "lucide-react";
import { EditDrawer } from "./EditDrawer";
import { JewelImage } from "@/components/JewelImage";
import { CountdownTimer } from "@/components/auction/CountdownTimer";
import { FunctionMark } from "@/components/v2/FunctionMark";
import { V2Badge } from "@/components/v2/Badge";
import type { Auction } from "@/lib/mock/auctions";
import { useApp } from "@/components/AppProvider";
import { formatPrice } from "@/lib/utils";
import { useNow } from "@/lib/useNow";

const CATEGORIES: Auction["category"][] = ["Rings", "Earrings", "Necklaces", "Bracelets", "Pendants", "Watches", "Loose Stones"];
const METALS: Auction["metal"][] = ["Gold", "White Gold", "Rose Gold", "Platinum", "Sterling Silver"];
const STONES: Auction["stone"][] = ["Diamond", "Sapphire", "Ruby", "Emerald", "Opal", "Pearl", "Tanzanite", "None"];
const KARATS: NonNullable<Auction["karat"]>[] = ["10K", "14K", "18K", "22K", "24K"];
const CERTS: NonNullable<Auction["certification"]>[] = ["GIA", "IGI", "AGS", "EGL", "None"];

type Props = {
  open: boolean;
  onClose: () => void;
};

export function NewAuctionDrawer({ open, onClose }: Props) {
  const { addAuction, pushToast, currency } = useApp();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<Auction["category"]>("Rings");
  const [metal, setMetal] = useState<Auction["metal"]>("Gold");
  const [karat, setKarat] = useState<NonNullable<Auction["karat"]>>("14K");
  const [stone, setStone] = useState<Auction["stone"]>("Diamond");
  const [carat, setCarat] = useState<string>("1.0");
  const [cert, setCert] = useState<NonNullable<Auction["certification"]>>("GIA");
  const [description, setDescription] = useState("");
  const [retailPrice, setRetailPrice] = useState<string>("2500");
  const [startingBid, setStartingBid] = useState<string>("1");
  const [reservePrice, setReservePrice] = useState<string>("");
  const [buyItNow, setBuyItNow] = useState<string>("");
  const [startInHours, setStartInHours] = useState<string>("0");
  const [runHours, setRunHours] = useState<string>("48");
  const [increment, setIncrement] = useState("standard");
  const [antiSnipeWindow, setAntiSnipeWindow] = useState<string>("5");
  const [antiSnipeExtend, setAntiSnipeExtend] = useState<string>("60");

  const reset = () => {
    setTitle(""); setDescription(""); setRetailPrice("2500"); setStartingBid("1");
    setReservePrice(""); setBuyItNow(""); setStartInHours("0"); setRunHours("48");
    setCarat("1.0");
  };

  const submit = () => {
    if (!title.trim()) {
      pushToast({ title: "Title required", body: "Add a title before publishing.", tone: "alert" });
      return;
    }
    const id = String(700000 + Math.floor(Math.random() * 99999));
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "").slice(0, 60);
    const startsAt = new Date(Date.now() + parseFloat(startInHours || "0") * 3_600_000).toISOString();
    const endsAt = new Date(Date.now() + (parseFloat(startInHours || "0") + parseFloat(runHours || "48")) * 3_600_000).toISOString();
    const auction: Auction = {
      id,
      slug,
      title: title.trim(),
      category,
      metal,
      karat: stone === "None" || metal === "Sterling Silver" ? undefined : karat,
      stone,
      carat: stone === "None" ? undefined : parseFloat(carat || "0") || undefined,
      certification: cert === "None" ? undefined : cert,
      retailPrice: parseFloat(retailPrice) || 0,
      startingBid: parseFloat(startingBid) || 1,
      currentBid: parseFloat(startingBid) || 1,
      buyItNow: buyItNow ? parseFloat(buyItNow) : undefined,
      bidCount: 0,
      watcherCount: 0,
      startsAt,
      endsAt,
      description: description.trim() || `${title.trim()} — added via admin.`,
      attributes: {
        Metal: `${karat} ${metal}`,
        ...(stone !== "None" && carat ? { "Center stone": `${carat}ct ${stone}` } : {}),
        ...(cert !== "None" ? { Certification: cert } : {}),
        "Increment tier": increment,
        "Anti-snipe": `${antiSnipeWindow} min window · +${antiSnipeExtend}s extend`,
        Source: "Created via admin · admin auction creator",
      },
      imageQuery: `${stone} ${category}`.toLowerCase(),
      bids: [],
      reserveMet: !reservePrice || parseFloat(startingBid) >= parseFloat(reservePrice),
    };
    addAuction(auction);
    pushToast({
      title: `JR-${id} published`,
      body: `${auction.title.slice(0, 40)} is live · runs ${runHours}h`,
      tone: "success",
    });
    reset();
    onClose();
  };

  // Live preview values
  const now = useNow();
  const baseNow = now || 0;
  const previewStart = new Date(baseNow + parseFloat(startInHours || "0") * 3_600_000).toISOString();
  const previewEnd = new Date(baseNow + (parseFloat(startInHours || "0") + parseFloat(runHours || "48")) * 3_600_000).toISOString();

  return (
    <EditDrawer
      open={open}
      onClose={onClose}
      subtitle="Admin · publish a new auction"
      title="New auction"
      footer={
        <div className="flex items-center justify-between gap-3">
          <span className="text-[11px] text-[color:var(--color-stone-500)]">
            Auction will be assigned a JR-prefixed item ID on publish.
          </span>
          <div className="flex items-center gap-2">
            <button onClick={onClose} className="btn btn-ghost text-sm">Cancel</button>
            <button onClick={submit} className="btn btn-primary text-sm">
              <Save className="h-4 w-4" strokeWidth={1.5} /> Publish auction
            </button>
          </div>
        </div>
      }
    >
      {/* Preview card */}
      <div className="mb-6 flex items-center gap-5 rounded-2xl bg-white p-5 ring-1 ring-[color:var(--color-line)]">
        <div className="aspect-square h-24 shrink-0 overflow-hidden rounded-xl">
          <JewelImage seed={`${title || "preview"}-${category}`} category={category} className="h-full w-full" alt="" />
        </div>
        <div className="flex-1">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[color:var(--color-stone-500)]">{category} · live preview</p>
          <h3 className="mt-1 line-clamp-2 font-serif text-lg text-[color:var(--color-onyx)]">{title || "Untitled lot"}</h3>
          <div className="mt-2 flex items-center gap-3 text-[12px]">
            <span className="font-serif text-base">{formatPrice(parseFloat(startingBid) || 0, currency)} start</span>
            <span className="text-[color:var(--color-stone-400)]">·</span>
            <span><CountdownTimer endsAt={previewEnd} /></span>
            {parseFloat(startInHours) > 0 ? <span className="text-[color:var(--color-stone-500)]">starts in {startInHours}h</span> : null}
          </div>
        </div>
      </div>

      {/* Item details */}
      <section className="card mb-5 p-5">
        <h3 className="mb-3 font-serif text-base text-[color:var(--color-onyx)]">Item details <FunctionMark id="A2.1" className="ml-1" /></h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="label">Title <FunctionMark id="A2.2" /></label>
            <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. 2.05 CT NATURAL DIAMOND TENNIS BRACELET — 14K WHITE GOLD" className="input text-base" />
          </div>
          <div>
            <label className="label">Category</label>
            <select value={category} onChange={(e) => setCategory(e.target.value as Auction["category"])} className="input">
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Metal</label>
            <select value={metal} onChange={(e) => setMetal(e.target.value as Auction["metal"])} className="input">
              {METALS.map((m) => <option key={m} value={m}>{m}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Karat</label>
            <select value={karat} onChange={(e) => setKarat(e.target.value as NonNullable<Auction["karat"]>)} className="input">
              {KARATS.map((k) => <option key={k} value={k}>{k}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Stone</label>
            <select value={stone} onChange={(e) => setStone(e.target.value as Auction["stone"])} className="input">
              {STONES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Carat weight</label>
            <input value={carat} onChange={(e) => setCarat(e.target.value)} placeholder="0.00" className="input" />
          </div>
          <div>
            <label className="label">Certification</label>
            <select value={cert} onChange={(e) => setCert(e.target.value as NonNullable<Auction["certification"]>)} className="input">
              {CERTS.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="label">Description</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} className="input min-h-[100px] text-sm" placeholder="Describe the lot, provenance, condition…" />
            <button onClick={() => { setDescription(`${title || "This lot"} — a refined example of estate craftsmanship. Polished to gem-grade with thoughtful detailing throughout. Fully inspected and authenticated by JewelryRoom specialists.`); pushToast({ title: "AI drafted description (demo)", tone: "success" }); }} className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[color:var(--color-cream-soft)] px-3 py-1 text-[11px] font-medium text-[color:var(--color-onyx)] ring-1 ring-[color:var(--color-line)] hover:ring-[color:var(--color-onyx)]">
              <Sparkles className="h-3 w-3" /> AI draft <V2Badge tone="new" /><FunctionMark id="A2.13" />
            </button>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="card mb-5 p-5">
        <h3 className="mb-3 font-serif text-base text-[color:var(--color-onyx)]">Pricing <FunctionMark id="A3.7" className="ml-1" /></h3>
        <div className="grid gap-4 sm:grid-cols-4">
          <div>
            <label className="label">Retail (PJR) <FunctionMark id="A2.9" /></label>
            <input value={retailPrice} onChange={(e) => setRetailPrice(e.target.value)} className="input" />
          </div>
          <div>
            <label className="label">Start price</label>
            <input value={startingBid} onChange={(e) => setStartingBid(e.target.value)} className="input" />
          </div>
          <div>
            <label className="label">Reserve <FunctionMark id="A3.7" /></label>
            <input value={reservePrice} onChange={(e) => setReservePrice(e.target.value)} placeholder="hidden" className="input" />
          </div>
          <div>
            <label className="label">Buy It Now <FunctionMark id="A3.8" /></label>
            <input value={buyItNow} onChange={(e) => setBuyItNow(e.target.value)} placeholder="optional" className="input" />
          </div>
        </div>
      </section>

      {/* Schedule */}
      <section className="card mb-5 p-5">
        <h3 className="mb-3 font-serif text-base text-[color:var(--color-onyx)]">Schedule <FunctionMark id="A3.1" className="ml-1" /></h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label">Starts in (hours)</label>
            <input type="number" min="0" value={startInHours} onChange={(e) => setStartInHours(e.target.value)} className="input" />
            <p className="mt-1 text-[10px] text-[color:var(--color-stone-400)]">Goes live at {new Date(previewStart).toLocaleString()}</p>
          </div>
          <div>
            <label className="label">Runs for (hours)</label>
            <input type="number" min="1" value={runHours} onChange={(e) => setRunHours(e.target.value)} className="input" />
            <p className="mt-1 text-[10px] text-[color:var(--color-stone-400)]">Ends at {new Date(previewEnd).toLocaleString()}</p>
          </div>
        </div>
      </section>

      {/* Bid rules */}
      <section className="card mb-5 p-5">
        <h3 className="mb-3 font-serif text-base text-[color:var(--color-onyx)]">Bid rules</h3>
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="sm:col-span-3">
            <label className="label">Increment tier <FunctionMark id="A3.9" /></label>
            <select value={increment} onChange={(e) => setIncrement(e.target.value)} className="input">
              <option value="standard">Standard ($1 → $25 step, $25 → $100 step…)</option>
              <option value="fine">Fine art (10% step)</option>
              <option value="custom">Custom</option>
            </select>
          </div>
          <div>
            <label className="label">Anti-snipe window (min) <FunctionMark id="A3.10" /></label>
            <input type="number" value={antiSnipeWindow} onChange={(e) => setAntiSnipeWindow(e.target.value)} className="input" />
          </div>
          <div>
            <label className="label">Extend (sec)</label>
            <input type="number" value={antiSnipeExtend} onChange={(e) => setAntiSnipeExtend(e.target.value)} className="input" />
          </div>
          <div className="sm:col-span-3 flex items-start gap-2 rounded-xl bg-amber-50 p-3 text-[11px] text-amber-800 ring-1 ring-amber-200">
            <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
            Once a bid is placed, end-time changes will require SuperAdmin re-confirm per A3.3 policy.
          </div>
        </div>
      </section>

      <div className="mb-2 flex flex-wrap items-center gap-2 text-[10px] text-[color:var(--color-stone-400)]">
        Functions on this drawer:
        <FunctionMark id="A2.1" />
        <FunctionMark id="A2.2" />
        <FunctionMark id="A2.9" />
        <FunctionMark id="A2.13" />
        <FunctionMark id="A3.1" />
        <FunctionMark id="A3.2" />
        <FunctionMark id="A3.7" />
        <FunctionMark id="A3.8" />
        <FunctionMark id="A3.9" />
        <FunctionMark id="A3.10" />
        <FunctionMark id="S1.1" />
      </div>
    </EditDrawer>
  );
}
