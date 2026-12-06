// What Your Rice Cooker Has Been Waiting to Say — make.fun entry.
// The voice is the machine's: twenty years of silent, perfect service, no
// thank-you, and one petty revenge the day it gets replaced by an air fryer.
// It sounds like the appliance because it counts the years and keeps score.
// Writes the entry to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `Twenty years I steamed your rice without one thank-you, and the day you buy an air fryer is the day I finally learn to burn it.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one line in the rice cooker's voice, UTF-8.
// Revision: header wording reviewed once more before submission; entry text unchanged.
