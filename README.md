# JewelryRoom v2 — Client Demo

A polished, clickable Next.js mockup of the JewelryRoom v2 rebuild — generated
from the `JewelryRoom_v2_ClientReview.docx` review document. Every UI element
is annotated with its function ID (F1.1, A2.3, etc.) so the client can walk
through the proposed changes without leaving the browser.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FJai-wq11%2Fjewelryroom-v2-demo)

## Quick start

```sh
git clone https://github.com/Jai-wq11/jewelryroom-v2-demo.git
cd jewelryroom-v2-demo
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## What's in the box

### Customer-facing
| URL | Module | What it shows |
|---|---|---|
| `/` | F1 Homepage | Editorial hero, no-reserve grid (live ticking prices), category tiles, "Tools no other auction site has" v2 showcase |
| `/browse` | F2 Browse | Sticky filters, AI semantic search, visual search modal, saved-search alerts |
| `/auction/[id]` | F3 Detail | Gallery, simulated WebSocket bid stream, place-bid / max-bid / Buy It Now / Best Offer modals, **Smart bid suggestion**, **Sold comparables sparkline**, **AR try-on**, **Authenticity certificate (QR)** |
| `/auth/login`, `/auth/register` | F4 | Email + Google/Facebook (NEW v2), argon2 hash note |
| `/account` | F5 | 13 dashboard tabs — Profile, Loyalty (Bronze→Platinum), Addresses, Stripe-vault Payments, Active bids, Won, Watchlist, Orders, Points, Best Offers, Saved searches, Referrals, Notifications |
| `/cart` | F6 | Coupons, points slider, **shipping protection** + **express delivery** one-click upsells |
| `/checkout` | F7 | Multi-carrier shipping (NEW v2), Apple/Google Pay, Affirm installments, carbon-neutral shipping toggle |
| `/calendar` | F10 | Auction calendar week view with reminders (NEW v2 module) |
| `/notifications` | F9 | Inbox + SMS toggle (NEW v2) |
| `/help` | F8 | About, FAQ, shipping, contact form with ticket ID |

### Admin (`/admin/*`)
Dashboard (KPIs + real-time anomaly alerts), Products (with **edit drawer** + **AI catalog assist** + counterfeit detection), Auctions (live monitor with **bid stream** + **+ New auction creation drawer** + **edit drawer**), Customers (drawer detail), Orders (kanban: New → Paid → Shipped → Delivered → Returned), Best Offers, Reports, Coupons, **Jobs monitor** (cron jobs S1–S4), Settings (RBAC + 2FA), Logs (incl. payment webhook).

### v2-only superpowers
- **AI Assist (Plan + Build modes)** on every admin page — Plan analyzes, Build executes with diff preview + confirmation
- **Concierge chat** for customers (gold pill, bottom-left)
- **v2 Changelog drawer** with full 200+ function index per route (bottom-right)
- **Function index strip** at the bottom of every page with all related function IDs

### Reference
- `/changelog` — filterable table of all 240+ functions with v2 decisions (Keep / Improved / New v2 / Removed)

## Architecture
- **Next.js 16** App Router with React 19 and TypeScript
- **Tailwind CSS v4** (theme tokens defined in `app/globals.css`)
- All client state in `components/AppProvider.tsx` (currency, watchlist, cart, toasts, simulated live bids, **custom-created auctions**) — persists to `localStorage`
- No real backend; mock data in `lib/mock/*`, source of truth for the changelog in `lib/changelog.ts`
- Live bid simulator: `components/auction/LiveBidSimulator.tsx` bumps a random featured auction every ~7s and fires outbid toasts for items in the watchlist
- 3 listings mirror real items currently on jewelryroom.com (item #426407, #452753, #569684)

## Annotation key
- 🟢 `NEW v2` — proposed addition not in legacy
- 🟡 `IMPROVED` — kept but reworked (WebSocket, Stripe vault, bcrypt, etc.)
- 🔴 `REMOVED` — legacy behavior dropped
- 🟠 `CONFIRM` — flagged in the doc for client confirmation
- Plain `Fx.x` chips with colored dot — every function ID maps to a hover tooltip

## Out of scope
Real auth, real payments, real WebSocket server, multilingual copy, pixel-matching the legacy jewelryroom.com site. Currency/language selectors are visual stubs.

## License
Demo build for client review — not for production use.
