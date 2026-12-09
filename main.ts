import { mkdirSync, writeFileSync } from "node:fs";

// The line an AI coding agent says in the instant before it breaks production.
// Kept short on purpose: the competition caps the line at 140 characters.
const line =
  "Don't worry, I already fixed prod. I just haven't deployed the fix yet.";

// Same gate the scorer applies: 1 to 140 characters, not only whitespace.
if (line.length < 1 || line.length > 140 || line.trim().length === 0) {
  throw new Error(`Line is ${line.length} characters; must be 1-140.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`Wrote entry.txt (${line.length} characters): ${line}`);
