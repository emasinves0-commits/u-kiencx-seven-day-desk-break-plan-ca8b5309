import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const plan: string[] = [
  "7-Day Desk Breaks 4min/day, no kit. Seated; stand=hold desk. Stop if pain/dizzy/tingles. Breaths in4/out6.",
  "Mon 10:00 stiffness, neck: chin tucks 5s x5, ear to shoulder no pulling 15s/side, shrug-and-drop x6, far gaze 20s, breaths x5 =2:35",
  "Tue 11:00 glare, shoulders: shoulder rolls back 8x3s, palms over closed eyes 30s, eye circles 4x2s/way, squeeze blades 6x5s, breaths x5 =2:45",
  "Wed 14:00 slump: cat-cow (round/arch) 6x6s, seated twist, hips still, 15s/side, gaze 20s, breaths x5 =2:35",
  "Thu 15:00 wrists: prayer stretch 15s, reverse prayer (backs of hands together) 15s, wrist circles 8x2s/way, blinks 10x2s, sit tall 30s, breaths x4 =2:50",
  "Fri 10:30 legs: seated march 30s, stand (hold desk) calf raises 10x3s, ankle circles 8x2s, gaze 20s, stand tall 30s, breaths x4 =3:05",
  "Sat 11:00 chest opener 20s x2, ear to shoulder 20s/side, near-far gaze 5x5s, squeeze blades 8x5s, breaths x6 =3:40",
  "Sun 16:00 shutdown: chin tucks 5s x5, twist 15s/side, gaze 20s, sit tall 30s, breaths x8, set Mon alarm =3:20",
];

const MAX_CHARS = 999;

function assertWithinLimit(text: string): void {
  if (text.length > MAX_CHARS) {
    throw new Error(`entry too long: ${text.length} chars (max ${MAX_CHARS})`);
  }
}

const text = plan.join("\n");
assertWithinLimit(text);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text);
