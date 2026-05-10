import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-[color:var(--color-line)] bg-[color:var(--color-cream-soft)]">
      <div className="mx-auto max-w-screen-2xl px-8 py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-baseline gap-1.5">
              <span className="font-serif text-3xl tracking-tight text-[color:var(--color-onyx)]">JewelryRoom</span>
              <span className="font-serif text-sm italic text-[color:var(--color-gold)]">v2</span>
            </div>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[color:var(--color-stone-600)]">
              Authentic estate jewelry, no-reserve auctions starting at $1.
              Trusted since 1998 — over 2 million lots sold.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-[color:var(--color-stone-500)]">
              <span className="rounded-full bg-white px-3 py-1 ring-1 ring-[color:var(--color-line)]">SSL encrypted</span>
              <span className="rounded-full bg-white px-3 py-1 ring-1 ring-[color:var(--color-line)]">Stripe + PayPal</span>
              <span className="rounded-full bg-white px-3 py-1 ring-1 ring-[color:var(--color-line)]">30-day returns</span>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="mb-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-[color:var(--color-stone-500)]">Shop</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/browse" className="text-[color:var(--color-stone-700)] transition-opacity hover:opacity-60">All auctions</Link></li>
              <li><Link href="/browse?category=Rings" className="text-[color:var(--color-stone-700)] transition-opacity hover:opacity-60">Rings</Link></li>
              <li><Link href="/browse?category=Watches" className="text-[color:var(--color-stone-700)] transition-opacity hover:opacity-60">Watches</Link></li>
              <li><Link href="/browse?category=Loose%20Stones" className="text-[color:var(--color-stone-700)] transition-opacity hover:opacity-60">Loose stones</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="mb-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-[color:var(--color-stone-500)]">Account</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/auth/login" className="text-[color:var(--color-stone-700)] transition-opacity hover:opacity-60">Sign in</Link></li>
              <li><Link href="/auth/register" className="text-[color:var(--color-stone-700)] transition-opacity hover:opacity-60">Register</Link></li>
              <li><Link href="/account" className="text-[color:var(--color-stone-700)] transition-opacity hover:opacity-60">My dashboard</Link></li>
              <li><Link href="/notifications" className="text-[color:var(--color-stone-700)] transition-opacity hover:opacity-60">Notifications</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="mb-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-[color:var(--color-stone-500)]">Help</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/help#about" className="text-[color:var(--color-stone-700)] transition-opacity hover:opacity-60">About us</Link></li>
              <li><Link href="/help#how" className="text-[color:var(--color-stone-700)] transition-opacity hover:opacity-60">How auctions work</Link></li>
              <li><Link href="/help#shipping" className="text-[color:var(--color-stone-700)] transition-opacity hover:opacity-60">Shipping & returns</Link></li>
              <li><Link href="/help#contact" className="text-[color:var(--color-stone-700)] transition-opacity hover:opacity-60">Contact</Link></li>
              <li><Link href="/changelog" className="text-[color:var(--color-gold)] hover:opacity-80">v2 Changelog →</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-3 border-t border-[color:var(--color-line)] pt-6 text-xs text-[color:var(--color-stone-500)] sm:flex-row sm:items-center">
          <span>© 2026 JewelryRoom — Demo build for client review.</span>
          <span>Auction times shown in your local timezone · Reference: Pacific/Honolulu.</span>
        </div>
      </div>
    </footer>
  );
}
