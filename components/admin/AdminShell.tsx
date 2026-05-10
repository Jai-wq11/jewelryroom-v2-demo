"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Package, Gavel, Users, ClipboardList,
  Tag, BarChart3, Ticket, Settings, FileText, ArrowLeft, LogOut, Activity
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, mark: "A18" },
  { href: "/admin/products", label: "Products", icon: Package, mark: "A2" },
  { href: "/admin/auctions", label: "Auctions", icon: Gavel, mark: "A3" },
  { href: "/admin/customers", label: "Customers", icon: Users, mark: "A5" },
  { href: "/admin/orders", label: "Orders", icon: ClipboardList, mark: "A6" },
  { href: "/admin/offers", label: "Best Offers", icon: Tag, mark: "A7" },
  { href: "/admin/reports", label: "Reports", icon: BarChart3, mark: "A8" },
  { href: "/admin/coupons", label: "Coupons", icon: Ticket, mark: "A10" },
  { href: "/admin/jobs", label: "Jobs", icon: Activity, mark: "A19" },
  { href: "/admin/settings", label: "Settings", icon: Settings, mark: "A1+11+12" },
  { href: "/admin/logs", label: "Logs", icon: FileText, mark: "A15" },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen bg-[color:var(--color-cream-soft)]">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-[color:var(--color-line)] bg-[color:var(--color-onyx)] text-[color:var(--color-cream)] lg:flex">
        <div className="border-b border-white/10 px-6 py-6">
          <Link href="/admin" className="flex items-baseline gap-1.5">
            <span className="font-serif text-2xl tracking-tight text-[color:var(--color-cream)]">JewelryRoom</span>
            <span className="font-serif text-[11px] italic text-[color:var(--color-gold)]">admin</span>
          </Link>
          <p className="mt-2 text-[10px] uppercase tracking-[0.22em] text-[color:var(--color-gold)]">v2 preview</p>
        </div>
        <nav className="flex-1 overflow-y-auto px-3 py-5">
          <ul className="space-y-1">
            {NAV.map((n) => {
              const active = pathname === n.href || (n.href !== "/admin" && pathname.startsWith(n.href));
              return (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    className={cn(
                      "group flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-[13px] transition-colors",
                      active
                        ? "bg-[color:var(--color-gold)] text-[color:var(--color-onyx)]"
                        : "text-[color:var(--color-stone-300)] hover:bg-white/5 hover:text-[color:var(--color-cream)]"
                    )}
                  >
                    <n.icon className="h-4 w-4" strokeWidth={1.5} />
                    <span className="flex-1">{n.label}</span>
                    <span className={cn("font-mono text-[9px] tracking-wider", active ? "text-[color:var(--color-onyx)]/60" : "text-white/30")}>{n.mark}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="border-t border-white/10 px-3 py-4 text-[12px] text-[color:var(--color-stone-400)]">
          <Link href="/" className="mb-1 flex items-center gap-3 rounded-lg px-3.5 py-2 transition-colors hover:bg-white/5 hover:text-[color:var(--color-cream)]">
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} /> Back to site
          </Link>
          <button className="flex w-full items-center gap-3 rounded-lg px-3.5 py-2 transition-colors hover:bg-white/5 hover:text-[color:var(--color-cream)]">
            <LogOut className="h-4 w-4" strokeWidth={1.5} /> Sign out
          </button>
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-[color:var(--color-line)] glass px-8 py-3.5">
          <div className="lg:hidden">
            <Link href="/admin" className="font-serif text-lg">JewelryRoom <span className="text-[color:var(--color-gold)]">admin</span></Link>
          </div>
          <div className="ml-auto flex items-center gap-3 text-[11px]">
            <span className="hidden items-center gap-1.5 text-[color:var(--color-stone-500)] sm:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--color-success)]" />
              All systems operational
            </span>
            <span className="rounded-full bg-white px-3 py-1 ring-1 ring-[color:var(--color-line)] text-[color:var(--color-stone-700)]">SuperAdmin · Eric T.</span>
          </div>
        </header>
        <div className="px-8 py-8">{children}</div>
      </div>
    </div>
  );
}
