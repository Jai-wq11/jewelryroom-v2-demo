"use client";

import { useState } from "react";
import { Sparkles, X, Send, Brain, Wrench, Check, AlertTriangle, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useApp } from "@/components/AppProvider";
import { respondPlan, respondBuild, suggestedFor, type AIResponse } from "@/lib/aiResponses";
import { FunctionMark } from "@/components/v2/FunctionMark";

type Mode = "plan" | "build";

type Msg =
  | { from: "you"; text: string; mode: Mode }
  | { from: "ai"; mode: Mode; resp: AIResponse; pending?: boolean; confirmed?: boolean; cancelled?: boolean };

export function AdminAIAssist() {
  const { pushToast } = useApp();
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<Mode>("plan");
  const [draft, setDraft] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([
    {
      from: "ai",
      mode: "plan",
      resp: {
        type: "plan",
        text:
          "Hi Eric — I'm your admin AI assistant. I'm in Plan mode by default (read-only analysis). Switch to Build mode to have me execute actions, with confirmation per step.",
        bullets: [
          "Plan: analyze sales, suggest prices, flag fraud, draft messages, recommend reorders",
          "Build: change prices, cancel bids, send broadcasts, adjust points — every action requires your tap",
        ],
      },
    },
  ]);

  const send = (text?: string) => {
    const t = (text ?? draft).trim();
    if (!t) return;
    setMsgs((p) => [...p, { from: "you", text: t, mode }]);
    setDraft("");
    setTimeout(() => {
      const resp = mode === "plan" ? respondPlan(t) : respondBuild(t);
      const isPending = resp.type === "build";
      setMsgs((p) => [...p, { from: "ai", mode, resp, pending: isPending }]);
    }, 600);
  };

  const confirmAction = (idx: number) => {
    setMsgs((p) =>
      p.map((m, i) =>
        i === idx && m.from === "ai" ? { ...m, pending: false, confirmed: true } : m
      )
    );
    const target = msgs[idx];
    if (target?.from === "ai" && target.resp.type === "build") {
      pushToast({
        title: "Action executed",
        body: target.resp.successMessage,
        tone: "success",
      });
    }
  };

  const cancelAction = (idx: number) => {
    setMsgs((p) =>
      p.map((m, i) =>
        i === idx && m.from === "ai" ? { ...m, pending: false, cancelled: true } : m
      )
    );
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-48 z-40 flex items-center gap-2 rounded-full bg-[color:var(--color-onyx)] px-4 py-2.5 text-xs font-medium text-[color:var(--color-cream)] shadow-lg shadow-black/30 transition-all hover:translate-y-[-1px] hover:shadow-xl ring-2 ring-[color:var(--color-gold)]/40"
        aria-label="Open AI assistant"
      >
        <Sparkles className="h-3.5 w-3.5 text-[color:var(--color-gold)]" />
        AI Assist
        <span className="rounded-full bg-[color:var(--color-gold)] px-1.5 py-0.5 text-[9px] font-semibold text-[color:var(--color-onyx)]">
          A20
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
          "fixed bottom-6 right-6 z-50 flex h-[640px] w-full max-w-md flex-col overflow-hidden rounded-2xl bg-[color:var(--color-cream)] shadow-2xl ring-1 ring-[color:var(--color-line)] transition-all duration-300",
          open ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        )}
      >
        {/* Header */}
        <header className="border-b border-[color:var(--color-line)] bg-[color:var(--color-onyx)] px-5 pt-4 pb-3 text-[color:var(--color-cream)]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[color:var(--color-gold)] text-[color:var(--color-onyx)]">
                <Sparkles className="h-4 w-4" strokeWidth={1.8} />
              </span>
              <div>
                <div className="text-sm font-medium">AI Assist</div>
                <div className="text-[10px] uppercase tracking-[0.18em] text-[color:var(--color-gold)]">A20 · admin</div>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="rounded-full p-1.5 text-[color:var(--color-cream)] hover:bg-white/10">
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Mode toggle */}
          <div className="mt-4 grid grid-cols-2 gap-1 rounded-full bg-white/10 p-1">
            <button
              onClick={() => setMode("plan")}
              className={cn(
                "flex items-center justify-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-medium transition-all",
                mode === "plan"
                  ? "bg-[color:var(--color-cream)] text-[color:var(--color-onyx)]"
                  : "text-[color:var(--color-stone-300)] hover:text-[color:var(--color-cream)]"
              )}
            >
              <Brain className="h-3.5 w-3.5" strokeWidth={1.8} /> Plan
              <span className="text-[9px] uppercase tracking-wider opacity-60">default</span>
            </button>
            <button
              onClick={() => setMode("build")}
              className={cn(
                "flex items-center justify-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-medium transition-all",
                mode === "build"
                  ? "bg-[color:var(--color-gold)] text-[color:var(--color-onyx)]"
                  : "text-[color:var(--color-stone-300)] hover:text-[color:var(--color-cream)]"
              )}
            >
              <Wrench className="h-3.5 w-3.5" strokeWidth={1.8} /> Build
              {mode === "build" ? <span className="text-[9px] uppercase tracking-wider opacity-60">live</span> : null}
            </button>
          </div>

          {mode === "build" ? (
            <div className="mt-2 flex items-center gap-1.5 text-[10px] text-[color:var(--color-gold)]">
              <AlertTriangle className="h-3 w-3" />
              Build mode executes real changes — every action confirmed before it runs.
            </div>
          ) : (
            <div className="mt-2 text-[10px] text-[color:var(--color-stone-400)]">
              Plan mode is read-only. I&apos;ll analyze and suggest, never act.
            </div>
          )}
        </header>

        {/* Messages */}
        <div className="scrollbar-thin flex-1 space-y-4 overflow-y-auto bg-[color:var(--color-cream-soft)] px-5 py-4">
          {msgs.map((m, i) =>
            m.from === "you" ? (
              <div key={i} className="flex justify-end">
                <div
                  className={cn(
                    "max-w-[85%] rounded-2xl rounded-br-md px-4 py-2.5 text-sm",
                    m.mode === "build"
                      ? "bg-[color:var(--color-gold)] text-[color:var(--color-onyx)]"
                      : "bg-[color:var(--color-onyx)] text-[color:var(--color-cream)]"
                  )}
                >
                  {m.text}
                  <div className="mt-1 text-[9px] uppercase tracking-[0.16em] opacity-60">
                    {m.mode === "build" ? "Build" : "Plan"}
                  </div>
                </div>
              </div>
            ) : m.resp.type === "plan" ? (
              <div key={i} className="flex justify-start">
                <div className="max-w-[90%] rounded-2xl rounded-bl-md bg-white px-4 py-3 text-sm text-[color:var(--color-onyx)] ring-1 ring-[color:var(--color-line)]">
                  <p className="leading-relaxed">{m.resp.text}</p>
                  {m.resp.bullets ? (
                    <ul className="mt-2 space-y-1.5 text-[13px] text-[color:var(--color-stone-700)]">
                      {m.resp.bullets.map((b, j) => (
                        <li key={j} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[color:var(--color-gold)]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {m.resp.followups ? (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {m.resp.followups.map((f) => (
                        <button
                          key={f}
                          onClick={() => send(f)}
                          className="rounded-full bg-[color:var(--color-cream-soft)] px-2.5 py-1 text-[11px] text-[color:var(--color-stone-700)] ring-1 ring-[color:var(--color-line)] transition-colors hover:bg-white hover:ring-[color:var(--color-onyx)]/30"
                        >
                          {f} <ArrowRight className="ml-0.5 inline h-2.5 w-2.5" />
                        </button>
                      ))}
                    </div>
                  ) : null}
                  <div className="mt-2 flex items-center gap-1.5 text-[10px] text-[color:var(--color-stone-400)]">
                    <FunctionMark id="A20.1" />
                  </div>
                </div>
              </div>
            ) : (
              // Build action card
              <div key={i} className="flex justify-start">
                <div className="w-full overflow-hidden rounded-2xl rounded-bl-md bg-white text-sm text-[color:var(--color-onyx)] ring-1 ring-[color:var(--color-gold)]/40">
                  <div className="flex items-center gap-2 border-b border-[color:var(--color-line)] bg-[color:var(--color-gold)]/8 px-4 py-2.5">
                    <Wrench className="h-3.5 w-3.5 text-[color:var(--color-gold)]" strokeWidth={1.8} />
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[color:var(--color-onyx)]">Proposed action · {m.resp.intent}</span>
                  </div>
                  <div className="px-4 py-3">
                    <p className="text-[13px] font-medium leading-snug">{m.resp.summary}</p>

                    <div className="mt-3 space-y-1.5">
                      <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[color:var(--color-stone-500)]">Diff preview</div>
                      <div className="rounded-lg bg-[color:var(--color-cream-soft)] p-3 font-mono text-[11px] leading-relaxed">
                        {m.resp.diff.map((d, j) => (
                          <div key={j} className="flex items-start gap-2 py-0.5">
                            <span className="w-32 shrink-0 text-[color:var(--color-stone-500)]">{d.field}</span>
                            <span className="text-[color:var(--color-alert)] line-through">{d.before}</span>
                            <span className="text-[color:var(--color-stone-400)]">→</span>
                            <span className="text-[color:var(--color-success)]">{d.after}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-3">
                      <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[color:var(--color-stone-500)]">Affects</div>
                      <ul className="mt-1 flex flex-wrap gap-1">
                        {m.resp.affects.map((a) => (
                          <li key={a} className="rounded-full bg-[color:var(--color-line-soft)] px-2 py-0.5 text-[10px] text-[color:var(--color-stone-700)] ring-1 ring-[color:var(--color-line)]">{a}</li>
                        ))}
                      </ul>
                    </div>

                    {m.resp.riskNote ? (
                      <div className="mt-3 flex items-start gap-2 rounded-lg bg-amber-50 p-2.5 text-[11px] text-amber-800 ring-1 ring-amber-200">
                        <AlertTriangle className="mt-0.5 h-3 w-3 shrink-0" />
                        <span>{m.resp.riskNote}</span>
                      </div>
                    ) : null}

                    {m.pending ? (
                      <div className="mt-4 flex gap-2">
                        <button
                          onClick={() => cancelAction(i)}
                          className="btn btn-ghost flex-1 text-xs"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={() => confirmAction(i)}
                          className="btn btn-gold flex-1 text-xs"
                        >
                          <Check className="h-3.5 w-3.5" /> Confirm & run
                        </button>
                      </div>
                    ) : m.confirmed ? (
                      <div className="mt-4 flex items-center gap-2 rounded-lg bg-[color:var(--color-success)]/10 p-2.5 text-[11px] text-[color:var(--color-success)] ring-1 ring-[color:var(--color-success)]/30">
                        <Check className="h-3.5 w-3.5" />
                        <span>Executed · audit entry created (A15.1) · <FunctionMark id="A20.3" className="ml-1" /></span>
                      </div>
                    ) : (
                      <div className="mt-4 rounded-lg bg-[color:var(--color-line-soft)] p-2.5 text-[11px] text-[color:var(--color-stone-500)]">
                        Cancelled — no changes made.
                      </div>
                    )}

                    <div className="mt-2 flex items-center gap-1.5 text-[10px] text-[color:var(--color-stone-400)]">
                      <FunctionMark id="A20.2" />
                    </div>
                  </div>
                </div>
              </div>
            )
          )}
        </div>

        {/* Suggested prompts + input */}
        <div className="border-t border-[color:var(--color-line)] bg-white">
          <div className="scrollbar-thin flex gap-1.5 overflow-x-auto px-4 pt-3 pb-2">
            {suggestedFor(mode).map((s) => (
              <button
                key={s}
                onClick={() => send(s)}
                className={cn(
                  "shrink-0 rounded-full px-2.5 py-1 text-[11px] ring-1 transition-colors",
                  mode === "build"
                    ? "bg-[color:var(--color-gold)]/10 text-[color:var(--color-onyx)] ring-[color:var(--color-gold)]/40 hover:bg-[color:var(--color-gold)]/20"
                    : "bg-[color:var(--color-cream-soft)] text-[color:var(--color-stone-700)] ring-[color:var(--color-line)] hover:ring-[color:var(--color-onyx)]/30"
                )}
              >
                {s}
              </button>
            ))}
          </div>
          <form
            onSubmit={(e) => { e.preventDefault(); send(); }}
            className="flex items-center gap-2 px-4 pb-4 pt-2"
          >
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={mode === "plan" ? "Ask me to analyze something…" : "Tell me what to change…"}
              className="input flex-1 text-sm"
            />
            <button
              type="submit"
              disabled={!draft.trim()}
              className={cn("px-3 py-2.5 btn", mode === "build" ? "btn-gold" : "btn-primary")}
            >
              <Send className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </form>
        </div>
      </aside>
    </>
  );
}
