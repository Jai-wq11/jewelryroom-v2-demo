"use client";

import { ORDERS, type OrderStatus } from "@/lib/mock/orders";
import { FunctionMark } from "@/components/v2/FunctionMark";
import { V2Badge } from "@/components/v2/Badge";
import { useApp } from "@/components/AppProvider";
import { formatPrice, cn } from "@/lib/utils";

const COLUMNS: { id: OrderStatus; label: string }[] = [
  { id: "new", label: "New" },
  { id: "paid", label: "Paid" },
  { id: "shipped", label: "Shipped" },
  { id: "delivered", label: "Delivered" },
  { id: "returned", label: "Returned" },
];

const TONE: Record<OrderStatus, string> = {
  new: "border-stone-300",
  paid: "border-gold",
  shipped: "border-success",
  delivered: "border-success",
  returned: "border-alert",
  refunded: "border-alert",
};

export default function AdminOrdersPage() {
  const { currency, pushToast } = useApp();

  return (
    <div className="space-y-5">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-xs uppercase tracking-widest text-stone-500">Fulfillment</p>
          <h1 className="font-serif text-3xl text-onyx">Orders</h1>
        </div>
        <div className="flex items-center gap-2 text-xs text-stone-500">
          <V2Badge tone="improved" label="Kanban + Returned/Refunded" />
          <FunctionMark id="A6.10" />
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        {COLUMNS.map((col) => {
          const items = ORDERS.filter((o) => o.status === col.id);
          return (
            <section key={col.id} className="flex flex-col gap-3">
              <header className="flex items-center justify-between rounded-sm bg-stone-100 px-3 py-2">
                <h2 className="text-sm font-semibold text-onyx">{col.label}</h2>
                <span className="rounded-full bg-onyx px-2 py-0.5 text-[10px] font-medium text-ivory">{items.length}</span>
              </header>
              <ul className="space-y-3">
                {items.map((o) => (
                  <li key={o.id} className={cn("card border-l-2 p-3 text-sm", TONE[o.status])}>
                    <div className="flex items-baseline justify-between">
                      <span className="font-mono text-xs text-stone-500">{o.id}</span>
                      <span className="font-medium">{formatPrice(o.total, currency)}</span>
                    </div>
                    <div className="mt-1 line-clamp-2 text-onyx">{o.items[0].title}</div>
                    <div className="mt-2 text-xs text-stone-500">{o.customerName}</div>
                    {o.tracking ? (
                      <div className="mt-2 flex items-center justify-between rounded-sm bg-stone-50 px-2 py-1 text-[11px] text-stone-600">
                        <span className="font-mono">{o.carrier} · {o.tracking}</span>
                      </div>
                    ) : null}
                    <div className="mt-2 flex gap-1">
                      <button className="text-[11px] text-stone-500 hover:text-onyx hover:underline" onClick={() => pushToast({ title: `Invoice ${o.id} emailed (demo)`, tone: "success" })}>Email <FunctionMark id="A6.8" /></button>
                      <span className="text-stone-300">·</span>
                      <button className="text-[11px] text-stone-500 hover:text-onyx hover:underline" onClick={() => pushToast({ title: `Refund flow opened (demo)` })}>Refund <FunctionMark id="A6.6" /></button>
                    </div>
                  </li>
                ))}
                {items.length === 0 ? (
                  <li className="rounded-sm border border-dashed border-stone-200 p-4 text-center text-xs text-stone-400">
                    Empty
                  </li>
                ) : null}
              </ul>
            </section>
          );
        })}
      </div>

      <div className="grid gap-3 text-xs text-stone-500 sm:grid-cols-3">
        <div className="card p-3"><FunctionMark id="A11.7" /> Multi-carrier labels (USPS / FedEx / UPS / DHL)</div>
        <div className="card p-3"><FunctionMark id="A6.7" /> Print invoice PDF · <FunctionMark id="A11.8" /> packing slip</div>
        <div className="card p-3"><FunctionMark id="A6.9" /> Combine multi-cart wins into a single invoice</div>
      </div>
    </div>
  );
}
