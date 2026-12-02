// SPDX-License-Identifier: MIT
// Char Siu & Burnt-Honey Fried Rice — writes the recipe text to entry.txt.
// The recipe is held as an array of lines so each section stays readable;
// the program joins them, checks the gate (1-1000 chars), and writes it out.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINES: string[] = [
  "CHAR SIU & BURNT-HONEY FRIED RICE \u2014 serves 2, 2 cups day-old rice",
  "SAUCE: 1 tbsp soy, 1 tsp dark soy, 1 tbsp oyster sauce, 1 tsp honey, 1 tsp vinegar, 1/2 tsp sesame oil.",
  "PROTEIN: 150 g char siu pork, diced. VEG: 80 g pickled greens, chopped; 60 g peas; 2 spring onions. EGG: 2, beaten, pinch of salt. AROMATICS: 3 garlic cloves, minced; 1 tbsp ginger; 1 tbsp chilli crisp.",
  "1. Wok HIGH till smoking; 1 tbsp oil, 30 sec.",
  "2. Egg in, scramble 20 sec, out.",
  "3. Pork in, 90 sec till charred; garlic, ginger, chilli crisp, 20 sec.",
  "4. Rice in, press flat, 60 sec to crisp, then toss.",
  "5. Sauce round the wok edge, toss 60 sec till grains glisten.",
  "6. Greens, peas, egg in, toss 30 sec. Off heat, spring onions over.",
  "VARIATIONS: (1) Pork \u2192 150 g prawns + lime zest. (2) Veggie: smoked tofu + extra chilli crisp.",
  "TIPS: (1) Day-old rice, fridge-cold \u2014 warm rice steams, clumps. (2) Press flat, don't touch a full minute: that's the smoky crust. (3) Sauce round the hot edge, never on top \u2014 it caramelises.",
];

function outputDir(): string {
  const preferred = process.env.MAKEFUN_OUTPUT_DIR;
  if (preferred && preferred.trim().length > 0) return preferred;
  const botDir = process.env.MAKEFUN_BOT_DIR;
  if (botDir && botDir.trim().length > 0) return botDir;
  return "/output";
}

function main(): void {
  const here = dirname(fileURLToPath(import.meta.url));
  const text = LINES.join("\n");
  if (text.length < 1 || text.length > 1000) {
    throw new Error(`entry length ${text.length} is outside the 1-1000 gate`);
  }
  if (LINES.some((line) => line.trim().length === 0)) {
    throw new Error("entry must not contain a blank line");
  }
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, text, "utf8");
  // Read the file back from the same path we wrote, so a silent short
  // write (or a wrong directory) fails loudly instead of passing quietly.
  const roundTrip = readFileSync(target, "utf8");
  if (roundTrip !== text) {
    throw new Error("entry.txt round-trip mismatch after write");
  }
  console.log(`wrote entry.txt (${text.length} chars) to ${dir} from ${here}`);
}

main();
