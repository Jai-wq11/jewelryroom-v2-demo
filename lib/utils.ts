import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(amount: number, currency: "USD" | "EUR" | "GBP" = "USD") {
  const symbol = currency === "USD" ? "$" : currency === "EUR" ? "€" : "£";
  const rate = currency === "USD" ? 1 : currency === "EUR" ? 0.93 : 0.79;
  const v = amount * rate;
  return `${symbol}${v.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function formatTimeRemaining(endIso: string, nowMs: number) {
  const end = new Date(endIso).getTime();
  const ms = Math.max(0, end - nowMs);
  const days = Math.floor(ms / 86_400_000);
  const hours = Math.floor((ms % 86_400_000) / 3_600_000);
  const minutes = Math.floor((ms % 3_600_000) / 60_000);
  const seconds = Math.floor((ms % 60_000) / 1000);
  if (days > 0) return `${days}d ${hours}h`;
  if (hours > 0) return `${hours}h ${minutes}m`;
  if (minutes > 0) return `${minutes}m ${seconds}s`;
  return `${seconds}s`;
}

export function maskBidder(name: string): string {
  if (name.length <= 2) return "****";
  return `${name[0]}***${name[name.length - 1]}`;
}
