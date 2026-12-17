import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One reusable fill-in formula plus one filled example, under 40 words.
// Revision: front-load company, friction and monthly loss so the whole
// subject reads at a glance; five obvious slots, example mirrors exactly.
const entry = [
  "Formula: [Name], [company]'s [friction] leaks ~[amount]/mo — [days]-day fix?",
  "Example: Maya, LoopCart's 3-step checkout leaks ~$18k/mo — 2-day fix?",
].join("\n");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
