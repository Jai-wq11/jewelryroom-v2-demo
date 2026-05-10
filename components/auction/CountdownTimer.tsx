"use client";

import { useSyncExternalStore } from "react";
import { formatTimeRemaining } from "@/lib/utils";

let nowMs = 0;
const listeners = new Set<() => void>();
let started = false;

function startTicking() {
  if (started || typeof window === "undefined") return;
  started = true;
  nowMs = Date.now();
  setInterval(() => {
    nowMs = Date.now();
    listeners.forEach((l) => l());
  }, 1000);
}

function subscribe(cb: () => void) {
  startTicking();
  listeners.add(cb);
  return () => listeners.delete(cb);
}

const getSnapshot = () => nowMs;
const getServerSnapshot = () => 0;

export function CountdownTimer({ endsAt, className }: { endsAt: string; className?: string }) {
  const now = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  if (now === 0) return <span className={className}>—</span>;
  return <span className={className}>{formatTimeRemaining(endsAt, now)}</span>;
}
