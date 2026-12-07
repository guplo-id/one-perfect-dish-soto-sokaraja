// SOTO SOKARAJA — Banyumas peanut-sweet chicken soup.
// Entry for make.fun's "One Perfect Dish: The Indonesian Recipe
// Bounty". The program is deterministic: every run writes the same
// recipe text to entry.txt in the output directory
// (MAKEFUN_OUTPUT_DIR when set, else /output). The text is 1-1000 chars.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `SOTO SOKARAJA — Banyumas peanut-sweet chicken soup, 4 bowls.
Cloudy-gold peanut broth, just sweet enough that the fried shallots stay crisp.
BROTH: 1 chicken (1.2 kg), 2 L water, 3 bay leaves, 2 stalks lemongrass, 3 cm galangal, 1 tbsp palm sugar, 100 g fried peanuts (ground fine), salt.
PASTE (blend): 6 shallots, 4 garlic, 3 cm turmeric, 2 cm ginger, 4 candlenuts, 1 tsp coriander, 1/2 tsp white pepper.
TO SERVE: ketupat, bean sprouts, fried shallots, celery, sambal, kecap manis, lime.
1) Simmer chicken with bay, lemongrass and galangal, 35 min on medium heat, until tender; lift out and shred.
2) Fry paste in 3 tbsp oil on medium-low, 5 min, until fragrant and darkened; stir in.
3) Whisk in peanut and palm sugar; simmer 10 min until cloudy gold and spoon-coating; salt to taste.
4) Ladle over ketupat and sprouts; top with chicken, fried shallots and celery. Sambal, kecap and lime on the side.
Eat it hot: nutty, gently sweet, lime cutting through — Banyumas in a bowl.`;

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const path = join(outDir, "entry.txt");
  writeFileSync(path, RECIPE, { encoding: "utf-8" });
  console.log(`wrote ${RECIPE.length} chars to ${path}`);
}

main();
