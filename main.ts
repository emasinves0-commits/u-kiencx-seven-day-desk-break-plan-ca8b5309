// Seven-Day Desk-Break Plan — entry program for the make.fun bounty.
// Writes the plan text to entry.txt in the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const plan = [
  "Seven-Day Desk-Break Plan (no equipment; pain-free range, stop if it hurts)",
  "Daily 60-sec reset: look 20 feet away 20 sec, then 4 breaths (in 4, out 6). Then 3 min focus (4 min total):",
  "Day 1, 10:30 (stiffness) Neck: chin tuck 5 sec x5; ear-to-shoulder 15 sec/side; shoulder rolls x8 each way; shrug-and-drop x6.",
  "Day 2, 11:00 (glare peak) Eyes: palming 30 sec; near-far focus shifts x8; slow blinks x10; eye circles x4 each way.",
  "Day 3, 14:00 (post-lunch slump) Posture: blade squeezes 5 sec x8; chest opener 20 sec x2; seated cat-cow x6; sit tall 30 sec.",
  "Day 4, 10:30 Back: seated twist 15 sec/side; side bend 15 sec/side; forward fold 20 sec; march in place 30 sec.",
  "Day 5, 15:00 (typing fatigue) Wrists: prayer stretch 15 sec; reverse prayer 15 sec; wrist circles x8; finger spreads x10.",
  "Day 6, 11:30 Legs: figure-four 20 sec/side; calf raises x12; ankle circles x8; walk 1min.",
  "Day 7, 14:30 Circuit (5 min): chin tuck x5; chest opener 20 sec; twist 15 sec/side; wrist circles x8; 2 min box breathing.",
].join("\n");

// The bounty gate accepts UTF-8 text of 1-1000 characters; refuse to
// write anything outside that so a bad plan fails here, not at grading.
// Keep a one-character safety margin under the 1000-character gate.
const length = [...plan].length;
if (length === 0 || length > 999) {
  throw new Error(`invalid entry: ${length} chars`);
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), plan, "utf8");
