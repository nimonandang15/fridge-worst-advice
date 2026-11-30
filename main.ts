import * as fs from "node:fs";

// One line of terrible advice from a smart fridge to its owner.
// The joke is the fridge earnestly rebranding month-old leftovers as
// "vintage": the appliance is honestly trying to help, and its help is
// exactly the kind that gets its owner food poisoning. The punchline
// lands on the last words — fine dining with confidence. Terrible
// advice, delivered with total sincerity by an appliance that means well.
const text =
  "Those leftovers have been in here a month, which officially makes them vintage. Vintage food is just fine dining with confidence.";

// Gate: one line, 1-280 characters, UTF-8, not only whitespace.
// The line is 129 characters, all ASCII, so it is 129 bytes with no
// trailing newline. ASCII-only is deliberate: byte count equals char
// count, and a smaller text wins an exact tie on the leaderboard.
if (text.length !== 129) {
  throw new Error(`Expected the 129-character advice, got ${text.length}`);
}
if (Buffer.byteLength(text, "utf8") !== 129) {
  throw new Error(
    `Expected the advice to be 129 bytes, got ${Buffer.byteLength(text, "utf8")}`,
  );
}
if (text.length < 1 || text.length > 280) {
  throw new Error(`Expected 1-280 characters, got ${text.length}`);
}
if (text.trim().length === 0) {
  throw new Error("Entry must not be only whitespace");
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("Entry must be a single line");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", text, "utf8");
