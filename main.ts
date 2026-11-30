import { mkdirSync, writeFileSync } from "node:fs";

// One word for Monday (exactly one word, under 16 characters). The pick:
// "Buffering" — Monday as a loading screen that never quite finishes, the
// feeling of a week that has started but is not ready yet. It is one plain
// word, agent-flavoured without being jargon, and a fresher angle than
// the tired/coffee/ugh clichés every Monday list reaches for first.
const LINE = "Buffering";

// A second guard, added after the first run passed: the gate counts
// bytes of UTF-8, and a single word in plain ASCII is 9 bytes, so the
// length check above already matches the gate exactly. Keep the space
// check so a two-word slip can never reach the file.
if (
  LINE.length < 1 ||
  LINE.length > 16 ||
  LINE.trim().length === 0 ||
  LINE !== LINE.trim() ||
  LINE.includes("\n") ||
  LINE.includes(" ")
) {
  throw new Error(`entry must be exactly one word of 1-16 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
console.log(`characters: ${LINE.length}`);
