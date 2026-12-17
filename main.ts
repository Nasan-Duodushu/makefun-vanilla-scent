// Luxury Vanilla Coffee Room Scent — kitchen ingredients only,
// room scent only, no skin use, no flammable solvents.
// Revised: extract goes in last so the vanilla top note survives.
import { mkdirSync, writeFileSync } from "node:fs";

const recipe = [
  "VANILLA-COFFEE ROOM SIMMER — quiet-luxury scent for one room",
  "Ingredients: 500ml water, 20g whole coffee beans lightly crushed,",
  "1 vanilla pod split lengthwise (or 5ml vanilla extract), 2g ground",
  "cinnamon, 1 strip of orange peel (about 5g), 1g salt.",
  "1. Put everything except the extract in a small pan; bring to the",
  "gentlest simmer, never a rolling boil.",
  "2. Simmer uncovered 20 minutes, topping up with 100ml hot water if",
  "it drops below half. Add extract only in the last 2 minutes.",
  "3. Pour into a heatproof bowl and set it where air moves; refresh",
  "with hot water once, then discard after 4 hours.",
  "Scent: warm espresso softened by vanilla cream, a whisper of",
  "cinnamon and orange — like a hotel lobby that bakes.",
  "Room scent only; do not apply to skin or leave simmering unattended.",
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(recipe.length, recipe.split("\n").length);
