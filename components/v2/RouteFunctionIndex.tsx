"use client";

import { usePathname } from "next/navigation";
import { getEntriesForRoute, DECISION_LABEL, type Decision } from "@/lib/changelog";
import { cn } from "@/lib/utils";

const DOT: Record<Decision, string> = {
  add: "bg-[color:var(--color-success)]",
  change: "bg-[color:var(--color-gold)]",
  remove: "bg-[color:var(--color-alert)]",
  keep: "bg-[color:var(--color-stone-300)]",
  skip: "bg-[color:var(--color-stone-300)]",
};

/**
 * Thin strip listed at the bottom of every page that surfaces ALL function IDs
 * tied to the current route — so 100% of the docx is visible inline, not just
 * the elements that have an inline FunctionMark.
 */
export function RouteFunctionIndex() {
  const pathname = usePathname();
  const entries = getEntriesForRoute(pathname);
  if (entries.length === 0) return null;

  // Group by module
  const byModule = new Map<string, typeof entries>();
  for (const e of entries) {
    const k = `${e.moduleId} · ${e.module}`;
    if (!byModule.has(k)) byModule.set(k, []);
    byModule.get(k)!.push(e);
  }

  return (
    <section
      aria-label="Function index"
      className="border-t border-[color:var(--color-line)] bg-[color:var(--color-cream-soft)]"
    >
      <div className="mx-auto max-w-screen-2xl px-8 py-6">
        <div className="mb-3 flex items-center justify-between gap-3">
          <div className="flex items-baseline gap-3">
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[color:var(--color-stone-500)]">
              Function index · this page
            </span>
            <span className="text-[11px] text-[color:var(--color-stone-400)]">
              {entries.length} function{entries.length === 1 ? "" : "s"} mapped to v2 doc
            </span>
          </div>
          <div className="flex items-center gap-3 text-[10px] text-[color:var(--color-stone-500)]">
            <span className="flex items-center gap-1.5"><span className={cn("h-1.5 w-1.5 rounded-full", DOT.keep)} /> Keep</span>
            <span className="flex items-center gap-1.5"><span className={cn("h-1.5 w-1.5 rounded-full", DOT.change)} /> Improved</span>
            <span className="flex items-center gap-1.5"><span className={cn("h-1.5 w-1.5 rounded-full", DOT.add)} /> New v2</span>
            <span className="flex items-center gap-1.5"><span className={cn("h-1.5 w-1.5 rounded-full", DOT.remove)} /> Removed</span>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
          {Array.from(byModule.entries()).map(([moduleLabel, items]) => (
            <div key={moduleLabel} className="rounded-xl bg-white p-4 ring-1 ring-[color:var(--color-line)]">
              <div className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[color:var(--color-stone-500)]">
                {moduleLabel}
              </div>
              <ul className="flex flex-wrap gap-1.5">
                {items.map((e) => (
                  <li key={e.id}>
                    <span
                      title={`${e.id} · ${DECISION_LABEL[e.decision]} — ${e.name}${e.notes ? ` · v2: ${e.notes}` : ""}`}
                      className="inline-flex cursor-help items-center gap-1 rounded-full bg-[color:var(--color-cream-soft)] px-2 py-0.5 text-[10px] font-medium text-[color:var(--color-stone-700)] ring-1 ring-[color:var(--color-line)] transition-colors hover:ring-[color:var(--color-onyx)]/40"
                    >
                      <span className={cn("h-1.5 w-1.5 rounded-full", DOT[e.decision])} />
                      <span className="font-mono">{e.id}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
