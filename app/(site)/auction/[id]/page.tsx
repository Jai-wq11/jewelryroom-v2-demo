import { notFound } from "next/navigation";
import Link from "next/link";
import { AUCTIONS, getAuction, relatedAuctions } from "@/lib/mock/auctions";
import { AuctionDetailClient } from "./AuctionDetailClient";

export function generateStaticParams() {
  return AUCTIONS.map((a) => ({ id: a.id }));
}

export default async function AuctionDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const auction = getAuction(id);
  if (!auction) return notFound();
  const related = relatedAuctions(auction, 6);
  return (
    <>
      <nav className="mx-auto max-w-screen-2xl px-6 pt-4 text-xs text-stone-500">
        <Link href="/" className="hover:text-onyx">Home</Link>
        <span className="mx-1.5">/</span>
        <Link href={`/browse?category=${encodeURIComponent(auction.category)}`} className="hover:text-onyx">
          {auction.category}
        </Link>
        <span className="mx-1.5">/</span>
        <span className="text-stone-700">{auction.title}</span>
      </nav>
      <AuctionDetailClient auction={auction} related={related} />
    </>
  );
}
