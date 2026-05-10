export type OfferStatus = "pending" | "accepted" | "rejected" | "countered";

export type Offer = {
  id: string;
  auctionTitle: string;
  customerName: string;
  customerEmail: string;
  amount: number;
  buyItNow: number;
  retailPrice: number;
  status: OfferStatus;
  submittedAt: string;
  message?: string;
};

export const OFFERS: Offer[] = [
  {
    id: "BO-8821",
    auctionTitle: "Vintage Rolex Datejust 1601 — 1972",
    customerName: "Tomas Wilkins",
    customerEmail: "tomasw@example.com",
    amount: 5_400,
    buyItNow: 7_900,
    retailPrice: 9_400,
    status: "pending",
    submittedAt: "2026-05-10T06:21:00Z",
    message: "Long-time collector — would close immediately at this price.",
  },
  {
    id: "BO-8820",
    auctionTitle: "Burmese Ruby Pendant — 1.55ct, 18K Rose Gold",
    customerName: "Beatrice Olsen",
    customerEmail: "b.olsen@example.no",
    amount: 3_100,
    buyItNow: 4_200,
    retailPrice: 7_300,
    status: "pending",
    submittedAt: "2026-05-09T22:48:00Z",
  },
  {
    id: "BO-8819",
    auctionTitle: "Three-Stone Tanzanite & Diamond Ring",
    customerName: "Adaeze Okafor",
    customerEmail: "adaeze.o@gmail.com",
    amount: 1_400,
    buyItNow: 0,
    retailPrice: 2_200,
    status: "countered",
    submittedAt: "2026-05-09T17:02:00Z",
  },
  {
    id: "BO-8818",
    auctionTitle: "South Sea Pearl Strand with 18K Gold Diamond Clasp",
    customerName: "Yuki Tanaka",
    customerEmail: "y.tanaka@example.jp",
    amount: 2_900,
    buyItNow: 3_400,
    retailPrice: 6_800,
    status: "accepted",
    submittedAt: "2026-05-08T09:15:00Z",
  },
  {
    id: "BO-8817",
    auctionTitle: "AAA Akoya Pearl Stud Earrings",
    customerName: "Caleb Doherty",
    customerEmail: "caleb.d@yahoo.com",
    amount: 380,
    buyItNow: 0,
    retailPrice: 780,
    status: "rejected",
    submittedAt: "2026-05-07T14:33:00Z",
  },
];
