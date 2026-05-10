"use client";

import { useState } from "react";
import { Search, Upload, Plus, Eye, EyeOff, Copy, Trash2, Pencil, Sparkles, ShieldAlert, Boxes } from "lucide-react";
import { AUCTIONS, type Auction } from "@/lib/mock/auctions";
import { JewelImage } from "@/components/JewelImage";
import { FunctionMark } from "@/components/v2/FunctionMark";
import { V2Badge } from "@/components/v2/Badge";
import { useApp } from "@/components/AppProvider";
import { formatPrice } from "@/lib/utils";
import { ProductEditDrawer } from "@/components/admin/ProductEditDrawer";

export default function AdminProductsPage() {
  const { currency, pushToast } = useApp();
  const [q, setQ] = useState("");
  const [importOpen, setImportOpen] = useState(false);
  const [editing, setEditing] = useState<Auction | null>(null);
  const filtered = AUCTIONS.filter((a) => a.title.toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="space-y-5">
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-widest text-stone-500">Catalog</p>
          <h1 className="font-serif text-3xl text-onyx">Products</h1>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => pushToast({ title: "AI assist drafted descriptions for 12 lots", body: "Review in inbox.", tone: "success" })}
            className="btn btn-outline text-sm"
          >
            <Sparkles className="h-4 w-4" strokeWidth={1.5} /> AI catalog assist
            <V2Badge tone="new" /><FunctionMark id="A2.13" />
          </button>
          <button onClick={() => pushToast({ title: "Export queued (demo)", tone: "success" })} className="btn btn-ghost text-sm">Export Excel <FunctionMark id="A2.4" className="ml-1" /></button>
          <button onClick={() => setImportOpen(true)} className="btn btn-outline text-sm">
            <Upload className="h-4 w-4" /> Bulk import
            <V2Badge tone="improved" /><FunctionMark id="A2.3" />
          </button>
          <button onClick={() => pushToast({ title: "New product (demo)" })} className="btn btn-primary text-sm">
            <Plus className="h-4 w-4" /> New product <FunctionMark id="A2.1" className="ml-1" />
          </button>
        </div>
      </div>

      {/* Counterfeit detection banner */}
      <div className="flex items-center gap-3 rounded-xl border border-amber-200 bg-amber-50 p-3">
        <ShieldAlert className="h-4 w-4 text-amber-600" strokeWidth={1.5} />
        <div className="flex-1 text-[13px]">
          <strong className="text-[color:var(--color-onyx)]">Counterfeit detection on import:</strong>
          <span className="ml-1 text-[color:var(--color-stone-600)]">2 stones in last batch flagged for review (mismatched fluorescence patterns).</span>
        </div>
        <V2Badge tone="new" /><FunctionMark id="A2.14" />
        <button className="btn btn-ghost text-xs">Review</button>
      </div>

      {/* Inventory ribbon */}
      <div className="card-elev grid gap-4 p-5 sm:grid-cols-4">
        <div>
          <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[color:var(--color-stone-500)]">
            <Boxes className="h-3 w-3" strokeWidth={1.5} /> Inventory · A4
          </div>
          <div className="mt-1 font-serif text-2xl text-[color:var(--color-onyx)]">2,318 in stock</div>
          <div className="text-[11px] text-[color:var(--color-stone-500)]">across HK + Mainland + US</div>
        </div>
        <div>
          <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[color:var(--color-stone-500)]">Pending packing</div>
          <div className="mt-1 font-serif text-2xl text-[color:var(--color-onyx)]">47</div>
          <div className="mt-1 text-[10px]"><FunctionMark id="A4.4" /></div>
        </div>
        <div>
          <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[color:var(--color-stone-500)]">Stock movements (24h)</div>
          <div className="mt-1 font-serif text-2xl text-[color:var(--color-onyx)]">128</div>
          <div className="mt-1 flex flex-wrap gap-1 text-[9px]">
            <FunctionMark id="A4.6" /><FunctionMark id="A4.7" /><FunctionMark id="A4.5" />
          </div>
        </div>
        <div>
          <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[color:var(--color-stone-500)]">Bulk import / export</div>
          <div className="mt-2 flex flex-wrap gap-1 text-[9px]">
            <FunctionMark id="A4.1" /><FunctionMark id="A4.2" /><FunctionMark id="A4.3" />
          </div>
        </div>
      </div>

      <div className="card flex items-center gap-2 p-3">
        <Search className="h-4 w-4 text-stone-400" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by title, SKU, or attribute" className="flex-1 bg-transparent text-sm focus:outline-none" />
        <span className="text-xs text-stone-400">{filtered.length} of 24,318</span>
      </div>

      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-stone-50 text-xs uppercase tracking-wider text-stone-500">
            <tr>
              <th className="w-12 px-4 py-2"><input type="checkbox" className="accent-gold" /></th>
              <th className="px-4 py-2 text-left">Product</th>
              <th className="px-4 py-2 text-left">Category</th>
              <th className="px-4 py-2 text-right">Retail (PJR)</th>
              <th className="px-4 py-2 text-right">Current bid</th>
              <th className="px-4 py-2 text-center">Visibility</th>
              <th className="px-4 py-2"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-200">
            {filtered.map((a) => (
              <tr
                key={a.id}
                onClick={() => setEditing(a)}
                className="cursor-pointer hover:bg-[color:var(--color-cream-soft)]"
              >
                <td className="px-4 py-2" onClick={(e) => e.stopPropagation()}><input type="checkbox" className="accent-[color:var(--color-gold)]" /></td>
                <td className="px-4 py-2">
                  <div className="flex items-center gap-3">
                    <span className="block aspect-square h-10 overflow-hidden rounded-lg ring-1 ring-[color:var(--color-line)]">
                      <JewelImage seed={a.id} category={a.category} className="h-full w-full" alt="" />
                    </span>
                    <div>
                      <div className="line-clamp-1 font-medium text-[color:var(--color-onyx)]">{a.title}</div>
                      <div className="font-mono text-xs text-[color:var(--color-stone-400)]">SKU JR-{a.id}</div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-2 text-[color:var(--color-stone-600)]">{a.category}</td>
                <td className="px-4 py-2 text-right text-[color:var(--color-stone-700)]">{formatPrice(a.retailPrice, currency)}</td>
                <td className="px-4 py-2 text-right font-medium text-[color:var(--color-onyx)]">{formatPrice(a.currentBid, currency)}</td>
                <td className="px-4 py-2 text-center">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[color:var(--color-success)]/10 px-2 py-0.5 text-xs text-[color:var(--color-success)]">
                    <Eye className="h-3 w-3" strokeWidth={1.5} /> Live
                  </span>
                </td>
                <td className="px-4 py-2" onClick={(e) => e.stopPropagation()}>
                  <div className="flex items-center justify-end gap-1 text-[color:var(--color-stone-400)]">
                    <button title="Edit" onClick={() => setEditing(a)} className="rounded-full p-1.5 hover:bg-[color:var(--color-line-soft)] hover:text-[color:var(--color-onyx)]">
                      <Pencil className="h-4 w-4" strokeWidth={1.5} />
                    </button>
                    <button title="Hide" onClick={() => pushToast({ title: "Product hidden (demo)", tone: "success" })} className="rounded-full p-1.5 hover:bg-[color:var(--color-line-soft)] hover:text-[color:var(--color-onyx)]">
                      <EyeOff className="h-4 w-4" strokeWidth={1.5} />
                    </button>
                    <button title="Duplicate" onClick={() => pushToast({ title: "Duplicated as draft", tone: "success" })} className="rounded-full p-1.5 hover:bg-[color:var(--color-line-soft)] hover:text-[color:var(--color-onyx)]">
                      <Copy className="h-4 w-4" strokeWidth={1.5} />
                    </button>
                    <button title="Delete" onClick={() => pushToast({ title: "Soft-delete requires SuperAdmin", tone: "alert" })} className="rounded-full p-1.5 hover:bg-[color:var(--color-line-soft)] hover:text-[color:var(--color-alert)]">
                      <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="text-xs text-stone-500">
        <span className="rounded-sm bg-stone-100 px-2 py-1">
          Soft-delete only — hard delete restricted to SuperAdmin <FunctionMark id="A2.12" />
        </span>
      </div>

      <ProductEditDrawer product={editing} open={!!editing} onClose={() => setEditing(null)} />

      {importOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-onyx/40 p-4">
          <div className="card w-full max-w-lg p-6">
            <h2 className="font-serif text-2xl">Bulk import products</h2>
            <p className="mt-1 text-sm text-stone-600">Drop an XLSX or CSV. We&apos;ll preview the first 50 rows and validate before any write.</p>
            <div className="mt-4 rounded-sm border border-dashed border-stone-300 bg-stone-50 p-8 text-center text-sm text-stone-500">
              Drag file here<br /><span className="text-xs">or click to browse</span>
            </div>
            <div className="mt-4 flex items-center justify-between gap-3 text-xs text-stone-500">
              <label className="flex items-center gap-2"><input type="checkbox" className="accent-gold" defaultChecked /> Dry-run only</label>
              <div className="flex gap-2">
                <button onClick={() => setImportOpen(false)} className="btn btn-ghost">Cancel</button>
                <button onClick={() => { setImportOpen(false); pushToast({ title: "Validated 47 rows", body: "0 errors. Ready to import.", tone: "success" }); }} className="btn btn-primary">Validate</button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
