// game-character-yelp
// A video game character leaves a one-star Yelp review of the player
// who controls them. Deterministic: no input, no network, no randomness.
//
// Entry for make.fun competition:
// "Your Game Character's One-Line Yelp Review of How You Play"
// (u-azazex-your-game-character-s-one-line-yelp-review-d1c01153)
//
// Chosen after scoring twelve local candidates against the brief:
// character-to-player Yelp voice, one concrete habit, a petty tone,
// star rating doing joke work, and no wasted words. The crowded lanes
// (respawn deaths, AFK, elixir hoarding, skipped cutscenes) scored
// lower; Photo Mode during a death fall is fresher, and the closing
// Yelp verdict — would not die for him again — is the twist.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The final line: 157 characters, one line, English, inside the 1-199 gate.
const LINE =
  "★☆☆☆☆ He paused my 200-foot death fall for Photo Mode, fixed the sunset, added a filter. No rescue, but my corpse got 412 likes. Would not die for him again.";

// Validate against the gate before writing anything. Length is counted
// in Unicode code points (the star glyphs ★/☆ are one character each),
// not UTF-16 code units, so the check matches how the gate counts.
function validate(line: string): void {
  const charCount = [...line].length;
  if (charCount < 1 || charCount > 199) {
    throw new Error(`Line length ${charCount} is outside 1-199 characters.`);
  }
  if (line.trim().length === 0) {
    throw new Error("Line must not be only whitespace.");
  }
  if (line !== line.trim()) {
    throw new Error("Line must not have leading or trailing whitespace.");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Line must be a single line.");
  }
  // The Yelp star rating must open the review and carry the verdict.
  if (!/^[★☆]{5} /.test(line)) {
    throw new Error("Line must open with a five-star rating.");
  }
}

function main(): void {
  validate(LINE);

  const outPath = "/output/entry.txt";
  // Create /output if missing; never remove or replace the folder itself.
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, LINE + "\n", "utf8");
}

main();
