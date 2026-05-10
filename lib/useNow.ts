"use client";

import { useSyncExternalStore } from "react";

let nowMs = 0;
const listeners = new Set<() => void>();
let started = false;
let intervalMs = 1000;

function ensureStarted() {
  if (started || typeof window === "undefined") return;
  started = true;
  nowMs = Date.now();
  setInterval(() => {
    nowMs = Date.now();
    listeners.forEach((l) => l());
  }, intervalMs);
}

function subscribe(cb: () => void) {
  ensureStarted();
  listeners.add(cb);
  return () => listeners.delete(cb);
}

const getSnapshot = () => nowMs;
const getServerSnapshot = () => 0;

export function useNow() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function setUseNowInterval(ms: number) {
  intervalMs = ms;
}
