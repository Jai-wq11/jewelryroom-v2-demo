export type Notification = {
  id: string;
  type: "outbid" | "won" | "shipped" | "offer" | "newsletter" | "welcome";
  title: string;
  body: string;
  at: string;
  unread: boolean;
};

export const NOTIFICATIONS: Notification[] = [
  {
    id: "n-001",
    type: "outbid",
    title: "You've been outbid",
    body: "You've been outbid on Art Deco Colombian Emerald & Diamond Platinum Ring. Current bid is $4,780.",
    at: "2026-05-10T08:12:00Z",
    unread: true,
  },
  {
    id: "n-002",
    type: "won",
    title: "Congratulations — you won!",
    body: "You won the AAA Akoya Pearl Stud Earrings for $142. Please complete payment within 7 days.",
    at: "2026-05-09T20:00:00Z",
    unread: true,
  },
  {
    id: "n-003",
    type: "shipped",
    title: "Order JR-204731 shipped",
    body: "Your Vintage Rolex Datejust is on its way via FedEx — tracking 778201294581. Estimated delivery May 12.",
    at: "2026-05-09T15:30:00Z",
    unread: false,
  },
  {
    id: "n-004",
    type: "offer",
    title: "Best Offer accepted",
    body: "Your $2,900 offer on the South Sea Pearl Strand was accepted. Invoice JR-204732 is in your account.",
    at: "2026-05-08T11:45:00Z",
    unread: false,
  },
  {
    id: "n-005",
    type: "newsletter",
    title: "This week's no-reserve highlights",
    body: "12 new estate pieces, including a rare Edwardian opal brooch and a Burmese ruby pendant.",
    at: "2026-05-06T09:00:00Z",
    unread: false,
  },
];
