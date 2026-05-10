"use client";

import { useState } from "react";
import { Eye, EyeOff, ImagePlus, Trash2, GripVertical, Sparkles, Tag, Boxes, Save } from "lucide-react";
import { EditDrawer } from "./EditDrawer";
import { JewelImage } from "@/components/JewelImage";
import { FunctionMark } from "@/components/v2/FunctionMark";
import { V2Badge } from "@/components/v2/Badge";
import type { Auction } from "@/lib/mock/auctions";
import { useApp } from "@/components/AppProvider";
import { cn } from "@/lib/utils";

type Tab = "details" | "media" | "attributes" | "inventory" | "seo";

const TABS: { id: Tab; label: string; mark: string }[] = [
  { id: "details", label: "Details", mark: "A2.2" },
  { id: "media", label: "Media", mark: "A2.5" },
  { id: "attributes", label: "Attributes", mark: "A2.8" },
  { id: "inventory", label: "Inventory", mark: "A4.1" },
  { id: "seo", label: "SEO", mark: "A9.8" },
];

export function ProductEditDrawer({ product, open, onClose }: { product: Auction | null; open: boolean; onClose: () => void }) {
  const { pushToast } = useApp();
  const [tab, setTab] = useState<Tab>("details");
  const [hidden, setHidden] = useState(false);

  if (!product) return null;

  const save = () => {
    pushToast({ title: `Saved ${product.title.slice(0, 32)}…`, body: "Changes audited in admin log A15.1.", tone: "success" });
    onClose();
  };

  return (
    <EditDrawer
      open={open}
      onClose={onClose}
      subtitle={`SKU JR-${product.id} · ${product.category}`}
      title={product.title}
      footer={
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs">
            <button
              onClick={() => { setHidden((v) => !v); pushToast({ title: hidden ? "Product unhidden" : "Product hidden", tone: "success" }); }}
              className="btn btn-ghost text-xs"
            >
              {hidden ? <><Eye className="h-3.5 w-3.5" strokeWidth={1.5} /> Unhide</> : <><EyeOff className="h-3.5 w-3.5" strokeWidth={1.5} /> Hide</>}
              <FunctionMark id="A2.10" />
            </button>
            <span className="text-[color:var(--color-stone-300)]">·</span>
            <button onClick={() => pushToast({ title: "Duplicated as draft" })} className="btn btn-ghost text-xs">
              Duplicate <FunctionMark id="A2.11" />
            </button>
            <span className="text-[color:var(--color-stone-300)]">·</span>
            <button onClick={() => pushToast({ title: "Soft-delete requires SuperAdmin", tone: "alert" })} className="btn btn-ghost text-xs text-[color:var(--color-alert)]">
              <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} /> Delete <FunctionMark id="A2.12" />
            </button>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={onClose} className="btn btn-ghost text-sm">Cancel</button>
            <button onClick={save} className="btn btn-primary text-sm">
              <Save className="h-4 w-4" strokeWidth={1.5} /> Save changes
            </button>
          </div>
        </div>
      }
    >
      {/* Tabs */}
      <nav className="mb-6 flex gap-1 rounded-full bg-white p-1 ring-1 ring-[color:var(--color-line)]">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={cn(
              "flex flex-1 items-center justify-center gap-1.5 rounded-full px-3 py-2 text-[12px] font-medium transition-all",
              tab === t.id ? "bg-[color:var(--color-onyx)] text-[color:var(--color-cream)]" : "text-[color:var(--color-stone-600)] hover:text-[color:var(--color-onyx)]"
            )}
          >
            {t.label}
            <FunctionMark id={t.mark} className={cn(tab === t.id && "opacity-80")} />
          </button>
        ))}
      </nav>

      {tab === "details" && (
        <div className="space-y-5">
          <div className="card p-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="label">Title <FunctionMark id="A2.2" /></label>
                <input defaultValue={product.title} className="input text-base" />
              </div>
              <div>
                <label className="label">Category</label>
                <select defaultValue={product.category} className="input">
                  {["Rings", "Earrings", "Necklaces", "Bracelets", "Pendants", "Watches", "Loose Stones"].map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="label">Metal</label>
                <select defaultValue={product.metal} className="input">
                  {["Gold", "White Gold", "Rose Gold", "Platinum", "Sterling Silver"].map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="label">Description</label>
                <textarea defaultValue={product.description} className="input min-h-[100px] text-sm" />
                <button onClick={() => pushToast({ title: "AI rewrote description (demo)", body: "Review and accept in the inline diff.", tone: "success" })} className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[color:var(--color-gold)]/10 px-3 py-1 text-[11px] font-medium text-[color:var(--color-onyx)] ring-1 ring-[color:var(--color-gold)]/40 hover:bg-[color:var(--color-gold)]/20">
                  <Sparkles className="h-3 w-3" /> AI rewrite <V2Badge tone="new" /><FunctionMark id="A2.13" />
                </button>
              </div>
            </div>
          </div>

          <div className="card p-5">
            <h3 className="mb-3 font-serif text-base text-[color:var(--color-onyx)]">Pricing</h3>
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="label">Retail (PJR)</label>
                <input defaultValue={product.retailPrice} className="input" />
                <p className="mt-1 text-[10px] text-[color:var(--color-stone-400)]"><FunctionMark id="A2.9" /></p>
              </div>
              <div>
                <label className="label">Start price</label>
                <input defaultValue={product.startingBid} className="input" />
              </div>
              <div>
                <label className="label">Buy It Now</label>
                <input defaultValue={product.buyItNow ?? ""} placeholder="optional" className="input" />
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === "media" && (
        <div className="space-y-4">
          <div className="card p-5">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-serif text-base text-[color:var(--color-onyx)]">Images <FunctionMark id="A2.5" className="ml-1" /></h3>
              <V2Badge tone="improved" label="Drag-reorder · WebP/AVIF auto" />
            </div>
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
              {[0, 1, 2, 3, 4].map((i) => (
                <div key={i} className="group relative aspect-square overflow-hidden rounded-xl ring-1 ring-[color:var(--color-line)]">
                  <JewelImage seed={`${product.id}-${i}`} category={product.category} className="h-full w-full" alt="" />
                  <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/70 to-transparent px-2 py-1.5 text-[10px] text-white opacity-0 transition-opacity group-hover:opacity-100">
                    <button title="Drag to reorder"><GripVertical className="h-3 w-3" /></button>
                    <span>{i === 0 ? "Primary" : `#${i + 1}`}</span>
                    <button title="Remove"><Trash2 className="h-3 w-3 text-[color:var(--color-rose)]" /></button>
                  </div>
                </div>
              ))}
              <button className="flex aspect-square flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-[color:var(--color-line)] bg-[color:var(--color-cream-soft)] text-[color:var(--color-stone-500)] hover:border-[color:var(--color-onyx)] hover:text-[color:var(--color-onyx)]">
                <ImagePlus className="h-5 w-5" strokeWidth={1.5} />
                <span className="text-[10px] uppercase tracking-[0.16em]">Upload</span>
              </button>
            </div>
          </div>

          <div className="card p-5">
            <h3 className="mb-2 font-serif text-base text-[color:var(--color-onyx)]">Video <FunctionMark id="A9.7" className="ml-1" /></h3>
            <input placeholder="Vimeo / YouTube URL or upload MP4" className="input" />
          </div>
        </div>
      )}

      {tab === "attributes" && (
        <div className="card p-5">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-serif text-base text-[color:var(--color-onyx)]">Attributes <FunctionMark id="A2.8" className="ml-1" /></h3>
            <button className="btn btn-outline text-xs">+ Add row</button>
          </div>
          <div className="space-y-2">
            {Object.entries(product.attributes).map(([k, v]) => (
              <div key={k} className="grid grid-cols-[180px_1fr_auto] items-center gap-2">
                <input defaultValue={k} className="input text-sm" />
                <input defaultValue={v} className="input text-sm" />
                <button className="rounded-full p-2 text-[color:var(--color-stone-400)] hover:bg-[color:var(--color-line-soft)] hover:text-[color:var(--color-alert)]">
                  <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                </button>
              </div>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-2 text-[10px]">
            <span className="rounded-full bg-[color:var(--color-line-soft)] px-2 py-0.5 ring-1 ring-[color:var(--color-line)]">tags</span>
            {["estate", "art-deco", product.metal.toLowerCase(), product.stone.toLowerCase()].map((t) => (
              <span key={t} className="rounded-full bg-[color:var(--color-onyx)] px-2 py-0.5 text-[color:var(--color-cream)]">{t}</span>
            ))}
            <button className="rounded-full bg-white px-2 py-0.5 ring-1 ring-[color:var(--color-line)]">+ tag</button>
            <FunctionMark id="A2.7" className="ml-auto" />
          </div>
        </div>
      )}

      {tab === "inventory" && (
        <div className="space-y-4">
          <div className="card p-5">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-serif text-base text-[color:var(--color-onyx)]">Stock <FunctionMark id="A4.1" className="ml-1" /></h3>
              <Boxes className="h-4 w-4 text-[color:var(--color-stone-400)]" strokeWidth={1.5} />
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="label">On hand</label>
                <input defaultValue="1" className="input" />
              </div>
              <div>
                <label className="label">Location</label>
                <select className="input"><option>Honolulu vault</option><option>Hong Kong</option><option>Mainland</option></select>
              </div>
              <div>
                <label className="label">Cost (COGS)</label>
                <input placeholder="$0.00" className="input" />
                <p className="mt-1 text-[10px] text-[color:var(--color-stone-400)]"><FunctionMark id="A14.3" /></p>
              </div>
              <div>
                <label className="label">Manufacturer</label>
                <select className="input"><option>—</option><option>Tiffany & Co</option><option>Cartier</option><option>Estate (unsigned)</option></select>
                <p className="mt-1 text-[10px] text-[color:var(--color-stone-400)]"><FunctionMark id="A14.1" /></p>
              </div>
              <div>
                <label className="label">Mfr SKU</label>
                <input placeholder="—" className="input" />
                <p className="mt-1 text-[10px] text-[color:var(--color-stone-400)]"><FunctionMark id="A14.2" /></p>
              </div>
              <div>
                <label className="label">Low-stock threshold</label>
                <input defaultValue="3" className="input" />
                <p className="mt-1 text-[10px] text-[color:var(--color-stone-400)]"><V2Badge tone="new" /><FunctionMark id="A4.8" /></p>
              </div>
            </div>
          </div>

          <div className="card p-5">
            <h3 className="mb-3 flex items-center gap-2 font-serif text-base text-[color:var(--color-onyx)]">
              Stock movements (last 30 days) <FunctionMark id="A4.6" />
            </h3>
            <ul className="space-y-1.5 text-xs">
              {[
                { at: "May 8", who: "Sarah K.", action: "Listed for auction" },
                { at: "Apr 22", who: "Daniel L.", action: "Photographed and inspected" },
                { at: "Apr 18", who: "Eric T.", action: "Received from consignor" },
              ].map((m, i) => (
                <li key={i} className="flex items-center justify-between rounded-lg bg-[color:var(--color-cream-soft)] px-3 py-2">
                  <span className="text-[color:var(--color-onyx)]">{m.action}</span>
                  <span className="text-[color:var(--color-stone-500)]">{m.who} · {m.at}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {tab === "seo" && (
        <div className="card p-5">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-serif text-base text-[color:var(--color-onyx)]">SEO meta <FunctionMark id="A9.8" className="ml-1" /></h3>
            <button onClick={() => pushToast({ title: "AI generated meta (demo)", tone: "success" })} className="inline-flex items-center gap-1.5 rounded-full bg-[color:var(--color-gold)]/10 px-3 py-1 text-[11px] font-medium text-[color:var(--color-onyx)] ring-1 ring-[color:var(--color-gold)]/40">
              <Sparkles className="h-3 w-3" /> Auto-fill <V2Badge tone="new" />
            </button>
          </div>
          <div className="space-y-4">
            <div>
              <label className="label">Page title</label>
              <input defaultValue={`${product.title} · JewelryRoom Auction`} className="input" />
              <p className="mt-1 text-[10px] text-[color:var(--color-stone-400)]">62 / 70 characters</p>
            </div>
            <div>
              <label className="label">Meta description</label>
              <textarea defaultValue={product.description.slice(0, 160)} className="input min-h-[80px] text-sm" />
              <p className="mt-1 text-[10px] text-[color:var(--color-stone-400)]">160 / 160 characters</p>
            </div>
            <div>
              <label className="label">URL slug</label>
              <input defaultValue={product.slug} className="input font-mono text-sm" />
            </div>
            <div className="rounded-xl bg-[color:var(--color-cream-soft)] p-4 text-[12px]">
              <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[color:var(--color-stone-500)]">Schema preview</div>
              <pre className="mt-2 overflow-x-auto text-[11px] text-[color:var(--color-stone-700)]">
{`{ "@type": "Product",
  "name": "${product.title}",
  "offers": { "@type": "Offer", "price": ${product.currentBid} } }`}</pre>
            </div>
          </div>
        </div>
      )}

      {/* Tag with primary editing function */}
      <div className="mt-4 flex flex-wrap items-center gap-2 text-[10px] text-[color:var(--color-stone-400)]">
        <Tag className="h-3 w-3" /> Functions on this drawer:
        <FunctionMark id="A2.2" />
        <FunctionMark id="A2.5" />
        <FunctionMark id="A2.7" />
        <FunctionMark id="A2.8" />
        <FunctionMark id="A2.9" />
        <FunctionMark id="A2.10" />
        <FunctionMark id="A2.11" />
        <FunctionMark id="A2.12" />
        <FunctionMark id="A2.13" />
        <FunctionMark id="A4.1" />
        <FunctionMark id="A4.6" />
        <FunctionMark id="A4.8" />
        <FunctionMark id="A9.8" />
      </div>
    </EditDrawer>
  );
}
