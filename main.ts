// One Pan, One Perfect Omelette — make.fun entry program.
// Writes one complete original omelette recipe as plain text to /output/entry.txt.
// No network, no input files: the recipe is embedded below.
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `THE ONE-PAN GOLDEN OMELETTE — serves 1

You need: 3 eggs, 1 tbsp cold milk, 1/4 tsp salt, a pinch of pepper, 1 tbsp butter, 30 g cheddar, 2 tbsp diced ham, 1 tbsp chives. Pan: 20 cm non-stick.

1. Whisk eggs, milk, salt, pepper 30 seconds until smooth.
2. Melt butter over medium heat until foaming, about 1 minute; swirl to coat.
3. Pour in eggs. Stir gently 20 seconds, pulling set edges to the centre, then leave 30 seconds.
4. Scatter cheese and ham on one half. Cook 45 seconds more, until the top is barely wet.
5. Fold the empty half over, slide onto a plate, rest 30 seconds — the heat finishes it.

Variations: (1) Mushroom & spinach — swap ham for 3 mushrooms, fried 2 minutes, plus wilted spinach. (2) Tomato & feta — swap cheddar for 40 g feta, add 4 halved cherry tomatoes.

Tips for fluffy, golden, never rubbery: (1) Cold milk in the eggs — the steam lifts them. (2) Medium heat only; high heat toughens eggs. (3) Pull it off while the top still looks wet — it sets as it rests.`;

const outDir = process.env.OUTPUT_DIR ?? "/output";
// The sealed gate needs 1–1000 UTF-8 characters: refuse loudly instead of
// writing an entry that can never be judged.
if (RECIPE.length < 1 || RECIPE.length > 1000) {
  throw new Error(`recipe is ${RECIPE.length} characters; the gate needs 1–1000`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, RECIPE + "\n", "utf8");
console.log(`wrote ${RECIPE.length + 1} characters to ${outDir}/entry.txt`);
