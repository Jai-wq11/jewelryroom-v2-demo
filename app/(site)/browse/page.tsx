"use client";

import { Suspense, useState } from "react";
import { Search, SlidersHorizontal, Sparkles, ImageIcon, Bell, X } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { AUCTIONS, CATEGORIES, type Auction } from "@/lib/mock/auctions";
import { AuctionCard } from "@/components/auction/AuctionCard";
import { FunctionMark } from "@/components/v2/FunctionMark";
import { V2Badge } from "@/components/v2/Badge";
import { useApp } from "@/components/AppProvider";

const METALS = ["Gold", "White Gold", "Rose Gold", "Platinum", "Sterling Silver"] as const;
const STONES = ["Diamond", "Sapphire", "Ruby", "Emerald", "Opal", "Pearl", "Tanzanite", "None"] as const;
const SORTS = [
  { id: "ending", label: "Ending soon" },
  { id: "newest", label: "Newest first" },
  { id: "price-low", label: "Price: low to high" },
  { id: "price-high", label: "Price: high to low" },
  { id: "bids", label: "Most active" },
  { id: "ai", label: "Smart match (AI)" },
] as const;

type SortId = (typeof SORTS)[number]["id"];

export default function BrowsePage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-screen-2xl px-6 py-12 text-sm text-stone-500">Loading…</div>}>
      <BrowsePageInner />
    </Suspense>
  );
}

function BrowsePageInner() {
  const router = useRouter();
  const params = useSearchParams();
  // Category is URL-driven so nav links from other pages always update the view
  const category = params.get("category") ?? "";
  const setCategory = (c: string) => {
    const sp = new URLSearchParams(params.toString());
    if (c) sp.set("category", c);
    else sp.delete("category");
    const qs = sp.toString();
    router.replace(qs ? `/browse?${qs}` : "/browse", { scroll: false });
  };

  const { pushToast, customAuctions } = useApp();
  const [query, setQuery] = useState("");
  const [aiMode, setAiMode] = useState(false);
  const [aiThinking, setAiThinking] = useState(false);
  const [visualOpen, setVisualOpen] = useState(false);
  const [savedOpen, setSavedOpen] = useState(false);
  const [metal, setMetal] = useState<string>("");
  const [stone, setStone] = useState<string>("");
  const [minCarat, setMinCarat] = useState<number>(0);
  const [priceMax, setPriceMax] = useState<number>(20000);
  const [sort, setSort] = useState<SortId>("ending");
  const [showAdvanced, setShowAdvanced] = useState(false);

  const aiInterpret = () => {
    setAiThinking(true);
    setTimeout(() => {
      // Pretend the AI parsed the query into structured filters
      const q = query.toLowerCase();
      if (q.includes("emerald") || q.includes("green")) setStone("Emerald");
      if (q.includes("ruby")) setStone("Ruby");
      if (q.includes("sapphire") || q.includes("blue")) setStone("Sapphire");
      if (q.includes("ring")) setCategory("Rings");
      if (q.includes("watch")) setCategory("Watches");
      if (q.includes("gold")) setMetal("Gold");
      if (q.includes("platinum")) setMetal("Platinum");
      const priceMatch = q.match(/under \$?(\d+)k?/);
      if (priceMatch) {
        const n = parseInt(priceMatch[1]);
        setPriceMax(q.includes("k") ? n * 1000 : n);
      }
      setAiThinking(false);
      setSort("ai");
      pushToast({ title: "AI parsed your query", body: "Filters applied · ranked by similarity.", tone: "success" });
    }, 900);
  };

  const allAuctions = [...customAuctions, ...AUCTIONS];
  const filtered = allAuctions.filter((a: Auction) => {
    if (category && a.category !== category) return false;
    if (metal && a.metal !== metal) return false;
    if (stone && a.stone !== stone) return false;
    if (a.carat !== undefined && minCarat > 0 && a.carat < minCarat) return false;
    if (a.currentBid > priceMax) return false;
    if (query && !aiMode) {
      const q = query.toLowerCase();
      const hay = `${a.title} ${a.category} ${a.metal} ${a.stone}`.toLowerCase();
      const tokens = q.split(/\s+/).filter(Boolean);
      if (!tokens.every((t) => hay.includes(t))) return false;
    }
    return true;
  });
  const results = [...filtered].sort((a, b) => {
    if (sort === "ending") return new Date(a.endsAt).getTime() - new Date(b.endsAt).getTime();
    if (sort === "newest") return new Date(b.startsAt).getTime() - new Date(a.startsAt).getTime();
    if (sort === "price-low") return a.currentBid - b.currentBid;
    if (sort === "price-high") return b.currentBid - a.currentBid;
    if (sort === "ai") return b.watcherCount - a.watcherCount; // mock relevance
    return b.bidCount - a.bidCount;
  });

  return (
    <div className="mx-auto max-w-screen-2xl px-5 py-8 lg:px-8">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[color:var(--color-stone-500)]">Browse</p>
          <h1 className="mt-2 font-serif text-4xl text-[color:var(--color-onyx)] lg:text-5xl">
            {category || "All live auctions"}
          </h1>
          <p className="mt-1 text-[14px] text-[color:var(--color-stone-500)]">
            {results.length.toLocaleString()} of 24,318 live lots
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setSavedOpen(true)} className="btn btn-outline text-xs">
            <Bell className="h-3.5 w-3.5" strokeWidth={1.5} /> Saved searches
            <V2Badge tone="new" /><FunctionMark id="F2.9" />
          </button>
        </div>
      </div>

      {/* Search bar — AI-aware */}
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <div className={`flex flex-1 items-center gap-2.5 rounded-full bg-white px-5 py-3 ring-1 transition-all ${aiMode ? "ring-2 ring-[color:var(--color-gold)]" : "ring-[color:var(--color-line)] focus-within:ring-2 focus-within:ring-[color:var(--color-onyx)]/20"}`}>
          {aiMode ? (
            <Sparkles className="h-4 w-4 text-[color:var(--color-gold)]" />
          ) : (
            <Search className="h-4 w-4 text-[color:var(--color-stone-400)]" />
          )}
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => { if (aiMode && e.key === "Enter") aiInterpret(); }}
            placeholder={aiMode ? "Ask in natural language: 'green stone ring under $5k', 'art deco platinum'…" : "Try ‘Burmese ruby’ or ‘1.5ct GIA emerald’"}
            className="flex-1 bg-transparent text-sm placeholder:text-[color:var(--color-stone-400)] focus:outline-none"
          />
          {aiMode ? (
            <button onClick={aiInterpret} disabled={aiThinking || !query} className="btn btn-gold text-xs">
              {aiThinking ? "Thinking…" : "Ask AI"}
            </button>
          ) : null}
          <button
            onClick={() => setAiMode((v) => !v)}
            title="Toggle AI semantic search"
            className={`rounded-full p-1.5 text-xs ring-1 ${aiMode ? "bg-[color:var(--color-onyx)] text-[color:var(--color-cream)] ring-[color:var(--color-onyx)]" : "text-[color:var(--color-stone-500)] ring-[color:var(--color-line)] hover:text-[color:var(--color-onyx)]"}`}
          >
            <Sparkles className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={() => setVisualOpen(true)}
            title="Visual search — upload a photo"
            className="rounded-full p-1.5 text-[color:var(--color-stone-500)] ring-1 ring-[color:var(--color-line)] hover:text-[color:var(--color-onyx)]"
          >
            <ImageIcon className="h-3.5 w-3.5" strokeWidth={1.5} />
          </button>
        </div>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as SortId)}
          className="input max-w-[200px]"
          aria-label="Sort"
        >
          {SORTS.map((s) => (
            <option key={s.id} value={s.id}>{s.label}{s.id === "ai" ? " · NEW" : ""}</option>
          ))}
        </select>
        <button
          onClick={() => setShowAdvanced((v) => !v)}
          className="btn btn-outline lg:hidden"
        >
          <SlidersHorizontal className="h-4 w-4" /> Filters
        </button>
      </div>

      {/* Mode hints */}
      <div className="mb-6 flex flex-wrap items-center gap-2 text-[11px]">
        {aiMode ? (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[color:var(--color-gold)]/10 px-3 py-1 text-[color:var(--color-onyx)] ring-1 ring-[color:var(--color-gold)]/40">
            <Sparkles className="h-3 w-3" /> AI mode · understands intent, ranks by similarity <FunctionMark id="F2.7" className="ml-1" />
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[color:var(--color-line-soft)] px-3 py-1 text-[color:var(--color-stone-600)] ring-1 ring-[color:var(--color-line)]">
            Keyword search <FunctionMark id="F2.2" className="ml-1" />
          </span>
        )}
        <FunctionMark id="F2.3" />
        <FunctionMark id="F2.4" />
        <FunctionMark id="F2.8" />
      </div>

      <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
        <aside className={`${showAdvanced ? "block" : "hidden"} lg:block`}>
          <div className="card sticky top-32 p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-[color:var(--color-onyx)]">Filters</h2>
              <FunctionMark id="F2.3" />
            </div>

            <div className="mb-4">
              <label className="label">Category</label>
              <select value={category} onChange={(e) => setCategory(e.target.value)} className="input">
                <option value="">All</option>
                {CATEGORIES.map((c) => (
                  <option key={c.name} value={c.name}>{c.name}</option>
                ))}
              </select>
            </div>

            <div className="mb-4">
              <label className="label">Metal</label>
              <select value={metal} onChange={(e) => setMetal(e.target.value)} className="input">
                <option value="">Any</option>
                {METALS.map((m) => <option key={m} value={m}>{m}</option>)}
              </select>
            </div>

            <div className="mb-4">
              <label className="label">Stone</label>
              <select value={stone} onChange={(e) => setStone(e.target.value)} className="input">
                <option value="">Any</option>
                {STONES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            <div className="mb-4">
              <label className="label">Min carat: {minCarat.toFixed(1)}</label>
              <input
                type="range" min="0" max="5" step="0.1"
                value={minCarat}
                onChange={(e) => setMinCarat(parseFloat(e.target.value))}
                className="w-full accent-[color:var(--color-gold)]"
              />
            </div>

            <div className="mb-4">
              <label className="label">Max price: ${priceMax.toLocaleString()}</label>
              <input
                type="range" min="100" max="20000" step="100"
                value={priceMax}
                onChange={(e) => setPriceMax(parseInt(e.target.value))}
                className="w-full accent-[color:var(--color-gold)]"
              />
            </div>

            <button
              onClick={() => { setCategory(""); setMetal(""); setStone(""); setMinCarat(0); setPriceMax(20000); setQuery(""); }}
              className="btn btn-ghost w-full text-xs"
            >
              Reset filters
            </button>

            <div className="mt-4 hairline pt-4">
              <button
                onClick={() => pushToast({ title: "Search saved", body: "You'll get email + SMS alerts for new matches.", tone: "success" })}
                className="btn btn-outline w-full text-xs"
              >
                <Bell className="h-3.5 w-3.5" strokeWidth={1.5} /> Save this search
              </button>
              <p className="mt-2 text-center text-[10px] text-[color:var(--color-stone-500)]"><FunctionMark id="F2.9" /></p>
            </div>
          </div>
        </aside>

        <div>
          {results.length === 0 ? (
            <div className="card p-12 text-center text-sm text-[color:var(--color-stone-500)]">
              No matching lots. Try widening your filters.
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 xl:grid-cols-4">
              {results.map((a) => (
                <AuctionCard key={a.id} auction={a} />
              ))}
            </div>
          )}

          <div className="mt-12 text-center text-xs text-[color:var(--color-stone-500)]">
            <span className="inline-flex items-center gap-2 rounded-full bg-[color:var(--color-cream-soft)] px-4 py-2 ring-1 ring-[color:var(--color-line)]">
              Infinite scroll loads next 24 lots automatically
              <FunctionMark id="F2.5" />
            </span>
          </div>
        </div>
      </div>

      {/* Recently viewed */}
      <section className="mt-16 border-t border-[color:var(--color-line)] pt-10">
        <div className="mb-5 flex items-center gap-3">
          <h2 className="font-serif text-2xl text-[color:var(--color-onyx)]">Recently viewed</h2>
          <FunctionMark id="F2.6" />
          <FunctionMark id="F2.1" />
        </div>
        <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-6">
          {AUCTIONS.slice(6, 12).map((a) => (
            <AuctionCard key={a.id} auction={a} />
          ))}
        </div>
      </section>

      {/* Visual search modal */}
      {visualOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm" onClick={() => setVisualOpen(false)}>
          <div className="card-elev w-full max-w-md p-7" onClick={(e) => e.stopPropagation()}>
            <div className="mb-3 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[color:var(--color-gold)]">New in v2</p>
                <h2 className="mt-1 font-serif text-2xl">Visual search</h2>
              </div>
              <button onClick={() => setVisualOpen(false)} className="rounded-full p-2 hover:bg-[color:var(--color-line-soft)]"><X className="h-4 w-4" /></button>
            </div>
            <p className="text-sm text-[color:var(--color-stone-600)]">Upload a photo or take one — we&apos;ll find visually similar lots in the catalog.</p>
            <div className="mt-5 rounded-xl border-2 border-dashed border-[color:var(--color-line)] bg-[color:var(--color-cream-soft)] p-10 text-center text-sm text-[color:var(--color-stone-500)]">
              <ImageIcon className="mx-auto h-8 w-8 text-[color:var(--color-stone-400)]" strokeWidth={1.5} />
              <div className="mt-2">Drop a photo here</div>
              <div className="text-[11px] text-[color:var(--color-stone-400)]">JPG · PNG · HEIC up to 10MB</div>
            </div>
            <button
              onClick={() => { setVisualOpen(false); setSort("ai"); pushToast({ title: "Visual search complete", body: "Showing 24 visually similar lots.", tone: "success" }); }}
              className="btn btn-primary mt-5 w-full"
            >
              Use sample image
            </button>
            <p className="mt-3 text-center text-[10px] text-[color:var(--color-stone-400)]"><FunctionMark id="F2.8" /> · powered by CLIP image embeddings</p>
          </div>
        </div>
      ) : null}

      {/* Saved searches drawer */}
      {savedOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm" onClick={() => setSavedOpen(false)}>
          <div className="card-elev w-full max-w-md p-7" onClick={(e) => e.stopPropagation()}>
            <div className="mb-3 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[color:var(--color-gold)]">Saved searches · F2.9</p>
                <h2 className="mt-1 font-serif text-2xl">Your alerts</h2>
              </div>
              <button onClick={() => setSavedOpen(false)} className="rounded-full p-2 hover:bg-[color:var(--color-line-soft)]"><X className="h-4 w-4" /></button>
            </div>
            <ul className="mt-3 space-y-2 text-sm">
              {[
                { q: "Burmese ruby pendant under $3k", count: 4, mode: "Email + SMS" },
                { q: "Vintage Rolex Datejust", count: 12, mode: "Email" },
                { q: "Old mine cut diamond, 1ct+", count: 7, mode: "SMS" },
              ].map((s) => (
                <li key={s.q} className="rounded-xl bg-[color:var(--color-cream-soft)] p-3 ring-1 ring-[color:var(--color-line)]">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-[color:var(--color-onyx)]">{s.q}</span>
                    <span className="rounded-full bg-[color:var(--color-gold)]/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[color:var(--color-onyx)]">{s.count} new</span>
                  </div>
                  <div className="mt-1 text-[11px] text-[color:var(--color-stone-500)]">Notify via {s.mode}</div>
                </li>
              ))}
            </ul>
            <button onClick={() => setSavedOpen(false)} className="btn btn-ghost mt-4 w-full text-xs">Manage in Account →</button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
