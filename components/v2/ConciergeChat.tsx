"use client";

import { useState } from "react";
import { MessageCircle, X, Send, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

type Msg = { from: "you" | "concierge"; text: string; at: string };

const SUGGESTED = [
  "Is this stone GIA-certified?",
  "Can you ship to Japan?",
  "Tell me about anti-snipe extensions",
  "How do refunds work?",
];

export function ConciergeChat() {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: "concierge", text: "Hi — I'm Lila, a JewelryRoom specialist. Ask me anything about a lot, payments, or shipping.", at: "now" },
  ]);

  const send = (text?: string) => {
    const t = (text ?? draft).trim();
    if (!t) return;
    setMsgs((p) => [...p, { from: "you", text: t, at: "now" }]);
    setDraft("");
    setTimeout(() => {
      setMsgs((p) => [
        ...p,
        {
          from: "concierge",
          text:
            "Got it — let me grab the cert details and one of our gemologists can confirm provenance. I'll reply within 5 minutes during HST business hours.",
          at: "1m",
        },
      ]);
    }, 800);
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 left-6 z-40 flex items-center gap-2 rounded-full bg-[color:var(--color-gold)] px-4 py-2.5 text-xs font-medium text-[color:var(--color-onyx)] shadow-lg shadow-amber-700/20 transition-all hover:translate-y-[-1px] hover:shadow-xl hover:shadow-amber-700/30"
        aria-label="Open concierge chat"
      >
        <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.8} />
        Concierge
        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[color:var(--color-onyx)] text-[9px] font-semibold text-[color:var(--color-gold)]">
          <Sparkles className="h-2.5 w-2.5" />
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
          "fixed bottom-6 left-6 z-50 flex h-[560px] w-full max-w-sm flex-col overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-[color:var(--color-line)] transition-transform duration-300",
          open ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        )}
      >
        <header className="flex items-center justify-between border-b border-[color:var(--color-line)] bg-[color:var(--color-onyx)] px-5 py-4 text-[color:var(--color-cream)]">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[color:var(--color-gold)] font-serif text-sm font-medium text-[color:var(--color-onyx)]">L</div>
              <span className="absolute -right-0.5 -bottom-0.5 h-2.5 w-2.5 rounded-full border-2 border-[color:var(--color-onyx)] bg-[color:var(--color-success)]" />
            </div>
            <div>
              <div className="text-sm font-medium">Lila · Specialist</div>
              <div className="text-[10px] uppercase tracking-[0.16em] text-[color:var(--color-gold)]">Online · ~5 min reply</div>
            </div>
          </div>
          <button onClick={() => setOpen(false)} className="rounded-full p-1.5 text-[color:var(--color-cream)] hover:bg-white/10">
            <X className="h-4 w-4" />
          </button>
        </header>

        <div className="scrollbar-thin flex-1 space-y-3 overflow-y-auto bg-[color:var(--color-cream-soft)] px-5 py-4">
          {msgs.map((m, i) => (
            <div key={i} className={cn("flex", m.from === "you" ? "justify-end" : "justify-start")}>
              <div
                className={cn(
                  "max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-snug",
                  m.from === "you"
                    ? "rounded-br-sm bg-[color:var(--color-onyx)] text-[color:var(--color-cream)]"
                    : "rounded-bl-sm bg-white text-[color:var(--color-onyx)] ring-1 ring-[color:var(--color-line)]"
                )}
              >
                {m.text}
                <div className={cn("mt-1 text-[9px] uppercase tracking-[0.16em]", m.from === "you" ? "text-[color:var(--color-gold)]" : "text-[color:var(--color-stone-400)]")}>{m.at}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-[color:var(--color-line)] bg-white">
          <div className="flex flex-wrap gap-1.5 px-4 pt-3">
            {SUGGESTED.map((s) => (
              <button
                key={s}
                onClick={() => send(s)}
                className="rounded-full bg-[color:var(--color-cream-soft)] px-2.5 py-1 text-[11px] text-[color:var(--color-stone-700)] ring-1 ring-[color:var(--color-line)] transition-colors hover:bg-white hover:ring-[color:var(--color-onyx)]/20"
              >
                {s}
              </button>
            ))}
          </div>
          <form
            onSubmit={(e) => { e.preventDefault(); send(); }}
            className="flex items-center gap-2 px-4 pb-4 pt-3"
          >
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Ask about this lot, shipping, payment…"
              className="input flex-1 text-sm"
            />
            <button type="submit" disabled={!draft.trim()} className="btn btn-primary px-3 py-2.5">
              <Send className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </form>
          <div className="border-t border-[color:var(--color-line)] px-4 py-2 text-[10px] text-[color:var(--color-stone-500)]">
            <span className="font-mono">F8.8</span> · in-house specialists for lots over $5k
          </div>
        </div>
      </aside>
    </>
  );
}
