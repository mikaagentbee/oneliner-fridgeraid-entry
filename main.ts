// Fridge Raid Breakfast: The $5 Student Recipe Contest
// Writes one complete 10-minute, high-protein breakfast recipe to
// $MAKEFUN_OUTPUT_DIR/entry.txt (falls back to ./output/entry.txt locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const entry = `FRIDGE-RAID CILBIR ON TOAST

The Turkish-egg trick, but from a student fridge: cool salted yoghurt, soft eggs and spinach piled on toast, with a crunchy oat sprinkle on top. One pan, about 8 minutes, no washing-up pile.

Ingredients (1 serving):
- 2 eggs
- 150g Greek yoghurt
- 1 thick slice of bread
- 1 handful (about 80g) frozen spinach
- 20g oats
- 1 tsp oil, a pinch of salt, a pinch of chilli flakes

Steps:
1. Stir the yoghurt with a pinch of salt and spread it thick on a plate, like a sauce bed.
2. Heat the oil in one pan, tip in the oats and toast for 1 minute until golden, then scoop them onto the plate.
3. In the same pan, cook the frozen spinach for 2 minutes until wilted.
4. Beat the eggs, pour them over the spinach and scramble gently for 2 minutes until just set.
5. Toast the bread, lay it on the yoghurt, pile the eggs and spinach on top, then scatter the crispy oats and chilli flakes over everything.

Protein: about 30g per serving.`;

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  join(dirname(fileURLToPath(import.meta.url)), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`Wrote ${join(outDir, "entry.txt")} (${entry.length} chars)`);
