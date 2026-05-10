"use client";

import { useState } from "react";
import { Mail, Truck, Shield, FileText, MessageSquare } from "lucide-react";
import { FunctionMark } from "@/components/v2/FunctionMark";
import { useApp } from "@/components/AppProvider";

const SECTIONS = [
  { id: "about", label: "About us" },
  { id: "how", label: "How auctions work" },
  { id: "shipping", label: "Shipping & returns" },
  { id: "privacy", label: "Privacy & terms" },
  { id: "feedback", label: "Customer feedback" },
  { id: "contact", label: "Contact" },
];

export default function HelpPage() {
  const { pushToast } = useApp();
  const [ticket, setTicket] = useState<string | null>(null);

  return (
    <div className="mx-auto max-w-screen-xl px-4 py-10 lg:px-6">
      <p className="text-xs uppercase tracking-widest text-stone-500">Help</p>
      <h1 className="font-serif text-3xl text-onyx lg:text-4xl">Everything you need to know</h1>

      <div className="mt-6 grid gap-8 lg:grid-cols-[200px_1fr]">
        <nav className="lg:sticky lg:top-32 lg:self-start">
          <ul className="space-y-1 text-sm">
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="block rounded-sm px-3 py-1.5 text-stone-600 hover:bg-stone-100 hover:text-onyx">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-12">
          <section id="about" className="card p-8">
            <div className="mb-2 flex items-center gap-2">
              <FileText className="h-5 w-5 text-gold" />
              <h2 className="font-serif text-2xl text-onyx">About us</h2>
              <FunctionMark id="F8.1" />
            </div>
            <p className="text-sm leading-relaxed text-stone-700">
              JewelryRoom has auctioned authentic estate jewelry online since 1998. From a tiny Hawaii-based
              storefront, we&apos;ve grown to serve more than 250,000 collectors across 60+ countries — with
              every lot inspected, photographed, and authenticated in-house.
            </p>
          </section>

          <section id="how" className="card p-8">
            <div className="mb-2 flex items-center gap-2">
              <Shield className="h-5 w-5 text-gold" />
              <h2 className="font-serif text-2xl text-onyx">How auctions work</h2>
              <FunctionMark id="F8.2" />
            </div>
            <ol className="mt-3 space-y-4 text-sm leading-relaxed text-stone-700">
              <li><strong className="text-onyx">1. Browse.</strong> Every auction starts at $1 with no reserve. You can bid live or set a max auto-bid and walk away.</li>
              <li><strong className="text-onyx">2. Bid.</strong> Bids in the last 5 minutes extend the auction by 60 seconds — no last-second snipers.</li>
              <li><strong className="text-onyx">3. Win & pay.</strong> If you win, your invoice is created automatically. You have 7 days to pay.</li>
              <li><strong className="text-onyx">4. Receive.</strong> We pack and ship insured via your choice of USPS, FedEx, UPS, or DHL.</li>
            </ol>
          </section>

          <section id="shipping" className="card p-8">
            <div className="mb-2 flex items-center gap-2">
              <Truck className="h-5 w-5 text-gold" />
              <h2 className="font-serif text-2xl text-onyx">Shipping & returns</h2>
              <FunctionMark id="F8.3" />
            </div>
            <p className="mt-2 text-sm leading-relaxed text-stone-700">
              We ship within 2 business days of cleared payment. You&apos;ll receive a tracking link by email
              and SMS (if enabled). All shipments are insured up to $50,000. Items can be returned within
              30 days for a full refund — see <a className="underline" href="#privacy">terms</a> for details.
            </p>
            <div className="mt-4 rounded-sm border border-stone-200 bg-stone-50 p-3 text-xs text-stone-600">
              <strong className="text-onyx">v2 commitment:</strong> we publish realistic SLAs and respond to every email
              within 1 business day. Tracking is end-to-end visible — no more black holes.
            </div>
          </section>

          <section id="privacy" className="card p-8">
            <div className="mb-2 flex items-center gap-2">
              <Shield className="h-5 w-5 text-gold" />
              <h2 className="font-serif text-2xl text-onyx">Privacy & terms</h2>
              <FunctionMark id="F8.4" />
            </div>
            <p className="text-sm leading-relaxed text-stone-700">
              We never sell your data. Card details are vaulted by Stripe and never touch our servers.
              Read the full <a className="underline">Privacy Policy</a> and <a className="underline">Terms of Service</a>.
            </p>
          </section>

          <section id="feedback" className="card p-8">
            <div className="mb-2 flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-gold" />
              <h2 className="font-serif text-2xl text-onyx">Customer feedback</h2>
              <FunctionMark id="F8.6" />
            </div>
            <ul className="mt-3 space-y-3 text-sm">
              {[
                { n: "Marcus A.", c: "Won a vintage Datejust at half retail. Packaged like a museum piece." },
                { n: "Priya R.", c: "Best Offer was accepted within hours. Strand arrived in two days." },
                { n: "Yuki T.", c: "First-time bidder — the auto-bid feature made it easy. Will definitely return." },
              ].map((r) => (
                <li key={r.n} className="rounded-sm border-l-2 border-gold bg-stone-50 p-3">
                  <p className="text-stone-700">&ldquo;{r.c}&rdquo;</p>
                  <p className="mt-1 text-xs text-stone-500">— {r.n}</p>
                </li>
              ))}
            </ul>
          </section>

          <section id="contact" className="card p-8">
            <div className="mb-2 flex items-center gap-2">
              <Mail className="h-5 w-5 text-gold" />
              <h2 className="font-serif text-2xl text-onyx">Contact us</h2>
              <FunctionMark id="F8.5" />
            </div>
            <p className="text-sm text-stone-600">Send a message — you&apos;ll get a ticket ID and an SLA expectation immediately.</p>
            {ticket ? (
              <div className="mt-4 rounded-sm border border-success/40 bg-success/5 p-4">
                <p className="text-sm text-onyx">
                  Ticket <span className="font-mono">{ticket}</span> created.
                </p>
                <p className="mt-1 text-xs text-stone-500">
                  We aim to respond within 1 business day. You&apos;ll receive an email confirmation.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const id = `JR-T${Math.floor(20000 + Math.random() * 9999)}`;
                  setTicket(id);
                  pushToast({ title: "Ticket opened", body: id, tone: "success" });
                }}
                className="mt-4 grid gap-3 sm:grid-cols-2"
              >
                <input className="input" placeholder="Your name" required />
                <input className="input" type="email" placeholder="Your email" required />
                <input className="input sm:col-span-2" placeholder="Subject" required />
                <textarea className="input min-h-[100px] sm:col-span-2" placeholder="How can we help?" required />
                <button className="btn btn-primary sm:col-span-2 sm:justify-self-end">Send message</button>
              </form>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
