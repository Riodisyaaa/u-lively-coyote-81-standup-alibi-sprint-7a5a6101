// Standup Alibi Sprint — writes the entry text to /output/entry.txt.
// Deterministic: no network, no randomness, no reads outside this repo;
// the same bytes are written on every run.
import { mkdirSync, writeFileSync } from "node:fs";

// One-sentence excuse for missing the morning standup: the smart speaker
// took "stand up" literally and has been attending the meeting for me.
const ENTRY =
  "Sorry I missed standup — my smart speaker heard 'stand up' as a command, stood up for me, and has been updating the team on my behalf for twenty minutes.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${Buffer.byteLength(ENTRY, "utf8")} bytes to /output/entry.txt`);
