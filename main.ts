// Christmas Day Bitcoin Call — entry writer (program/v1, node22).
// Writes the forecast text deterministically to /output/entry.txt.
// No network, no dependencies; only node:fs is used.
//
// Sources (checked 7 Dec 2026): CoinGecko price snapshot ~04:00 UTC
// (BTC $47,139, +6.7% 24h, -20.8% 7d, -37.7% 30d); $41,334 is the
// liquidation low of 5 Dec — the rebound from it is ~14% (47,139/41,334),
// a separate figure from the +6.7% 24h move; the falsifiable trigger
// reuses that same $41,334 low, not a different level.
// ETF flows via CryptoSlate/OnchainBeat (Dec 3 -$715.6M, Dec 4 -$535.7M);
// Coinglass funding via BeInCrypto (negative perps, CME FedWatch 96.6%
// hike odds for 9 Dec); $611M long liquidations 5 Dec (prior entry lead).

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Bitcoin is $47,139 on 7 December, up 6.7% in 24 hours and 14% off the $41,334 liquidation low after falling 37.7% in a month. Three forces decide Christmas Day. First, positioning: $611M of longs flushed on 5 December, over $2B of derivatives liquidated in 24 hours, and perpetual funding is negative on Binance, Bybit, OKX and Deribit, so shorts pay longs — a crowded short book. Second, flows: spot ETFs lost $5.24B in 13 sessions to 6 December, but the daily pace eased from $715.6M on 3 December to $535.7M on 4 December. Third, macro: a 25bp Fed hike on 9 December is 96.6% priced. Call: $55,000 on Christmas Day 2026, range $46,000–$62,000, 60% confidence. Wrong if ETF outflows top $1B in a week or BTC closes under $41,334, the liquidation low.";

// Gate guard: the entry must be 1–800 UTF-8 characters, not whitespace only.
if (ENTRY.length < 1 || ENTRY.length > 800 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-800 gate`);
}

try {
  mkdirSync("/output", { recursive: true });
} catch {
  // /output may already exist in the sandbox; continue to the write.
}

writeFileSync("/output/entry.txt", ENTRY, "utf8");
