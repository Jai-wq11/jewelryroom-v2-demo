"use client";

import { useState } from "react";
import { Heart, ShoppingBag, Tag, Wifi, ZoomIn, AlertTriangle, Share2, RotateCw } from "lucide-react";
import type { Auction } from "@/lib/mock/auctions";
import { useApp } from "@/components/AppProvider";
import { JewelImage } from "@/components/JewelImage";
import { CountdownTimer } from "@/components/auction/CountdownTimer";
import { AuctionCard } from "@/components/auction/AuctionCard";
import { FunctionMark } from "@/components/v2/FunctionMark";
import { formatPrice, maskBidder, cn } from "@/lib/utils";
import { V2Badge } from "@/components/v2/Badge";
import { useNow } from "@/lib/useNow";
import { PriceHistory } from "@/components/auction/PriceHistory";
import { SmartBid } from "@/components/auction/SmartBid";
import { CertCard } from "@/components/auction/CertCard";
import { ARTryOnButton } from "@/components/auction/ARTryOnButton";

export function AuctionDetailClient({ auction, related }: { auction: Auction; related: Auction[] }) {
  const { currency, watchlist, toggleWatch, addToCart, pushToast, liveBids, bumpBid } = useApp();
  const [imgIdx, setImgIdx] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [bidAmount, setBidAmount] = useState<string>(((liveBids[auction.id] ?? auction.currentBid) + 25).toFixed(2));
  const [maxBid, setMaxBid] = useState<string>("");
  const [offerAmount, setOfferAmount] = useState<string>("");
  const [bidsLog, setBidsLog] = useState(auction.bids);
  const watched = watchlist.includes(auction.id);
  const currentBid = liveBids[auction.id] ?? auction.currentBid;

  const placeBid = () => {
    const amt = parseFloat(bidAmount);
    if (isNaN(amt) || amt <= currentBid) {
      pushToast({ title: "Bid too low", body: `Bid must exceed ${formatPrice(currentBid, currency)}.`, tone: "alert" });
      return;
    }
    bumpBid(auction.id, amt);
    setBidsLog((prev) => [{ bidder: "You", amount: amt, at: new Date().toISOString() }, ...prev]);
    pushToast({ title: "Bid placed", body: `Your bid of ${formatPrice(amt, currency)} is the high bid.`, tone: "success" });
    setBidAmount((amt + 25).toFixed(2));
  };

  const setProxyBid = () => {
    const amt = parseFloat(maxBid);
    if (isNaN(amt) || amt <= currentBid) {
      pushToast({ title: "Set a higher max", body: `Max must exceed ${formatPrice(currentBid, currency)}.`, tone: "alert" });
      return;
    }
    pushToast({ title: "Auto-bid armed", body: `We'll bid up to ${formatPrice(amt, currency)} on your behalf.`, tone: "success" });
    setMaxBid("");
  };

  const submitOffer = () => {
    const amt = parseFloat(offerAmount);
    if (isNaN(amt) || amt <= 0) {
      pushToast({ title: "Enter an offer amount", tone: "alert" });
      return;
    }
    pushToast({ title: "Offer submitted", body: `Your private offer of ${formatPrice(amt, currency)} was sent.`, tone: "success" });
    setOfferAmount("");
  };

  const buyNow = () => {
    addToCart(auction.id);
    pushToast({ title: "Added to cart", body: "Buy It Now confirmed — proceed to checkout.", tone: "success" });
  };

  const now = useNow();
  const minutesToEnd = now ? (new Date(auction.endsAt).getTime() - now) / 60000 : Infinity;
  const antiSnipeArmed = minutesToEnd <= 5 && minutesToEnd > 0;

  return (
    <div className="mx-auto max-w-screen-2xl px-5 pb-24 pt-8 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16">
        {/* Gallery */}
        <div>
          <div className="relative aspect-square overflow-hidden rounded-2xl bg-[color:var(--color-line-soft)]">
            <JewelImage
              seed={`${auction.id}-${imgIdx}`}
              category={auction.category}
              className="h-full w-full"
              alt={auction.title}
            />
            <div className="absolute right-4 top-4 flex flex-col gap-2">
              <button
                onClick={() => setZoom(true)}
                className="rounded-full bg-white/95 p-2.5 text-[color:var(--color-onyx)] backdrop-blur transition-transform hover:scale-110"
                aria-label="Zoom"
              >
                <ZoomIn className="h-4 w-4" strokeWidth={1.5} />
              </button>
              <button
                title="360° spin viewer · F3.18"
                className="rounded-full bg-white/95 p-2.5 text-[color:var(--color-onyx)] backdrop-blur transition-transform hover:scale-110"
                aria-label="360 view"
              >
                <RotateCw className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>
            <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-[color:var(--color-onyx)] backdrop-blur">
              <RotateCw className="h-2.5 w-2.5" strokeWidth={2} /> 360° available
            </span>
          </div>
          <div className="mt-4 grid grid-cols-5 gap-3">
            {[0, 1, 2, 3, 4].map((i) => (
              <button
                key={i}
                onClick={() => setImgIdx(i)}
                className={cn(
                  "aspect-square overflow-hidden rounded-lg transition-all",
                  imgIdx === i ? "ring-2 ring-[color:var(--color-onyx)] ring-offset-2 ring-offset-[color:var(--color-cream)]" : "opacity-60 hover:opacity-100"
                )}
              >
                <JewelImage seed={`${auction.id}-${i}`} category={auction.category} className="h-full w-full" alt="" />
              </button>
            ))}
          </div>

          {/* Description */}
          <section className="mt-12">
            <div className="mb-4 flex items-center gap-3">
              <h2 className="font-serif text-2xl text-[color:var(--color-onyx)]">Description</h2>
              <FunctionMark id="F3.3" />
            </div>
            <p className="text-[15px] leading-relaxed text-[color:var(--color-stone-700)]">{auction.description}</p>

            <div className="mt-10">
              <h3 className="mb-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-[color:var(--color-stone-500)]">Specifications</h3>
              <dl className="grid grid-cols-1 gap-x-12 sm:grid-cols-2">
                {Object.entries(auction.attributes).map(([k, v]) => (
                  <div key={k} className="flex justify-between border-b border-[color:var(--color-line)] py-3 text-[14px]">
                    <dt className="text-[color:var(--color-stone-500)]">{k}</dt>
                    <dd className="text-right text-[color:var(--color-onyx)]">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        </div>

        {/* Bid panel */}
        <div className="lg:sticky lg:top-32 lg:self-start">
          <div className="card-elev p-7 lg:p-8">
            <div className="mb-3 flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[color:var(--color-rose)]/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[color:var(--color-rose)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--color-rose)] pulse-rose" />
                Live now
              </span>
              <span className="text-[12px] text-[color:var(--color-stone-500)]">{auction.bidCount} bids · {auction.watcherCount} watchers</span>
            </div>

            <h1 className="font-serif text-3xl leading-tight text-[color:var(--color-onyx)] lg:text-[36px]">{auction.title}</h1>
            <p className="mt-2 text-[11px] uppercase tracking-[0.18em] text-[color:var(--color-stone-400)]">
              {auction.category} · {auction.metal}{auction.karat ? ` · ${auction.karat}` : ""}
            </p>

            {/* Current bid */}
            <div className="mt-7 rounded-xl bg-[color:var(--color-cream-soft)] p-5">
              <div className="flex items-baseline justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[color:var(--color-stone-500)]">Current bid</span>
                <FunctionMark id="F3.4" />
              </div>
              <div className="mt-2 flex items-baseline gap-3">
                <span className="font-serif text-5xl text-[color:var(--color-onyx)]">{formatPrice(currentBid, currency)}</span>
                <span className={cn("text-[11px]", auction.reserveMet ? "text-[color:var(--color-success)]" : "text-[color:var(--color-stone-400)]")}>
                  {auction.reserveMet ? "Reserve met" : "Reserve not yet met"}
                </span>
              </div>
              <p className="mt-2 flex items-center gap-1.5 text-[11px] text-[color:var(--color-stone-500)]">
                <Wifi className="h-3 w-3 text-[color:var(--color-rose)]" />
                Pushed via WebSocket — no refresh needed
                <V2Badge tone="improved" className="ml-1" />
              </p>
            </div>

            {/* Time remaining */}
            <div className="mt-5 flex items-center justify-between rounded-xl bg-[color:var(--color-cream-soft)] p-5">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[color:var(--color-stone-500)]">Time remaining</span>
                <CountdownTimer endsAt={auction.endsAt} className="mt-1 block font-serif text-3xl text-[color:var(--color-onyx)]" />
              </div>
              <FunctionMark id="F3.13" />
            </div>
            {antiSnipeArmed ? (
              <div className="mt-3 flex items-start gap-2 rounded-lg bg-[color:var(--color-rose)]/8 p-3 text-[12px] leading-snug text-[color:var(--color-rose)] ring-1 ring-[color:var(--color-rose)]/30">
                <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <span>Anti-snipe armed: any bid in the last 5 minutes extends the auction by 60 seconds.</span>
              </div>
            ) : null}

            {/* Place bid */}
            <div className="mt-6">
              <div className="mb-2 flex items-center justify-between">
                <label className="label mb-0">Your bid</label>
                <FunctionMark id="F3.5" />
              </div>
              <div className="flex gap-2">
                <input
                  type="number" step="0.01" min={currentBid + 0.01}
                  value={bidAmount}
                  onChange={(e) => setBidAmount(e.target.value)}
                  className="input flex-1 text-base font-serif"
                />
                <button onClick={placeBid} className="btn btn-primary">Place bid</button>
              </div>
              <p className="mt-1.5 text-[11px] text-[color:var(--color-stone-500)]">Min next bid {formatPrice(currentBid + 25, currency)}</p>
            </div>

            {/* Auto bid */}
            <div className="mt-4">
              <div className="mb-2 flex items-center justify-between">
                <label className="label mb-0">Set max auto-bid</label>
                <FunctionMark id="F3.6" />
              </div>
              <div className="flex gap-2">
                <input
                  type="number" step="0.01"
                  placeholder="Your secret max"
                  value={maxBid}
                  onChange={(e) => setMaxBid(e.target.value)}
                  className="input flex-1"
                />
                <button onClick={setProxyBid} className="btn btn-outline">Set max</button>
              </div>
            </div>

            {/* Smart bid suggestion */}
            <div className="mt-4">
              <SmartBid
                currentBid={currentBid}
                retailPrice={auction.retailPrice}
                onUseSuggestion={(v) => {
                  setMaxBid(v.toFixed(2));
                  pushToast({ title: "Smart suggestion applied", body: `Max set to ${formatPrice(v, currency)}.`, tone: "success" });
                }}
              />
            </div>

            {auction.buyItNow ? (
              <div className="mt-6 hairline pt-6">
                <div className="mb-2 flex items-center justify-between">
                  <span className="label mb-0">Buy It Now</span>
                  <FunctionMark id="F3.7" />
                </div>
                <button onClick={buyNow} className="btn btn-gold w-full">
                  <ShoppingBag className="h-4 w-4" /> Buy now for {formatPrice(auction.buyItNow, currency)}
                </button>
              </div>
            ) : null}

            {/* Best Offer */}
            <div className="mt-4">
              <div className="mb-2 flex items-center justify-between">
                <label className="label mb-0">Submit a private offer</label>
                <FunctionMark id="F3.8" />
              </div>
              <div className="flex gap-2">
                <input
                  type="number" step="0.01"
                  placeholder="Your offer"
                  value={offerAmount}
                  onChange={(e) => setOfferAmount(e.target.value)}
                  className="input flex-1"
                />
                <button onClick={submitOffer} className="btn btn-outline">
                  <Tag className="h-4 w-4" /> Offer
                </button>
              </div>
            </div>

            {/* Watch + share */}
            <div className="mt-6 hairline flex items-center gap-3 pt-6">
              <button
                onClick={() => toggleWatch(auction.id)}
                className={cn("btn flex-1", watched ? "btn-primary" : "btn-outline")}
              >
                <Heart className={cn("h-4 w-4", watched && "fill-current")} strokeWidth={1.5} />
                {watched ? "Watching" : "Add to watchlist"}
              </button>
              <button
                onClick={() => {
                  navigator.clipboard?.writeText(window.location.href).catch(() => {});
                  pushToast({ title: "Link copied", body: "Share with anyone — they'll see this auction.", tone: "success" });
                }}
                className="btn btn-ghost"
                aria-label="Share"
              >
                <Share2 className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>
            <div className="mt-2 flex items-center gap-2 text-[10px] text-[color:var(--color-stone-400)]">
              <FunctionMark id="F3.9" />
              <span>·</span>
              <FunctionMark id="F3.11" />
              <span className="line-through">Email a friend (legacy)</span>
            </div>

            {/* AR try-on */}
            <div className="mt-5 hairline pt-5">
              <ARTryOnButton category={auction.category} title={auction.title} />
            </div>
          </div>

          {/* Cool extras stacked */}
          <div className="mt-5 space-y-4">
            <PriceHistory seed={auction.id} currentBid={currentBid} />
            <CertCard auctionId={auction.id} />
          </div>

          {/* Bid history */}
          <div className="card mt-5 overflow-hidden">
            <div className="flex items-center justify-between px-6 pt-5 pb-3">
              <h3 className="font-serif text-lg text-[color:var(--color-onyx)]">Bid history</h3>
              <FunctionMark id="F3.10" />
            </div>
            <ul className="scrollbar-thin max-h-72 divide-y divide-[color:var(--color-line)] overflow-y-auto">
              {bidsLog.slice(0, 30).map((b, i) => (
                <li key={`${b.at}-${i}`} className="flex items-center justify-between gap-3 px-6 py-2.5 text-[13px]">
                  <span className="text-[color:var(--color-stone-700)]">
                    {b.bidder === "You"
                      ? <strong className="text-[color:var(--color-success)]">You</strong>
                      : maskBidder(b.bidder)}
                  </span>
                  <span className="font-mono text-[11px] text-[color:var(--color-stone-400)]">
                    {new Date(b.at).toLocaleString(undefined, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}
                  </span>
                  <span className="font-medium text-[color:var(--color-onyx)]">{formatPrice(b.amount, currency)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Related */}
      <section className="mt-24">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[color:var(--color-stone-500)]">Related lots</p>
            <h2 className="mt-2 font-serif text-3xl text-[color:var(--color-onyx)]">You might also like</h2>
          </div>
          <FunctionMark id="F3.12" />
        </div>
        <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-6">
          {related.map((a) => (
            <AuctionCard key={a.id} auction={a} />
          ))}
        </div>
      </section>

      {/* Zoom modal */}
      {zoom ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-6" onClick={() => setZoom(false)}>
          <div className="aspect-square w-full max-w-3xl rounded-2xl overflow-hidden">
            <JewelImage
              seed={`${auction.id}-${imgIdx}-zoom`}
              category={auction.category}
              className="h-full w-full"
              alt={auction.title}
            />
          </div>
          <button className="absolute right-6 top-6 rounded-full bg-white/10 p-3 text-white transition-colors hover:bg-white/20" aria-label="Close zoom">✕</button>
        </div>
      ) : null}
    </div>
  );
}
