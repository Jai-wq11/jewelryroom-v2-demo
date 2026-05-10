"use client";

import { useState } from "react";
import { Play, Pause, RotateCw, CheckCircle2, AlertTriangle } from "lucide-react";
import { FunctionMark } from "@/components/v2/FunctionMark";
import { V2Badge } from "@/components/v2/Badge";
import { useApp } from "@/components/AppProvider";
import { cn } from "@/lib/utils";

type JobStatus = "ok" | "running" | "warning" | "paused";

const JOBS: Array<{ id: string; mark: string; name: string; schedule: string; lastRun: string; nextRun: string; status: JobStatus; runtime: string }> = [
  { id: "S1.1", mark: "S1.1", name: "Auto-publish scheduled auctions", schedule: "every 1 min", lastRun: "12s ago", nextRun: "in 48s", status: "ok", runtime: "180ms" },
  { id: "S1.2", mark: "S1.2", name: "Auto-end auctions", schedule: "every 1 min", lastRun: "12s ago", nextRun: "in 48s", status: "ok", runtime: "240ms" },
  { id: "S1.3", mark: "S1.3", name: "Auto-create invoice for winner", schedule: "event-driven", lastRun: "4m ago", nextRun: "on win", status: "ok", runtime: "320ms" },
  { id: "S1.4", mark: "S1.4", name: "Auto-charge saved card on win", schedule: "event-driven", lastRun: "4m ago", nextRun: "on win", status: "ok", runtime: "1.2s" },
  { id: "S2.1", mark: "S2.1", name: "Daily abandoned-cart reminder", schedule: "daily 09:00 HST", lastRun: "5h ago", nextRun: "in 19h", status: "ok", runtime: "8.4s" },
  { id: "S2.2", mark: "S2.2", name: "Daily unpaid-invoice reminder", schedule: "daily 10:00 HST", lastRun: "4h ago", nextRun: "in 20h", status: "ok", runtime: "3.1s" },
  { id: "S2.3", mark: "S2.3", name: "Weekly newsletter", schedule: "Mon 08:00 HST", lastRun: "2d ago", nextRun: "in 5d", status: "ok", runtime: "42s" },
  { id: "S2.4", mark: "S2.4", name: "Outbid notification batching", schedule: "every 5 min", lastRun: "2m ago", nextRun: "in 3m", status: "ok", runtime: "640ms" },
  { id: "S3.1", mark: "S3.1", name: "Nightly auction export to Excel", schedule: "daily 02:00 HST", lastRun: "11h ago", nextRun: "in 13h", status: "ok", runtime: "1m 12s" },
  { id: "S3.2", mark: "S3.2", name: "Daily sales report email to staff", schedule: "daily 06:00 HST", lastRun: "8h ago", nextRun: "in 16h", status: "ok", runtime: "4.8s" },
  { id: "S3.3", mark: "S3.3", name: "Inventory snapshot to Excel", schedule: "daily 03:00 HST", lastRun: "10h ago", nextRun: "in 14h", status: "warning", runtime: "2m 04s" },
  { id: "S4.1", mark: "S4.1", name: "DB backup → S3", schedule: "daily 01:00 HST", lastRun: "12h ago", nextRun: "in 12h", status: "ok", runtime: "3m 22s" },
  { id: "S4.2", mark: "S4.2", name: "Image cleanup (orphaned files)", schedule: "weekly Sun 04:00", lastRun: "6d ago", nextRun: "in 1d", status: "ok", runtime: "12m" },
  { id: "S4.3", mark: "S4.3", name: "Session table cleanup", schedule: "every 6h", lastRun: "1h ago", nextRun: "in 5h", status: "ok", runtime: "120ms" },
];

const STATUS_CONFIG: Record<JobStatus, { label: string; color: string; icon: typeof CheckCircle2 }> = {
  ok: { label: "Healthy", color: "bg-[color:var(--color-success)]/10 text-[color:var(--color-success)] ring-[color:var(--color-success)]/30", icon: CheckCircle2 },
  running: { label: "Running", color: "bg-[color:var(--color-gold)]/15 text-[color:var(--color-onyx)] ring-[color:var(--color-gold)]/40", icon: RotateCw },
  warning: { label: "Slow", color: "bg-amber-50 text-amber-700 ring-amber-200", icon: AlertTriangle },
  paused: { label: "Paused", color: "bg-[color:var(--color-line-soft)] text-[color:var(--color-stone-500)] ring-[color:var(--color-line)]", icon: Pause },
};

export default function AdminJobsPage() {
  const { pushToast } = useApp();
  const [paused, setPaused] = useState<Record<string, boolean>>({});

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[color:var(--color-stone-500)]">Background jobs</p>
          <h1 className="mt-2 font-serif text-4xl text-[color:var(--color-onyx)]">Jobs monitor</h1>
        </div>
        <V2Badge tone="new" label="A19 · New module" />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="card-elev p-5">
          <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[color:var(--color-stone-500)]">Healthy</div>
          <div className="mt-2 font-serif text-4xl text-[color:var(--color-success)]">{JOBS.filter((j) => j.status === "ok").length}</div>
          <div className="mt-1 text-[11px] text-[color:var(--color-stone-500)]">jobs running on schedule</div>
        </div>
        <div className="card-elev p-5">
          <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[color:var(--color-stone-500)]">Slow / warning</div>
          <div className="mt-2 font-serif text-4xl text-amber-600">{JOBS.filter((j) => j.status === "warning").length}</div>
          <div className="mt-1 text-[11px] text-[color:var(--color-stone-500)]">runtime above threshold</div>
        </div>
        <div className="card-elev p-5">
          <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[color:var(--color-stone-500)]">Last 24h</div>
          <div className="mt-2 font-serif text-4xl text-[color:var(--color-onyx)]">2,184</div>
          <div className="mt-1 text-[11px] text-[color:var(--color-stone-500)]">successful runs · 0 failures</div>
        </div>
      </div>

      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-[color:var(--color-cream-soft)] text-[10px] uppercase tracking-[0.18em] text-[color:var(--color-stone-500)]">
            <tr>
              <th className="px-4 py-3 text-left">Job</th>
              <th className="px-4 py-3 text-left">Schedule</th>
              <th className="px-4 py-3 text-left">Last run</th>
              <th className="px-4 py-3 text-left">Next run</th>
              <th className="px-4 py-3 text-right">Runtime</th>
              <th className="px-4 py-3 text-center">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[color:var(--color-line)]">
            {JOBS.map((j) => {
              const isPaused = paused[j.id];
              const cfg = STATUS_CONFIG[isPaused ? "paused" : j.status];
              const Icon = cfg.icon;
              return (
                <tr key={j.id} className="hover:bg-[color:var(--color-cream-soft)]">
                  <td className="px-4 py-3">
                    <div className="font-medium text-[color:var(--color-onyx)]">{j.name}</div>
                    <div className="mt-0.5"><FunctionMark id={j.mark} /></div>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-[color:var(--color-stone-500)]">{j.schedule}</td>
                  <td className="px-4 py-3 text-xs text-[color:var(--color-stone-500)]">{j.lastRun}</td>
                  <td className="px-4 py-3 text-xs text-[color:var(--color-stone-500)]">{isPaused ? "—" : j.nextRun}</td>
                  <td className="px-4 py-3 text-right font-mono text-xs text-[color:var(--color-stone-500)]">{j.runtime}</td>
                  <td className="px-4 py-3 text-center">
                    <span className={cn("inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] ring-1", cfg.color)}>
                      <Icon className="h-3 w-3" strokeWidth={2} />
                      {cfg.label}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => pushToast({ title: `Triggered ${j.id}`, body: "Running on demand…", tone: "success" })}
                        className="rounded-lg p-1.5 text-[color:var(--color-stone-500)] transition-colors hover:bg-[color:var(--color-line-soft)] hover:text-[color:var(--color-onyx)]"
                        title="Run now"
                      >
                        <Play className="h-3.5 w-3.5" strokeWidth={1.5} />
                      </button>
                      <button
                        onClick={() => setPaused((p) => ({ ...p, [j.id]: !p[j.id] }))}
                        className="rounded-lg p-1.5 text-[color:var(--color-stone-500)] transition-colors hover:bg-[color:var(--color-line-soft)] hover:text-[color:var(--color-onyx)]"
                        title={isPaused ? "Resume" : "Pause"}
                      >
                        {isPaused ? <Play className="h-3.5 w-3.5" strokeWidth={1.5} /> : <Pause className="h-3.5 w-3.5" strokeWidth={1.5} />}
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="grid gap-3 text-[11px] text-[color:var(--color-stone-500)] sm:grid-cols-2">
        <div className="card p-3 flex items-center gap-2"><FunctionMark id="A19.1" /> Live monitor with retry — any job can be force-replayed</div>
        <div className="card p-3 flex items-center gap-2"><FunctionMark id="A19.2" /> Per-job audit trail captured in admin log A15.1</div>
      </div>
    </div>
  );
}
