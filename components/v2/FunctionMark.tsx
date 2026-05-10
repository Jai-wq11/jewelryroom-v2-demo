import { cn } from "@/lib/utils";
import { getEntry, type Decision } from "@/lib/changelog";

const DOT_COLOR: Record<Decision, string> = {
  add: "bg-[color:var(--color-success)]",
  change: "bg-[color:var(--color-gold)]",
  remove: "bg-[color:var(--color-alert)]",
  keep: "bg-[color:var(--color-stone-300)]",
  skip: "bg-[color:var(--color-stone-300)]",
};

const TONE_LABEL: Record<Decision, string> = {
  add: "NEW v2",
  change: "IMPROVED",
  remove: "REMOVED",
  keep: "KEEP",
  skip: "SKIP",
};

export function FunctionMark({ id, className }: { id: string; className?: string }) {
  const e = getEntry(id);
  if (!e) return null;
  return (
    <span
      title={`${e.id} · ${TONE_LABEL[e.decision]} — ${e.name}${e.notes ? ` · v2: ${e.notes}` : ""}`}
      className={cn(
        "inline-flex items-center gap-1 align-middle text-[9.5px] font-medium uppercase tracking-[0.16em] text-[color:var(--color-stone-400)]",
        className
      )}
    >
      <span className={cn("h-1 w-1 rounded-full", DOT_COLOR[e.decision])} />
      <span>{e.id}</span>
    </span>
  );
}
