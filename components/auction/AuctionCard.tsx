"use client";

import Link from "next/link";
import { Heart, Wifi } from "lucide-react";
import type { Auction } from "@/lib/mock/auctions";
import { useApp } from "@/components/AppProvider";
import { JewelImage } from "@/components/JewelImage";
import { CountdownTimer } from "@/components/auction/CountdownTimer";
import { formatPrice, cn } from "@/lib/utils";

export function AuctionCard({ auction }: { auction: Auction }) {
  const { watchlist, toggleWatch, currency, liveBids } = useApp();
  const watched = watchlist.includes(auction.id);
  const liveBid = liveBids[auction.id];
  const displayBid = liveBid ?? auction.currentBid;

  return (
    <article className="group relative">
      <Link href={`/auction/${auction.id}`} className="block">
        <div className="relative aspect-square overflow-hidden rounded-xl bg-[color:var(--color-line-soft)]">
          <JewelImage
            seed={auction.id}
            category={auction.category}
            className="h-full w-full transition-transform duration-[800ms] ease-out group-hover:scale-[1.04]"
            alt={auction.title}
          />

          {/* Bottom-left live chip */}
          <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-end justify-between">
            <div className="rounded-full bg-white/95 px-3 py-1.5 backdrop-blur-md">
              <div className="flex items-center gap-1.5 text-[9px] font-medium uppercase tracking-[0.16em] text-[color:var(--color-stone-500)]">
                <Wifi className="h-2.5 w-2.5 text-[color:var(--color-rose)]" />
                <CountdownTimer endsAt={auction.endsAt} />
              </div>
            </div>
            {auction.buyItNow ? (
              <span className="rounded-full bg-[color:var(--color-gold)] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-[color:var(--color-onyx)]">
                Buy Now
              </span>
            ) : null}
          </div>
        </div>
      </Link>

      <button
        onClick={() => toggleWatch(auction.id)}
        aria-label={watched ? "Remove from watchlist" : "Add to watchlist"}
        className={cn(
          "absolute right-3 top-3 rounded-full bg-white/95 p-2 backdrop-blur-md transition-all hover:scale-110",
          watched ? "text-[color:var(--color-rose)]" : "text-[color:var(--color-stone-500)] hover:text-[color:var(--color-rose)]"
        )}
      >
        <Heart className={cn("h-4 w-4", watched && "fill-current")} strokeWidth={1.5} />
      </button>

      <div className="px-1 pt-4">
        <Link href={`/auction/${auction.id}`} className="block">
          <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[color:var(--color-stone-400)]">
            {auction.category}
          </p>
          <h3 className="mt-1.5 line-clamp-2 font-serif text-[17px] leading-snug text-[color:var(--color-onyx)] transition-opacity group-hover:opacity-70">
            {auction.title}
          </h3>
          <div className="mt-3 flex items-baseline justify-between">
            <div>
              <div className="text-[10px] uppercase tracking-[0.16em] text-[color:var(--color-stone-400)]">Current bid</div>
              <div key={liveBid ?? "init"} className={cn("font-serif text-xl text-[color:var(--color-onyx)]", liveBid && "price-pop")}>
                {formatPrice(displayBid, currency)}
              </div>
            </div>
            <div className="text-right text-[11px] text-[color:var(--color-stone-500)]">
              <div>{auction.bidCount} bids</div>
              {auction.reserveMet ? (
                <div className="text-[color:var(--color-success)]">Reserve met</div>
              ) : (
                <div className="text-[color:var(--color-stone-400)]">No reserve</div>
              )}
            </div>
          </div>
        </Link>
      </div>
    </article>
  );
}
