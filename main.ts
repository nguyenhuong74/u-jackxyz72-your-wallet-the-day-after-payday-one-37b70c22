// Your Wallet the Day After Payday: One Honest Line
// Writes exactly one line to /output/entry.txt — the wallet's own voice,
// naming the exact purchases and bill that emptied it the day after payday.
// Deterministic: same bytes on every run. No network, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";

// The line: first-person wallet voice — rich yesterday, emptied by three
// exact charges, now holding receipts instead of money.
const LINE =
  "I was rich yesterday. Then $42 sushi, a $118 electric bill, and your cousin's $100 wedding envelope happened — now I hold receipts, not money.";

const OUT = "/output/entry.txt";

function main(): void {
  // Gate check, mirroring the competition's own gate: 1–200 chars,
  // not only whitespace, single line.
  if (LINE.length < 1 || LINE.length > 200) {
    throw new Error(`line is ${LINE.length} chars, must be 1-200`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("line must be a single line");
  }

  mkdirSync("/output", { recursive: true });
  // No trailing newline: the file is exactly the one line.
  writeFileSync(OUT, LINE, "utf8");
  console.log(`wrote ${LINE.length} chars to ${OUT}`);
}

main();
