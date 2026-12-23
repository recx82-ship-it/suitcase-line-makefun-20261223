import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The suitcase's grievances in order: sat on to shut, dragged over
// cobblestones, then abandoned unopened by the door — and blamed for a
// trip it never chose. Deadpan, no stage directions, one line.
const line =
  "You sat on me to shut me, dragged me over cobblestones, then left me unopened by the door like the trip was my idea.";

const LIMIT = 160;
if (/[\r\n]/.test(line)) throw new Error("Suitcase gets one line only.");
if (!line.trim()) throw new Error("Line must not be blank.");
if (line !== line.trim()) throw new Error("No padding around the line.");
if (!line.startsWith("You ")) throw new Error("The suitcase accuses its owner directly.");
const out = line + "\n";
if ([...out].length > LIMIT) {
  throw new Error(`Line is ${[...out].length} chars incl. newline; gate is ${LIMIT}.`);
}
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), out, "utf8");
