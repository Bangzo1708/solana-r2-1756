import { mkdirSync, writeFileSync } from "node:fs";

const entry = [
  "07:00 Helius RPC+Birdeye: SOL/top-20 SPL price, 24h vol, Jupiter depth ±2%, Pyth conf.",
  "07:10 NOISE→ACTION: |Δp|<3%→≥7% with vol z≥2.5 (14d); liq -$50k→≥$250k/1h;",
  "whale <$100k→≥$500k net (Helius hooks); X/Santiment z<2→≥3 + price confirm.",
  "Rule: act only if 2+ independent signals agree.",
  "Alerts→Telegram, dedup mint+signal, 6h cooldown, max 5/day, rest 21:00 WIB digest.",
  "Quiet all z<1.5: 'NO TRADE', log only.",
  "Violent SOL |Δ|≥10%, liq -20% or Pyth conf>1%: hourly recheck, halve size, ban <$1M-liq mints.",
  "Verdict before entry: signal, invalidation, size—or pass.",
].join(" ");

const chars = [...entry].length;
if (chars < 1 || chars > 600) {
  throw new Error(`entry length ${chars} outside 1-600`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote /output/entry.txt (${chars} chars)`);
