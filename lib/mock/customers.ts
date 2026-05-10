export type Customer = {
  id: string;
  name: string;
  email: string;
  joined: string;
  totalSpent: number;
  totalBids: number;
  points: number;
  status: "active" | "suspended" | "vip";
  lastLogin: string;
  country: string;
};

export const ME = {
  id: "me",
  name: "Eleanora Chen",
  email: "eleanora@example.com",
  joined: "2019-08-14",
  totalSpent: 14_280,
  totalBids: 312,
  points: 1_840,
  status: "vip" as const,
  lastLogin: "2026-05-09T18:42:00Z",
  country: "United States",
};

export const CUSTOMERS: Customer[] = [
  ME,
  { id: "c-001", name: "Marcus Albright", email: "m.albright@gmail.com", joined: "2014-03-22", totalSpent: 86_400, totalBids: 4120, points: 9_300, status: "vip", lastLogin: "2026-05-10T07:12:00Z", country: "United States" },
  { id: "c-002", name: "Priya Raman", email: "praman@protonmail.com", joined: "2021-11-08", totalSpent: 12_900, totalBids: 287, points: 1_200, status: "active", lastLogin: "2026-05-09T22:01:00Z", country: "Canada" },
  { id: "c-003", name: "Caleb Doherty", email: "caleb.d@yahoo.com", joined: "2017-06-30", totalSpent: 33_700, totalBids: 1_402, points: 4_100, status: "active", lastLogin: "2026-05-08T15:30:00Z", country: "Ireland" },
  { id: "c-004", name: "Yuki Tanaka", email: "y.tanaka@example.jp", joined: "2020-01-17", totalSpent: 22_150, totalBids: 540, points: 2_700, status: "active", lastLogin: "2026-05-10T04:55:00Z", country: "Japan" },
  { id: "c-005", name: "Adaeze Okafor", email: "adaeze.o@gmail.com", joined: "2022-04-02", totalSpent: 6_200, totalBids: 88, points: 380, status: "active", lastLogin: "2026-05-07T09:18:00Z", country: "Nigeria" },
  { id: "c-006", name: "Tomas Wilkins", email: "tomasw@example.com", joined: "2016-09-11", totalSpent: 4_800, totalBids: 92, points: 0, status: "suspended", lastLogin: "2025-12-30T11:00:00Z", country: "United Kingdom" },
  { id: "c-007", name: "Beatrice Olsen", email: "b.olsen@example.no", joined: "2023-02-28", totalSpent: 18_350, totalBids: 412, points: 1_900, status: "active", lastLogin: "2026-05-10T05:45:00Z", country: "Norway" },
];
