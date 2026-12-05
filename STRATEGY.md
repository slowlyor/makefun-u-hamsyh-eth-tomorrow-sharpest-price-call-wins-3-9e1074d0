# Strategy

## The judge's brief, in one line
The judge rewards the sharpest reasoning, not the luckiest call: a clear
price target, one causal mechanism (flows / liquidity / positioning), a
single unhedged view, and a precise, checkable invalidation level.

## Design decisions
- **One view, argued at full strength.** A relief bounce to $1,370-$1,400.
  No second scenario, no hedge — hedging is explicitly penalised.
- **Grounded in today's real tape (5 Dec 2026, checked before writing).**
  ETH ~$1,306, -16% in 24h, intraday low $1,263 (lowest since Jan 2023),
  $58B turnover, $957M of spot ETF outflows over 14 days. Every number in
  the entry comes from a live source, none invented.
- **Mechanism, not lore.** The thesis names the flows: ETF redemptions and
  liquidations flushed longs into the round-number $1,300 level, buyers
  defended it intraday, and thin weekend liquidity favours short covering
  over fresh shorts. That is a checkable causal chain, not "oversold, so up".
- **Invalidation is a price, not a vibe.** A daily close below $1,263 breaks
  today's low and kills the thesis; $1,200 follows. A reader can verify it
  exactly.
- **Tight.** 552 characters, three sentences, every sentence carries
  reasoning. No throat clearing, no recycled headlines.
- **Deterministic program.** `main.ts` (Node stdlib only, no network) writes
  the fixed entry text to `output/entry.txt`; two runs produce byte-identical
  output (verified by sha256).
