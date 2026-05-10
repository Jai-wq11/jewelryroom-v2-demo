/**
 * Mock AI response engine for the admin assistant.
 * Plan mode = analysis & recommendations.
 * Build mode = proposes a concrete action that requires human confirmation.
 */

export type PlanResponse = {
  type: "plan";
  text: string;
  bullets?: string[];
  followups?: string[];
};

export type BuildAction = {
  type: "build";
  intent: string;
  summary: string;
  diff: Array<{ field: string; before: string; after: string }>;
  affects: string[];
  riskNote?: string;
  successMessage: string;
};

export type AIResponse = PlanResponse | BuildAction;

const PLAN_SUGGESTED = [
  "Why are watch margins lower this quarter?",
  "Which lots are likely to sell below reserve?",
  "Find suspicious bid-timing patterns this week",
  "Suggest new start prices for sapphire studs",
  "Draft a re-engagement email for dormant VIPs",
];

const BUILD_SUGGESTED = [
  "Lower JR-1003 start price by 15%",
  "Cancel the latest bid from Tomas Wilkins",
  "Add 500 loyalty points to Marcus Albright",
  "Send Estate Week broadcast to top 100 collectors",
  "Reschedule JR-1004 to end Friday 7pm HST",
];

export function suggestedFor(mode: "plan" | "build") {
  return mode === "plan" ? PLAN_SUGGESTED : BUILD_SUGGESTED;
}

export function respondPlan(prompt: string): PlanResponse {
  const q = prompt.toLowerCase();

  if (/margin|profit|p&l|loss/.test(q)) {
    return {
      type: "plan",
      text: "Q2 margins by category — sorted from healthiest to weakest:",
      bullets: [
        "Rings · 41% (↑ 3.2pp QoQ) — strong demand for Art Deco pieces",
        "Loose stones · 32% (↑ 1.1pp) — yellow diamonds outperforming",
        "Necklaces · 29% (flat)",
        "Watches · 18% (↓ 6.4pp) — three high-end consign-only Rolexes dragged down COGS%",
      ],
      followups: [
        "Show me the 3 underperforming watch sales",
        "Recommend a fix for watch margins",
        "Compare vs. Q1 by category",
      ],
    };
  }

  if (/fraud|shill|suspicious|anomaly|anomalies/.test(q)) {
    return {
      type: "plan",
      text: "Reviewed 12,440 bids in last 7 days. 3 accounts above the 95th percentile for late-bid clustering (a known shill pattern):",
      bullets: [
        "c-007 · Tomas Wilkins · 14 bids in last 30s window across 4 lots — already flagged",
        "c-022 · new account · 9 bids on a single Burmese ruby pendant, all from same IP",
        "c-051 · 6 bids from Tor exit nodes",
      ],
      followups: [
        "Auto-rate-limit c-022 and c-051",
        "Show the bids from c-022",
        "Tighten the bid-pace rule",
      ],
    };
  }

  if (/low.?stock|reorder|out of stock/.test(q)) {
    return {
      type: "plan",
      text: "3 SKUs below your low-stock threshold; at current sell-through you'll be out within 6–12 days:",
      bullets: [
        "SKU 9921 · Sapphire studs · sold 14/mo, 3 left → out in ~6 days",
        "SKU 8412 · Pearl pendants · sold 9/mo, 4 left → out in ~13 days",
        "SKU 7705 · Diamond hoops · sold 11/mo, 5 left → out in ~14 days",
      ],
      followups: [
        "Draft purchase orders for these 3 SKUs",
        "Show 90-day demand forecast",
        "Pause listings for stockouts",
      ],
    };
  }

  if (/price|underpriced|start price|reserve/.test(q)) {
    return {
      type: "plan",
      text: "Compared 47 active sapphire lots vs. last 90 days of sold comparables. Your start prices skew low:",
      bullets: [
        "Ceylon sapphire halo rings · start at $1, median final $3,200 — recommend min start $250",
        "Sapphire studs · start at $1, median final $480 — current matches market",
        "Star sapphires · start at $1, median final $890 — recommend min start $99",
      ],
      followups: [
        "Apply the recommended minimums",
        "Show me the rule editor",
        "Run the same analysis for rubies",
      ],
    };
  }

  if (/email|message|broadcast|newsletter|engagement/.test(q)) {
    return {
      type: "plan",
      text: "Found 1,840 dormant VIPs (no bid in 90+ days). Suggested re-engagement framing:",
      bullets: [
        "Subject: \"Estate Week — first look, just for you\"",
        "Personalize with a single lot from their watchlist category",
        "Include a one-tap 'Notify me' for the next estate auction",
        "Predicted open rate: 38–44% based on similar past sends",
      ],
      followups: [
        "Draft the full email",
        "Segment to 'spent over $5k lifetime' only",
        "Schedule for Tuesday 9am HST",
      ],
    };
  }

  if (/inventory|aging|slow|stale/.test(q)) {
    return {
      type: "plan",
      text: "127 lots have been listed > 60 days without a bid. Top reasons (by my analysis of similar sold lots):",
      bullets: [
        "63 lots · start price > 35% of retail (market rejects)",
        "41 lots · poor primary photo (low-light, cluttered background)",
        "23 lots · no GIA/AGS cert displayed despite being eligible",
      ],
      followups: [
        "Drop start price 20% on the 63 mispriced lots",
        "Queue re-photo for the 41 weak listings",
        "Show me the cert-eligible 23",
      ],
    };
  }

  if (/refund|return|complaint|trustpilot/.test(q)) {
    return {
      type: "plan",
      text: "Refund volume Q2: 47 (1.4% of orders, healthy). Reason breakdown:",
      bullets: [
        "Item-not-as-described · 19 (40%) — mostly stone color disputes",
        "Shipping damage · 11 (23%) — concentrated on USPS Priority",
        "Unauthorized purchase · 8 (17%) — Stripe radar caught most",
        "Buyer's remorse · 9 (19%)",
      ],
      followups: [
        "Switch domestic default carrier from USPS to FedEx",
        "Add macro photos to color-sensitive categories",
        "Show me the 11 shipping damage tickets",
      ],
    };
  }

  // Default
  return {
    type: "plan",
    text: "I can analyze sales trends, suggest pricing, flag fraud patterns, draft customer communications, or recommend inventory actions. Try one of the suggestions, or ask anything about today's data.",
    bullets: [
      "Plan mode is read-only — I won't change anything without your confirmation.",
      "Switch to Build mode to have me execute changes (with confirmation per action).",
    ],
  };
}

export function respondBuild(prompt: string): AIResponse {
  const q = prompt.toLowerCase();

  // Lower a price
  const lowerMatch = q.match(/lower\s+(jr-?\d+|\w+)\s+.*?(\d+)\s*%/);
  if (lowerMatch || /lower.*price|drop.*price|reduce/.test(q)) {
    const sku = lowerMatch?.[1].toUpperCase() ?? "JR-1003";
    const pct = parseInt(lowerMatch?.[2] ?? "15");
    const before = 12500;
    const after = Math.round(before * (1 - pct / 100));
    return {
      type: "build",
      intent: "Lower start price",
      summary: `Reduce start price of ${sku} by ${pct}%`,
      diff: [
        { field: "start_price_usd", before: `$${before.toLocaleString()}.00`, after: `$${after.toLocaleString()}.00` },
        { field: "reserve_price_usd", before: "$1,200.00", after: "$1,200.00 (unchanged)" },
        { field: "audit_log_entry", before: "—", after: `+ "AI assist · price adjusted ${pct}% by Eric T."` },
      ],
      affects: [`Auction ${sku}`, "1 customer with active watch", "Bid history retained"],
      riskNote: "If a bid has been placed, this requires SuperAdmin re-confirmation per A3.3 policy.",
      successMessage: `${sku} start price updated. Audit entry created.`,
    };
  }

  // Cancel a bid
  if (/cancel.*bid|void.*bid|invalidate/.test(q)) {
    return {
      type: "build",
      intent: "Cancel a bid",
      summary: "Cancel latest bid by Tomas Wilkins on JR-1004 (Vintage Rolex Datejust)",
      diff: [
        { field: "bid_4731_status", before: "active · $4,650", after: "cancelled" },
        { field: "current_high_bid", before: "$4,650 · Tomas W.", after: "$4,500 · Marcus A." },
        { field: "customer_notification", before: "—", after: "Email + SMS to Tomas explaining reason" },
        { field: "audit_log_entry", before: "—", after: "+ A3.11 bid cancellation by AI assist on behalf of Eric T." },
      ],
      affects: ["Auction JR-1004", "Customer c-007 (Tomas W.)", "Customer c-001 (Marcus A. — now high bidder)"],
      riskNote: "Cancelling bids should only be done for fraud or technical issues. Reason must be selected before confirm.",
      successMessage: "Bid cancelled. Tomas notified. Marcus restored as high bidder.",
    };
  }

  // Add loyalty points
  const pointsMatch = q.match(/(\d+)\s+(loyalty\s+)?points/);
  if (pointsMatch || /points|loyalty.*balance/.test(q)) {
    const n = parseInt(pointsMatch?.[1] ?? "500");
    return {
      type: "build",
      intent: "Adjust loyalty points",
      summary: `Add ${n.toLocaleString()} points to Marcus Albright (c-001)`,
      diff: [
        { field: "customer_points_balance", before: "9,300", after: `${(9300 + n).toLocaleString()}` },
        { field: "ledger_entry_reason", before: "—", after: "manual adjustment via AI assist" },
        { field: "audit_log_entry", before: "—", after: "+ A5.6 points adjusted by Eric T." },
      ],
      affects: ["Customer c-001 · Marcus Albright", "Loyalty tier eligibility may change"],
      successMessage: `${n.toLocaleString()} points added. Marcus now has ${(9300 + n).toLocaleString()} points.`,
    };
  }

  // Broadcast email / message
  if (/send.*broadcast|email.*customers|message.*customers|newsletter|estate.*week/.test(q)) {
    return {
      type: "build",
      intent: "Send broadcast email",
      summary: "Send Estate Week preview email to top 100 collectors",
      diff: [
        { field: "segment", before: "—", after: "spent_lifetime ≥ $10k AND last_login ≤ 30d (102 customers)" },
        { field: "subject", before: "—", after: "\"Estate Week — first look, just for you\"" },
        { field: "send_at", before: "—", after: "Tomorrow 09:00 HST" },
        { field: "tracking", before: "—", after: "Per-recipient open + click events (A12.5)" },
      ],
      affects: ["102 recipients", "Postmark monthly volume", "Newsletter unsubscribe risk: low"],
      successMessage: "Broadcast scheduled for tomorrow 09:00 HST. Preview sent to your inbox.",
    };
  }

  // Reschedule auction
  if (/reschedule|move.*auction|change.*end.*time|extend/.test(q)) {
    return {
      type: "build",
      intent: "Reschedule auction",
      summary: "Move JR-1004 (Vintage Rolex Datejust) end time to Fri 7:00 PM HST",
      diff: [
        { field: "auction_end_bid_time", before: "Sat 5:00 PM HST", after: "Fri 7:00 PM HST (-22h)" },
        { field: "active_watcher_notifications", before: "—", after: "Email all 412 watchers about new end time" },
        { field: "audit_log_entry", before: "—", after: "+ A3.3 auction edit by AI assist on behalf of Eric T." },
      ],
      affects: ["Auction JR-1004", "412 watchers", "Existing bidders (1)"],
      riskNote: "Auction has 71 bids. Per A3.3 policy, end-time changes after first bid trigger SuperAdmin re-confirm + customer broadcast.",
      successMessage: "End time updated. All 412 watchers will receive notification within 5 minutes.",
    };
  }

  // Pause listing
  if (/pause|hide|unlist|remove from sale/.test(q)) {
    return {
      type: "build",
      intent: "Hide product from store",
      summary: "Hide SKU JR-1010 (Three-Stone Tanzanite Ring) from public catalog",
      diff: [
        { field: "is_visible", before: "true", after: "false" },
        { field: "active_auction", before: "live", after: "withdrawn" },
        { field: "audit_log_entry", before: "—", after: "+ A2.10 visibility change by AI assist" },
      ],
      affects: ["1 product", "0 active bids", "3 watchers"],
      successMessage: "Product hidden. Will not appear in browse, search, or category pages.",
    };
  }

  // Default — couldn't parse intent
  return {
    type: "plan",
    text: "I can take that on, but I need to be specific about the action. Try one of these patterns:",
    bullets: [
      "“Lower JR-XXXX start price by 15%”",
      "“Cancel the latest bid by [customer name]”",
      "“Add 500 loyalty points to [customer name]”",
      "“Send broadcast email to top 100 collectors”",
      "“Reschedule JR-XXXX to end Friday 7pm HST”",
    ],
    followups: BUILD_SUGGESTED,
  };
}
