"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronRight, X, Sparkles, ExternalLink } from "lucide-react";
import { CHANGELOG, DECISION_COLOR, DECISION_LABEL, getEntriesForRoute } from "@/lib/changelog";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function ChangelogDrawer() {
  const pathname = usePathname();
  const [openSig, setOpenSig] = useState<string | null>(null);
  const open = openSig === pathname;
  const setOpen = (next: boolean) => setOpenSig(next ? pathname : null);
  const entries = getEntriesForRoute(pathname);

  const counts = entries.reduce(
    (acc, e) => ((acc[e.decision] = (acc[e.decision] ?? 0) + 1), acc),
    {} as Record<string, number>
  );

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="group fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full bg-onyx px-4 py-2.5 text-xs font-medium text-cream shadow-lg shadow-black/20 transition-all hover:translate-y-[-1px] hover:shadow-xl hover:shadow-black/30"
        aria-label="Open v2 changelog"
        style={{ background: "var(--color-onyx)", color: "var(--color-cream)" }}
      >
        <Sparkles className="h-3.5 w-3.5 text-[color:var(--color-gold)]" />
        v2 Changelog
        <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[color:var(--color-gold)] px-1.5 text-[10px] font-semibold text-[color:var(--color-onyx)]">
          {entries.length}
        </span>
      </button>

      <div
        className={cn(
          "fixed inset-0 z-50 bg-black/30 backdrop-blur-sm transition-opacity",
          open ? "opacity-100" : "pointer-events-none opacity-0"
        )}
        onClick={() => setOpen(false)}
      />
      <aside
        className={cn(
          "fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-cream shadow-2xl transition-transform duration-300 sm:max-w-lg",
          open ? "translate-x-0" : "translate-x-full"
        )}
        style={{ background: "var(--color-cream)" }}
      >
        <header className="flex items-start justify-between gap-4 border-b border-[color:var(--color-line)] px-7 pt-7 pb-5">
          <div>
            <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[color:var(--color-gold)]">
              <Sparkles className="h-3 w-3" /> Changes on this page
            </div>
            <h2 className="mt-2 font-serif text-3xl text-[color:var(--color-onyx)]">
              {entries.length} function{entries.length === 1 ? "" : "s"}
            </h2>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="rounded-full p-2 text-[color:var(--color-stone-500)] transition-colors hover:bg-[color:var(--color-line-soft)] hover:text-[color:var(--color-onyx)]"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </header>

        <div className="flex flex-wrap gap-1.5 border-b border-[color:var(--color-line)] px-7 py-3 text-[10px]">
          {(["keep", "change", "add", "remove"] as const).map((d) =>
            counts[d] ? (
              <span
                key={d}
                className={cn("rounded-full px-2.5 py-1 font-semibold uppercase tracking-[0.14em]", DECISION_COLOR[d])}
              >
                {DECISION_LABEL[d]} · {counts[d]}
              </span>
            ) : null
          )}
        </div>

        <div className="scrollbar-thin flex-1 overflow-y-auto px-7 py-5">
          {entries.length === 0 ? (
            <p className="text-sm text-[color:var(--color-stone-500)]">
              No tracked changes for this route.
            </p>
          ) : (
            <ul className="space-y-3">
              {entries.map((e) => (
                <li key={e.id} className="rounded-xl bg-white p-4 ring-1 ring-[color:var(--color-line)]">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="rounded-md bg-[color:var(--color-onyx)] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[color:var(--color-cream)]">
                        {e.id}
                      </span>
                      <span
                        className={cn(
                          "rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em]",
                          DECISION_COLOR[e.decision]
                        )}
                      >
                        {DECISION_LABEL[e.decision]}
                      </span>
                    </div>
                    <span className="text-[10px] uppercase tracking-[0.16em] text-[color:var(--color-stone-400)]">{e.module}</span>
                  </div>
                  <h3 className="mt-2.5 text-sm font-medium text-[color:var(--color-onyx)]">{e.name}</h3>
                  {e.today ? (
                    <p className="mt-1 text-xs leading-relaxed text-[color:var(--color-stone-500)]">
                      <span className="font-medium text-[color:var(--color-stone-600)]">Today:</span> {e.today}
                    </p>
                  ) : null}
                  {e.notes ? (
                    <p className="mt-1 text-xs leading-relaxed text-[color:var(--color-stone-700)]">
                      <span className="font-medium text-[color:var(--color-success)]">v2:</span> {e.notes}
                    </p>
                  ) : null}
                </li>
              ))}
            </ul>
          )}
        </div>

        <footer className="border-t border-[color:var(--color-line)] px-7 py-4">
          <Link
            href="/changelog"
            className="flex items-center justify-between text-xs font-medium text-[color:var(--color-onyx)] transition-opacity hover:opacity-70"
          >
            <span className="flex items-center gap-1.5">
              <ExternalLink className="h-3.5 w-3.5" />
              View all {CHANGELOG.length} v2 decisions
            </span>
            <ChevronRight className="h-3.5 w-3.5" />
          </Link>
        </footer>
      </aside>
    </>
  );
}
