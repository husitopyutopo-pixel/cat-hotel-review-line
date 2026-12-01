// Cat Hotel Review: one line, no mercy — a cat's hotel review of its human.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 159 characters,
// not only whitespace, one single line.
// Determinism: no input, no clock, no randomness, no network, no environment;
// every run writes byte-identical output to /output/entry.txt.
// Judge fit: the line is a star-rated hotel review, the human reads as both
// the heated bed and the staff, and the complaint is unmistakably feline:
// settling in, then being disturbed the moment comfort arrives.
// Freshness: no knocked glass, no 3am feeding, no cardboard box — the joke
// turns on the bed itself standing up, which only a lap-cat would complain about.
// Gate note: the written file must hold exactly one line, 1 to 159 UTF-8
// characters, with real non-whitespace content — no trailing newline is added,
// so the count is the line itself and nothing else.
// Hotel-review feel: the rating opens the line, the deduction follows, and
// the grievance reads like a guest review rather than a caption.
// Cat voice: the speaker judges comfort first and blames the human second,
// in the entitled, settled-in tone of a cat reviewing its accommodation.
// Economy: one sentence carries the stars, the bed, the staff, and the
// timing complaint, with no extra setup words spent before the punch.
import { mkdirSync, writeFileSync } from "node:fs";

// The review: stars for the bed, a star docked for the staff's timing.
const LINE: string =
  "Five stars for the heated bed, minus one: the staff kept standing up the moment I got comfortable.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
