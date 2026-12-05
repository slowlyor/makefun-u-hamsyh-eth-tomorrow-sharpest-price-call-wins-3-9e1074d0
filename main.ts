// ETH Tomorrow: Sharpest Price Call Wins $3
// Writes one short ETH forecast for tomorrow (6 Dec 2026) to /output/entry.txt.
// Deterministic: no network, no randomness, stdlib only (fs, path).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY = [
  "Call: ETH closes tomorrow (6 Dec) at $1,370-$1,400, up from ~$1,306 now.",
  "Thesis: today's flush to $1,263 - lowest since Jan 2023, -16% in 24h on $58B turnover - was forced selling, not new information: spot ETF redemptions ($957M in 14 days) and liquidations flushed longs into a round-number $1,300 level that buyers defended intraday. Thin weekend liquidity now favours short covering over fresh shorts, so the level holds and dip buyers step back in.",
  "Invalidation: a daily close below $1,263 breaks today's low and the call is wrong; $1,200 follows.",
].join("\n");

const outDir = join(dirname(fileURLToPath(import.meta.url)), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`Wrote ${ENTRY.length} characters to output/entry.txt`);
