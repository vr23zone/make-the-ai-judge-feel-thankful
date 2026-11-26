import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Thank you for reading to the end. Most eyes skim; yours stayed. " +
  "You gave these words the one thing every writer quietly begs for and " +
  "almost never gets: a reader who actually finishes. " +
  "Somewhere in there, I hope one line slowed you down the way a good " +
  "sentence slows a walk — not because it had to, but because it was " +
  "worth standing still for. That is the whole gift. Thank you for " +
  "standing still with me.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
