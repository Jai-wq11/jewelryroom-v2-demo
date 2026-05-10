"use client";

import { useEffect } from "react";
import { useApp } from "@/components/AppProvider";
import { AUCTIONS } from "@/lib/mock/auctions";

const NAMES = ["E***a", "M***s", "P***a", "C***b", "Y***i", "A***e", "T***s", "B***e"];

export function LiveBidSimulator() {
  const { bumpBid, pushToast, watchlist, liveBids } = useApp();

  useEffect(() => {
    const id = setInterval(() => {
      // Pick a random featured auction (only ones not yet ended)
      const candidates = AUCTIONS.filter((a) => new Date(a.endsAt).getTime() > Date.now()).slice(0, 8);
      if (!candidates.length) return;
      const a = candidates[Math.floor(Math.random() * candidates.length)];
      const baseBid = liveBids[a.id] ?? a.currentBid;
      const next = Math.round((baseBid + Math.max(5, baseBid * 0.02 * Math.random())) * 100) / 100;
      bumpBid(a.id, next);

      if (watchlist.includes(a.id)) {
        const bidder = NAMES[Math.floor(Math.random() * NAMES.length)];
        pushToast({
          title: "You've been outbid",
          body: `${a.title.slice(0, 40)}… · new bid $${next.toFixed(2)} by ${bidder}`,
          tone: "alert",
        });
      }
    }, 7000);
    return () => clearInterval(id);
  }, [bumpBid, pushToast, watchlist, liveBids]);

  return null;
}
