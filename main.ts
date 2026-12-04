// Bitcoin Price Call: One Number, One Case
// make.fun bounty u-azazex-bitcoin-price-call-one-number-one-case-95e06b78
//
// Writes one deterministic BTC/USD forecast (at most 280 characters) to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// No network, no randomness, no clock: every run writes the same bytes,
// so the two grading runs agree byte for byte.
//
// The call, written 4 Dec 2026 after BTC's quantum-scare flush:
// spot ~$51,800, down ~12% in 24h from ~$59,500, intraday low $50,730.
// Call: $54,000 — the 38.2% retracement of the $59,500 -> $50,730 drop
// (50,730 + 0.382 * 8,770 = 54,080, rounded to a clean $54,000).

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "BTC/USD $54,000 at 21:00 WIB, 5 Dec 2026. " +
  "The quantum-scare flush $59,500\u2192$50,730 exhausted forced sellers; " +
  "buyers defend $51,000 and a 38% retracement of the drop lands at $54,080. " +
  "Wrong if $50,700 breaks \u2014 then $48,000 beckons.";

const MAX_CHARS = 280;

function main(): void {
  if (ENTRY.length === 0 || ENTRY.length > MAX_CHARS) {
    throw new Error(`entry is ${ENTRY.length} chars, must be 1-${MAX_CHARS}`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  // The judge's first criterion needs all three: one price, the target
  // hour, and a reason. Fail loudly if an edit ever drops one of them.
  for (const required of ["$54,000", "21:00 WIB", "5 Dec 2026"]) {
    if (!ENTRY.includes(required)) {
      throw new Error(`entry is missing required text: ${required}`);
    }
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  // Only the file inside the output dir is chmodded, never the dir itself.
  chmodSync(outPath, 0o644);

  console.log(`wrote ${outPath} (${ENTRY.length} chars)`);
  console.log(ENTRY);
}

main();
