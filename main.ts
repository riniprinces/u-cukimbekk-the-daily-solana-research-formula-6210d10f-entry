// The Daily Solana Research Formula — make.fun entry.
//
// A practical daily research workflow, written as a formula, not a
// trading program: named data sources, a fixed daily check order, hard
// thresholds that separate noise from signal, and alert routing with
// dedup so one token cannot spam the channel.
//
// Determinism: the formula is a frozen string constant. No input is
// read, no clock or network is consulted, and no randomness is used —
// every run writes byte-identical entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// --- Formula sections (concatenated in daily-check order) ---------------

const HEADER = "DAILY SOLANA RESEARCH FORMULA — 08:00 UTC.";

const PULL =
  "1) PULL: Jupiter + DEX Screener prices, Helius + Solscan on-chain " +
  "(holders, volume, liquidity), Santiment + X sentiment.";

const FILTER =
  "2) FILTER: 24h volume >$500k, liquidity >$200k, holders >1,000, " +
  "top-10 wallets <20%; ignore moves <5% and single-wallet pumps.";

const SCORE =
  "3) SCORE: price momentum + net on-chain inflow + sentiment spike " +
  "≥3σ vs 30-day baseline; pass needs all three positive.";

const ALERT =
  "4) ALERT: Telegram + Discord, one alert per token per 6h, 12h " +
  "cooldown, log every decision; re-run 16:00 UTC; quiet Sundays " +
  "still run, thresholds unchanged.";

const FORMULA = [HEADER, PULL, FILTER, SCORE, ALERT].join(" ");

// --- Gate: the competition requires 1–600 chars of non-whitespace ------

if (FORMULA.length < 1 || FORMULA.length > 600 || FORMULA.trim().length === 0) {
  throw new Error(
    `entry.txt must be 1-600 characters, got ${FORMULA.length}`,
  );
}

// --- Emit ----------------------------------------------------------------

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORMULA, "utf8");
