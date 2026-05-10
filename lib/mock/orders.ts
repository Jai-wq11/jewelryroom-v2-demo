export type OrderStatus = "new" | "paid" | "shipped" | "delivered" | "returned" | "refunded";

export type Order = {
  id: string;
  customerName: string;
  customerEmail: string;
  total: number;
  itemCount: number;
  status: OrderStatus;
  paymentMethod: "Stripe" | "PayPal" | "Bank transfer" | "eGift";
  carrier?: "USPS" | "FedEx" | "UPS" | "DHL";
  tracking?: string;
  placedAt: string;
  items: Array<{ title: string; price: number }>;
};

export const ORDERS: Order[] = [
  {
    id: "JR-204731",
    customerName: "Marcus Albright",
    customerEmail: "m.albright@gmail.com",
    total: 4_905.42,
    itemCount: 1,
    status: "shipped",
    paymentMethod: "Stripe",
    carrier: "FedEx",
    tracking: "778201294581",
    placedAt: "2026-05-09T14:22:00Z",
    items: [{ title: "Vintage Rolex Datejust 1601 — 1972", price: 4_650 }],
  },
  {
    id: "JR-204730",
    customerName: "Priya Raman",
    customerEmail: "praman@protonmail.com",
    total: 1_344.18,
    itemCount: 2,
    status: "paid",
    paymentMethod: "PayPal",
    placedAt: "2026-05-09T11:08:00Z",
    items: [
      { title: "South Sea Pearl Strand", price: 1_240 },
      { title: "AAA Akoya Pearl Stud Earrings", price: 142 },
    ],
  },
  {
    id: "JR-204729",
    customerName: "Yuki Tanaka",
    customerEmail: "y.tanaka@example.jp",
    total: 3_438.04,
    itemCount: 1,
    status: "new",
    paymentMethod: "Bank transfer",
    placedAt: "2026-05-09T03:11:00Z",
    items: [{ title: "Unheated 3.10ct Ceylon Sapphire Halo Ring", price: 3_205 }],
  },
  {
    id: "JR-204728",
    customerName: "Caleb Doherty",
    customerEmail: "caleb.d@yahoo.com",
    total: 985.30,
    itemCount: 1,
    status: "delivered",
    paymentMethod: "Stripe",
    carrier: "DHL",
    tracking: "JD0142891200ENT",
    placedAt: "2026-05-04T16:50:00Z",
    items: [{ title: "Old Mine Cut Diamond Studs", price: 920 }],
  },
  {
    id: "JR-204727",
    customerName: "Adaeze Okafor",
    customerEmail: "adaeze.o@gmail.com",
    total: 657.42,
    itemCount: 1,
    status: "shipped",
    paymentMethod: "Stripe",
    carrier: "DHL",
    tracking: "JD0142891201ENT",
    placedAt: "2026-05-03T22:18:00Z",
    items: [{ title: "Tanzanite & Diamond Tennis Bracelet", price: 612 }],
  },
  {
    id: "JR-204726",
    customerName: "Beatrice Olsen",
    customerEmail: "b.olsen@example.no",
    total: 2_026.13,
    itemCount: 1,
    status: "paid",
    paymentMethod: "Stripe",
    placedAt: "2026-05-08T19:30:00Z",
    items: [{ title: "Burmese Ruby Pendant", price: 1_890 }],
  },
  {
    id: "JR-204725",
    customerName: "Marcus Albright",
    customerEmail: "m.albright@gmail.com",
    total: 1_201.07,
    itemCount: 1,
    status: "returned",
    paymentMethod: "Stripe",
    placedAt: "2026-04-29T10:15:00Z",
    items: [{ title: "Edwardian Australian Opal & Diamond Brooch", price: 1_120 }],
  },
];

export const STATUS_LABEL: Record<OrderStatus, string> = {
  new: "New",
  paid: "Paid",
  shipped: "Shipped",
  delivered: "Delivered",
  returned: "Returned",
  refunded: "Refunded",
};
