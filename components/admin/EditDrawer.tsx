"use client";

import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export function EditDrawer({
  open,
  onClose,
  title,
  subtitle,
  children,
  footer,
  width = "max-w-2xl",
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  width?: string;
}) {
  return (
    <>
      <div
        className={cn(
          "fixed inset-0 z-50 bg-black/40 backdrop-blur-sm transition-opacity",
          open ? "opacity-100" : "pointer-events-none opacity-0"
        )}
        onClick={onClose}
      />
      <aside
        className={cn(
          "fixed right-0 top-0 z-50 flex h-full w-full flex-col bg-[color:var(--color-cream)] shadow-2xl transition-transform duration-300",
          width,
          open ? "translate-x-0" : "translate-x-full"
        )}
      >
        <header className="flex items-start justify-between gap-4 border-b border-[color:var(--color-line)] bg-[color:var(--color-onyx)] px-7 pt-6 pb-5 text-[color:var(--color-cream)]">
          <div>
            {subtitle ? (
              <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[color:var(--color-gold)]">
                {subtitle}
              </div>
            ) : null}
            <h2 className="mt-1.5 font-serif text-2xl text-[color:var(--color-cream)]">{title}</h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-2 text-[color:var(--color-cream)] transition-colors hover:bg-white/10"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </header>

        <div className="scrollbar-thin flex-1 overflow-y-auto bg-[color:var(--color-cream-soft)]">
          <div className="px-7 py-6">{children}</div>
        </div>

        {footer ? (
          <footer className="border-t border-[color:var(--color-line)] bg-white px-7 py-4">{footer}</footer>
        ) : null}
      </aside>
    </>
  );
}
