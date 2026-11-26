// The Worst Pizza Topping — entry builder.
// Assembles one funny sales pitch line for a terrible pizza topping
// and writes it to /output/entry.txt (gate: 1-200 chars, not whitespace).

import { mkdirSync, writeFileSync } from "node:fs";

// Labeled segments of the chosen pitch line.
const SEGMENTS = {
  // Sales-pitch opener: names the pizza and frames the offer.
  opener: "Try our new pizza topping: ",
  // The terrible topping itself, built from three concrete horrors.
  toppingBase: "warm mayonnaise",
  toppingCrunch: "crushed crisps",
  toppingMystery: "yesterday's coffee grounds",
  // Em-dash bridge into the punchline.
  bridge: " — ",
  // The joke's payoff: a surprising turn that sells the awfulness.
  payoff: "crunchy, creamy, and legally still food, if you don't ask too many questions.",
} as const;

// The order the segments are joined in.
const SEGMENT_ORDER: Array<keyof typeof SEGMENTS> = [
  "opener",
  "toppingBase",
  "toppingCrunch",
  "toppingMystery",
  "bridge",
  "payoff",
];

// Joins the three topping horrors into one comma-separated topping list.
function buildTopping(): string {
  const parts = [SEGMENTS.toppingBase, SEGMENTS.toppingCrunch, SEGMENTS.toppingMystery];
  return parts.slice(0, -1).join(", ") + " and " + parts[parts.length - 1];
}

const OUTPUT_PATH = "/output/entry.txt";
const MIN_LENGTH = 1;
const MAX_LENGTH = 200;

// Joins the labeled segments into the final entry line.
function buildEntry(): string {
  return SEGMENT_ORDER.map((key) => {
    if (key === "toppingBase") return buildTopping();
    if (key === "toppingCrunch" || key === "toppingMystery") return "";
    return SEGMENTS[key];
  }).join("");
}

// Checks the gate from RULES: 1-200 characters, not whitespace only,
// and a single line (no newline characters).
function validateLine(line: string): void {
  if (line.length < MIN_LENGTH || line.length > MAX_LENGTH) {
    throw new Error(
      `Entry length ${line.length} is outside the ${MIN_LENGTH}-${MAX_LENGTH} character gate.`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("Entry must not be only whitespace.");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Entry must be a single line.");
  }
  if (line !== line.trim()) {
    throw new Error("Entry must not start or end with whitespace.");
  }
  if (line.includes("  ")) {
    throw new Error("Entry must not contain double spaces.");
  }
}

function main(): void {
  const entry = buildEntry();
  validateLine(entry);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, entry, "utf8");
  console.log(`Wrote ${entry.length} characters to ${OUTPUT_PATH}`);
}

main();
