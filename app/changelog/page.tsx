"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Search } from "lucide-react";
import { CHANGELOG, DECISION_COLOR, DECISION_LABEL, totalsByDecision, type Decision } from "@/lib/changelog";
import { cn } from "@/lib/utils";

const DECISION_ORDER: Decision[] = ["keep", "change", "add", "remove", "skip"];

export default function ChangelogPage() {
  const [q, setQ] = useState("");
  const [decision, setDecision] = useState<Decision | "all">("all");
  const [moduleId, setModuleId] = useState<string>("all");

  const totals = totalsByDecision();

  const modulesMap = new Map<string, string>();
  CHANGELOG.forEach((e) => modulesMap.set(e.moduleId, `${e.moduleId} — ${e.module}`));
  const modules = Array.from(modulesMap.entries()).map(([id, label]) => ({ id, label }));

  const filtered = CHANGELOG.filter((e) => {
    if (decision !== "all" && e.decision !== decision) return false;
    if (moduleId !== "all" && e.moduleId !== moduleId) return false;
    if (q) {
      const t = q.toLowerCase();
      const hay = `${e.id} ${e.name} ${e.module} ${e.today} ${e.notes ?? ""}`.toLowerCase();
      if (!hay.includes(t)) return false;
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-ivory">
      <header className="border-b border-stone-200 bg-onyx text-ivory">
        <div className="mx-auto max-w-screen-2xl px-6 py-10">
          <Link href="/" className="inline-flex items-center gap-1 text-xs uppercase tracking-wider text-stone-400 hover:text-gold">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to demo
          </Link>
          <h1 className="mt-2 font-serif text-4xl text-ivory lg:text-5xl">v2 Changelog</h1>
          <p className="mt-2 max-w-2xl text-sm text-stone-300">
            All {CHANGELOG.length} functions inventoried in the JewelryRoom_v2_ClientReview document — with the
            recommended v2 decision and notes. Filter by decision or module, click any row to see context.
          </p>

          <div className="mt-6 flex flex-wrap gap-2 text-xs">
            {DECISION_ORDER.filter((d) => totals[d]).map((d) => (
              <button
                key={d}
                onClick={() => setDecision(decision === d ? "all" : d)}
                className={cn(
                  "rounded-sm border px-2.5 py-1 font-medium transition-colors",
                  decision === d ? "border-gold bg-gold text-onyx" : "border-stone-700 text-stone-300 hover:border-gold hover:text-gold"
                )}
              >
                {DECISION_LABEL[d]} <span className="opacity-60">· {totals[d]}</span>
              </button>
            ))}
            <button onClick={() => { setDecision("all"); setModuleId("all"); setQ(""); }} className="rounded-sm border border-stone-700 px-2.5 py-1 text-stone-400 hover:border-gold hover:text-gold">
              Reset
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-screen-2xl px-6 py-8">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <div className="flex flex-1 min-w-[240px] items-center gap-2 rounded-sm border border-stone-300 bg-white px-3 py-2">
            <Search className="h-4 w-4 text-stone-400" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by ID, name, module, notes…" className="flex-1 bg-transparent text-sm focus:outline-none" />
          </div>
          <select value={moduleId} onChange={(e) => setModuleId(e.target.value)} className="input max-w-xs">
            <option value="all">All modules</option>
            {modules.map((m) => <option key={m.id} value={m.id}>{m.label}</option>)}
          </select>
          <span className="text-xs text-stone-500">{filtered.length} of {CHANGELOG.length}</span>
        </div>

        <div className="card overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-stone-50 text-xs uppercase tracking-wider text-stone-500">
              <tr>
                <th className="w-20 px-3 py-2 text-left">ID</th>
                <th className="px-3 py-2 text-left">Function</th>
                <th className="hidden px-3 py-2 text-left lg:table-cell">Module</th>
                <th className="hidden px-3 py-2 text-left xl:table-cell">Today</th>
                <th className="px-3 py-2 text-left">Decision</th>
                <th className="px-3 py-2 text-left">v2 notes</th>
                <th className="hidden px-3 py-2 text-left lg:table-cell">Linked pages</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200">
              {filtered.map((e) => (
                <tr key={e.id} className="hover:bg-stone-50">
                  <td className="px-3 py-2 align-top">
                    <span className="rounded-sm bg-onyx px-1.5 py-0.5 font-mono text-[10px] font-semibold text-ivory">{e.id}</span>
                  </td>
                  <td className="px-3 py-2 align-top text-onyx">{e.name}</td>
                  <td className="hidden px-3 py-2 align-top text-stone-600 lg:table-cell">{e.module}</td>
                  <td className="hidden px-3 py-2 align-top text-xs text-stone-500 xl:table-cell">{e.today}</td>
                  <td className="px-3 py-2 align-top">
                    <span className={cn("rounded-sm border px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider", DECISION_COLOR[e.decision])}>
                      {DECISION_LABEL[e.decision]}
                    </span>
                  </td>
                  <td className="px-3 py-2 align-top text-xs text-stone-700">{e.notes ?? <span className="text-stone-400">—</span>}</td>
                  <td className="hidden px-3 py-2 align-top text-xs text-stone-500 lg:table-cell">
                    {e.routes.map((r, i) => (
                      <Link
                        key={r}
                        href={r.replace("[id]", "1001")}
                        className="text-onyx underline-offset-4 hover:underline"
                      >
                        {r}{i < e.routes.length - 1 ? ", " : ""}
                      </Link>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 ? (
          <p className="mt-6 text-center text-sm text-stone-500">No matching functions. Try widening filters.</p>
        ) : null}
      </div>
    </div>
  );
}
