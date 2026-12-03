import { mkdirSync, writeFileSync } from "node:fs";

// The microwave's best excuse: it stopped heating the food but keeps spinning.
// One line, one sentence, in the appliance's own voice — deadpan, specific,
// and short enough to repeat out loud in a kitchen.
const entry =
  "I still spin because the plate never complained — the heating element quit, and honestly, I respect its boundaries.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");

console.log(`Wrote ${entry.length} characters to /output/entry.txt`);
console.log(entry);
