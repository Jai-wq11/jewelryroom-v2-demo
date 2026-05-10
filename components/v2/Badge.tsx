import { cn } from "@/lib/utils";

type Tone = "new" | "improved" | "removed" | "confirm" | "keep";

const STYLES: Record<Tone, string> = {
  new: "bg-[color:var(--color-success)]/10 text-[color:var(--color-success)] ring-[color:var(--color-success)]/20",
  improved: "bg-[color:var(--color-gold)]/12 text-[color:var(--color-onyx)] ring-[color:var(--color-gold)]/40",
  removed: "bg-[color:var(--color-alert)]/10 text-[color:var(--color-alert)] ring-[color:var(--color-alert)]/30",
  confirm: "bg-amber-50 text-amber-800 ring-amber-200",
  keep: "bg-[color:var(--color-line-soft)] text-[color:var(--color-stone-500)] ring-[color:var(--color-line)]",
};

const LABEL: Record<Tone, string> = {
  new: "New in v2",
  improved: "Improved",
  removed: "Removed",
  confirm: "Confirm",
  keep: "Keep",
};

export function V2Badge({ tone, label, className }: { tone: Tone; label?: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] ring-1",
        STYLES[tone],
        className
      )}
    >
      {label ?? LABEL[tone]}
    </span>
  );
}
