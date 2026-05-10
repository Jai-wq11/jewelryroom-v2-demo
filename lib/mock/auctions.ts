export type Auction = {
  id: string;
  slug: string;
  title: string;
  category: "Rings" | "Earrings" | "Necklaces" | "Bracelets" | "Pendants" | "Watches" | "Loose Stones";
  metal: "Gold" | "White Gold" | "Rose Gold" | "Platinum" | "Sterling Silver";
  karat?: "10K" | "14K" | "18K" | "22K" | "24K";
  stone: "Diamond" | "Sapphire" | "Ruby" | "Emerald" | "Opal" | "Pearl" | "Tanzanite" | "None";
  carat?: number;
  certification?: "GIA" | "IGI" | "AGS" | "EGL" | "None";
  retailPrice: number;
  startingBid: number;
  currentBid: number;
  buyItNow?: number;
  bidCount: number;
  watcherCount: number;
  startsAt: string;
  endsAt: string;
  description: string;
  attributes: Record<string, string>;
  imageQuery: string;
  bids: Array<{ bidder: string; amount: number; at: string }>;
  reserveMet: boolean;
};

const NAMES = [
  "Eleanora", "Marcus", "Priya", "Caleb", "Yuki", "Adaeze", "Tomas", "Beatrice",
  "Mei", "Ravi", "Sofia", "Henrik", "Naomi", "Kofi", "Ines", "Jameson",
];

function pickBidder(seed: number) {
  return NAMES[seed % NAMES.length];
}

function buildBids(currentBid: number, startingBid: number, bidCount: number, endsAt: string, seed: number): Auction["bids"] {
  const out: Auction["bids"] = [];
  const span = currentBid - startingBid;
  const step = span / Math.max(1, bidCount);
  const endMs = new Date(endsAt).getTime();
  for (let i = 0; i < bidCount; i++) {
    out.push({
      bidder: pickBidder(seed + i),
      amount: parseFloat((startingBid + step * (i + 1)).toFixed(2)),
      at: new Date(endMs - (bidCount - i) * 7 * 60 * 1000).toISOString(),
    });
  }
  return out.reverse();
}

const NOW = Date.now();
const D = (hours: number) => new Date(NOW + hours * 3_600_000).toISOString();

export const AUCTIONS: Auction[] = [
  {
    id: "1001",
    slug: "art-deco-emerald-platinum-ring",
    title: "Art Deco Colombian Emerald & Diamond Platinum Ring",
    category: "Rings",
    metal: "Platinum",
    stone: "Emerald",
    carat: 2.85,
    certification: "GIA",
    retailPrice: 18_400,
    startingBid: 1,
    currentBid: 4_780,
    buyItNow: 9_900,
    bidCount: 47,
    watcherCount: 312,
    startsAt: D(-72),
    endsAt: D(0.5),
    description:
      "A breathtaking Art Deco creation featuring a 2.85ct Colombian emerald flanked by twelve old European cut diamonds (1.10ctw, F-G/VS). Crafted in solid platinum with hand-engraved scrollwork to the gallery and shoulders. Original c. 1925.",
    attributes: {
      "Center stone": "2.85ct Colombian emerald",
      "Side stones": "12× old European cut diamond, 1.10ctw F-G VS",
      "Metal": "950 Platinum",
      "Weight": "5.4 g",
      "Ring size": "US 6.5 (resizable)",
      "Era": "c. 1920–1930",
      "Origin": "Estate, New York",
    },
    imageQuery: "emerald ring",
    bids: [],
    reserveMet: true,
  },
  {
    id: "1002",
    slug: "south-sea-pearl-strand-18k",
    title: "South Sea Pearl Strand with 18K Gold Diamond Clasp",
    category: "Necklaces",
    metal: "Gold",
    karat: "18K",
    stone: "Pearl",
    certification: "None",
    retailPrice: 6_800,
    startingBid: 1,
    currentBid: 1_240,
    buyItNow: 3_400,
    bidCount: 22,
    watcherCount: 134,
    startsAt: D(-48),
    endsAt: D(2.2),
    description:
      "Hand-knotted strand of 31 South Sea pearls, 11–13mm, with subtle silver-rose overtones. Secured by an 18K yellow gold clasp set with a 0.18ct round brilliant diamond. 18 inches.",
    attributes: {
      "Pearls": "31× South Sea, 11–13mm",
      "Overtone": "Silver-rose",
      "Clasp": "18K yellow gold with 0.18ct diamond",
      "Length": "18 inches",
      "Knotting": "Hand-knotted on silk",
    },
    imageQuery: "pearl necklace",
    bids: [],
    reserveMet: false,
  },
  {
    id: "1003",
    slug: "ceylon-sapphire-halo-ring",
    title: "Unheated 3.10ct Ceylon Sapphire Halo Ring",
    category: "Rings",
    metal: "White Gold",
    karat: "18K",
    stone: "Sapphire",
    carat: 3.1,
    certification: "GIA",
    retailPrice: 12_500,
    startingBid: 1,
    currentBid: 3_205,
    buyItNow: 6_800,
    bidCount: 33,
    watcherCount: 198,
    startsAt: D(-12),
    endsAt: D(0.08),
    description:
      "GIA-certified unheated Ceylon sapphire of vivid royal blue, set in 18K white gold with a halo of 0.45ctw round brilliant diamonds. Cathedral mount.",
    attributes: {
      "Center stone": "3.10ct unheated Ceylon sapphire (GIA)",
      "Color": "Vivid royal blue",
      "Halo": "20× round brilliant 0.45ctw, F/VS",
      "Metal": "18K white gold",
      "Setting": "Cathedral",
    },
    imageQuery: "sapphire ring",
    bids: [],
    reserveMet: true,
  },
  {
    id: "1004",
    slug: "vintage-rolex-datejust-1972",
    title: "Vintage Rolex Datejust 1601 — 1972",
    category: "Watches",
    metal: "Gold",
    karat: "18K",
    stone: "None",
    retailPrice: 9_400,
    startingBid: 1,
    currentBid: 4_650,
    buyItNow: 7_900,
    bidCount: 71,
    watcherCount: 412,
    startsAt: D(-96),
    endsAt: D(5),
    description:
      "Rolex Datejust ref. 1601 from 1972. 36mm two-tone case, original silver dial, fluted bezel, jubilee bracelet. Recently serviced; movement keeps within +2s/day.",
    attributes: {
      "Reference": "1601",
      "Year": "1972",
      "Case": "36mm two-tone steel/18K",
      "Movement": "Cal. 1570 automatic",
      "Dial": "Original silver",
      "Bracelet": "Jubilee, 62510H",
    },
    imageQuery: "vintage rolex watch",
    bids: [],
    reserveMet: true,
  },
  {
    id: "1005",
    slug: "burmese-ruby-pendant",
    title: "Burmese Ruby Pendant — 1.55ct, 18K Rose Gold",
    category: "Pendants",
    metal: "Rose Gold",
    karat: "18K",
    stone: "Ruby",
    carat: 1.55,
    certification: "AGS",
    retailPrice: 7_300,
    startingBid: 1,
    currentBid: 1_890,
    buyItNow: 4_200,
    bidCount: 18,
    watcherCount: 87,
    startsAt: D(-24),
    endsAt: D(8),
    description:
      "Cushion-cut Burmese ruby with classic pigeon-blood saturation, set in 18K rose gold with a diamond bail. Includes 18-inch matching chain.",
    attributes: {
      "Center stone": "1.55ct Burmese ruby (AGS)",
      "Treatment": "Heat only",
      "Bail": "0.06ctw diamond",
      "Chain": "18K rose gold, 18in",
    },
    imageQuery: "ruby pendant",
    bids: [],
    reserveMet: false,
  },
  {
    id: "1006",
    slug: "old-mine-cut-diamond-studs",
    title: "Old Mine Cut Diamond Studs — 1.40ctw",
    category: "Earrings",
    metal: "Gold",
    karat: "14K",
    stone: "Diamond",
    carat: 1.4,
    certification: "EGL",
    retailPrice: 4_900,
    startingBid: 1,
    currentBid: 920,
    bidCount: 14,
    watcherCount: 64,
    startsAt: D(-36),
    endsAt: D(11),
    description:
      "Antique pair of old mine cut diamonds, total 1.40ctw, K-L color, VS clarity. Reset in modern 14K yellow gold four-prong martini settings.",
    attributes: {
      "Stones": "2× old mine cut, 1.40ctw",
      "Color": "K-L",
      "Clarity": "VS",
      "Setting": "14K yellow gold, four-prong martini",
    },
    imageQuery: "diamond earrings",
    bids: [],
    reserveMet: true,
  },
  {
    id: "1007",
    slug: "tanzanite-tennis-bracelet",
    title: "Tanzanite & Diamond Tennis Bracelet — 14K WG",
    category: "Bracelets",
    metal: "White Gold",
    karat: "14K",
    stone: "Tanzanite",
    carat: 8.4,
    retailPrice: 3_800,
    startingBid: 1,
    currentBid: 612,
    bidCount: 11,
    watcherCount: 41,
    startsAt: D(-18),
    endsAt: D(15),
    description:
      "Alternating oval tanzanites (8.40ctw) and round brilliant diamonds (1.20ctw) in 14K white gold tennis link. 7 inches with safety clasp.",
    attributes: {
      "Tanzanite": "27× oval, 8.40ctw",
      "Diamond": "27× round brilliant, 1.20ctw",
      "Length": "7 inches",
      "Clasp": "Box with safety figure-8",
    },
    imageQuery: "tanzanite bracelet",
    bids: [],
    reserveMet: false,
  },
  {
    id: "1008",
    slug: "loose-fancy-yellow-diamond",
    title: "Loose Fancy Intense Yellow Diamond — 0.71ct",
    category: "Loose Stones",
    metal: "Gold",
    stone: "Diamond",
    carat: 0.71,
    certification: "GIA",
    retailPrice: 2_950,
    startingBid: 1,
    currentBid: 411,
    bidCount: 9,
    watcherCount: 28,
    startsAt: D(-6),
    endsAt: D(20),
    description:
      "GIA-certified 0.71ct radiant cut fancy intense yellow diamond, VS2 clarity. Excellent polish and symmetry.",
    attributes: {
      "Weight": "0.71ct",
      "Cut": "Radiant",
      "Color": "Fancy Intense Yellow",
      "Clarity": "VS2",
      "Polish/Sym": "Excellent / Excellent",
      "Cert #": "GIA 6492841137",
    },
    imageQuery: "yellow diamond",
    bids: [],
    reserveMet: true,
  },
  {
    id: "1009",
    slug: "edwardian-opal-brooch",
    title: "Edwardian Australian Opal & Diamond Brooch",
    category: "Pendants",
    metal: "Platinum",
    stone: "Opal",
    carat: 4.2,
    retailPrice: 5_400,
    startingBid: 1,
    currentBid: 1_120,
    bidCount: 16,
    watcherCount: 72,
    startsAt: D(-30),
    endsAt: D(28),
    description:
      "Edwardian (c. 1905) brooch featuring a 4.2ct cabochon black opal with vivid red-green play of color, surrounded by old European cut diamonds in millegrain platinum.",
    attributes: {
      "Center": "4.2ct black opal cabochon",
      "Surround": "0.55ctw old European diamond",
      "Metal": "Platinum",
      "Era": "c. 1900–1910",
    },
    imageQuery: "opal brooch",
    bids: [],
    reserveMet: true,
  },
  {
    id: "1010",
    slug: "three-stone-tanzanite-ring",
    title: "Three-Stone Tanzanite & Diamond Ring",
    category: "Rings",
    metal: "White Gold",
    karat: "14K",
    stone: "Tanzanite",
    carat: 1.8,
    retailPrice: 2_200,
    startingBid: 1,
    currentBid: 285,
    bidCount: 7,
    watcherCount: 19,
    startsAt: D(-9),
    endsAt: D(33),
    description:
      "Cushion tanzanite (1.20ct) flanked by two trilliant diamonds (0.60ctw) in 14K white gold. Comfortable low profile.",
    attributes: {
      "Center": "1.20ct cushion tanzanite",
      "Sides": "2× trilliant 0.60ctw G/VS",
      "Metal": "14K white gold",
      "Size": "US 7",
    },
    imageQuery: "tanzanite ring",
    bids: [],
    reserveMet: false,
  },
  {
    id: "1011",
    slug: "akoya-pearl-stud-earrings",
    title: "AAA Akoya Pearl Stud Earrings — 14K WG",
    category: "Earrings",
    metal: "White Gold",
    karat: "14K",
    stone: "Pearl",
    retailPrice: 780,
    startingBid: 1,
    currentBid: 142,
    bidCount: 12,
    watcherCount: 38,
    startsAt: D(-15),
    endsAt: D(40),
    description:
      "AAA-grade 8.5–9mm Akoya pearls with high luster, set on 14K white gold posts with friction backs.",
    attributes: {
      "Pearls": "8.5–9mm AAA Akoya",
      "Luster": "High",
      "Posts": "14K white gold",
    },
    imageQuery: "pearl earrings",
    bids: [],
    reserveMet: true,
  },
  {
    id: "1012",
    slug: "mens-onyx-signet-ring",
    title: "Men's Onyx Signet Ring — 14K Yellow Gold",
    category: "Rings",
    metal: "Gold",
    karat: "14K",
    stone: "None",
    retailPrice: 1_400,
    startingBid: 1,
    currentBid: 388,
    bidCount: 8,
    watcherCount: 22,
    startsAt: D(-20),
    endsAt: D(48),
    description:
      "Bold men's signet ring in 14K yellow gold, with a polished black onyx face. Engraving available.",
    attributes: {
      "Face": "Polished black onyx, 14×12mm",
      "Metal": "14K yellow gold",
      "Weight": "12.4 g",
      "Size": "US 10 (resizable)",
    },
    imageQuery: "mens gold ring",
    bids: [],
    reserveMet: true,
  },
  // ─────────────────────────────────────────────
  // 3 listings mirrored from jewelryroom.com style
  // ─────────────────────────────────────────────
  {
    id: "426407",
    slug: "260ct-flawless-created-diamond-10kt-ring",
    title: "RING SIZE US 6.5! 2.60 CT FLAWLESS CREATED DIAMOND 10KT SOLID GOLD RING",
    category: "Rings",
    metal: "Gold",
    karat: "10K",
    stone: "Diamond",
    carat: 2.6,
    retailPrice: 7_510,
    startingBid: 1,
    currentBid: 750,
    bidCount: 31,
    watcherCount: 187,
    startsAt: D(-18),
    endsAt: D(0.7),
    description:
      "RING SIZE US 6.5! Stunning 2.60 carat flawless lab-created diamond center stone in a 10KT solid gold setting. Brilliant fire and dispersion, polished to gem-grade. Comparable to natural D-color, IF clarity. Includes appraisal certificate.",
    attributes: {
      "Center stone": "2.60ct flawless created diamond",
      "Equivalent grade": "D / IF",
      "Metal": "10KT solid gold",
      "Ring size": "US 6.5 (resizable)",
      "Item #": "426407",
      "Source": "jewelryroom.com original listing",
    },
    imageQuery: "diamond ring",
    bids: [],
    reserveMet: false,
  },
  {
    id: "452753",
    slug: "385ct-russian-emerald-diamond-10kt-ring",
    title: "3.85 CT RUSSIAN EMERALD & DIAMOND 10KT SOLID GOLD RING",
    category: "Rings",
    metal: "Gold",
    karat: "10K",
    stone: "Emerald",
    carat: 3.85,
    retailPrice: 4_290,
    startingBid: 1,
    currentBid: 412,
    bidCount: 18,
    watcherCount: 94,
    startsAt: D(-30),
    endsAt: D(2.4),
    description:
      "3.85 carat genuine Russian emerald flanked by accent diamonds in a vintage-style 10KT solid gold mount. Vivid green saturation with characteristic jardin inclusions. A classic JewelryRoom estate-style listing.",
    attributes: {
      "Center stone": "3.85ct Russian emerald",
      "Color": "Vivid green",
      "Side stones": "Accent diamonds",
      "Metal": "10KT solid gold",
      "Item #": "452753",
      "Source": "jewelryroom.com original listing",
    },
    imageQuery: "emerald ring gold",
    bids: [],
    reserveMet: false,
  },
  {
    id: "569684",
    slug: "half-ct-vs-diamond-14kt-engagement-ring",
    title: "1/2 CT DIAMOND (VS CLARITY) 14KT SOLID GOLD ENGAGEMENT RING",
    category: "Rings",
    metal: "Gold",
    karat: "14K",
    stone: "Diamond",
    carat: 0.5,
    certification: "EGL",
    retailPrice: 2_180,
    startingBid: 1,
    currentBid: 285,
    bidCount: 14,
    watcherCount: 62,
    startsAt: D(-8),
    endsAt: D(11),
    description:
      "Classic solitaire engagement ring with a 0.50ct VS clarity natural diamond center stone, set in 14KT solid gold with a low-profile cathedral mount. Sized US 7, comfortably resizable.",
    attributes: {
      "Center stone": "0.50ct natural diamond",
      "Clarity": "VS",
      "Color": "G-H",
      "Metal": "14KT solid gold",
      "Setting": "Cathedral solitaire",
      "Ring size": "US 7 (resizable)",
      "Item #": "569684",
      "Source": "jewelryroom.com original listing",
    },
    imageQuery: "engagement diamond ring",
    bids: [],
    reserveMet: true,
  },
];

// Pre-build bid history for each auction
for (let i = 0; i < AUCTIONS.length; i++) {
  const a = AUCTIONS[i];
  a.bids = buildBids(a.currentBid, a.startingBid, a.bidCount, a.endsAt, i + 7);
}

export function getAuction(id: string): Auction | undefined {
  return AUCTIONS.find((a) => a.id === id || a.slug === id);
}

export function relatedAuctions(a: Auction, n = 4): Auction[] {
  return AUCTIONS.filter((x) => x.id !== a.id && x.category === a.category)
    .slice(0, n)
    .concat(AUCTIONS.filter((x) => x.id !== a.id && x.category !== a.category))
    .slice(0, n);
}

export const CATEGORIES: Array<{ name: Auction["category"]; description: string }> = [
  { name: "Rings", description: "Engagement, cocktail, antique" },
  { name: "Earrings", description: "Studs, drops, hoops" },
  { name: "Necklaces", description: "Pearl strands, chains, statement" },
  { name: "Bracelets", description: "Tennis, bangles, charm" },
  { name: "Pendants", description: "Solitaire, halo, vintage" },
  { name: "Watches", description: "Vintage Rolex, Cartier, Omega" },
  { name: "Loose Stones", description: "Diamonds, sapphires, rubies" },
];
