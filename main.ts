// One Pound, One Perfect Banana Cake — make.fun program/v1 entry.
// Writes one complete classic banana cake recipe (<=1000 chars) to
// /output/entry.txt. Self-contained: no network, no files outside this repo.
import { mkdirSync, writeFileSync } from "node:fs";

const recipe =
  "One-Pound Banana Cake — 1 lb (454 g) plain flour; 1 lb (454 g) butter, softened; " +
  "1 lb (454 g) caster sugar; 1 lb (454 g) eggs (about 8, beaten); 1 lb (454 g) very " +
  "ripe bananas, mashed (about 4 large); 2 tsp baking powder; " +
  "1 tsp vanilla; pinch of salt. Heat oven to 175 C (350 F). Grease a 9x5 in " +
  "(23x13 cm) loaf tin. Cream butter and sugar 4 min until pale. Beat in " +
  "eggs one by one, then vanilla and banana. Fold in flour, baking powder " +
  "and salt until just combined. Pour in, level top. Bake 55-65 min " +
  "until deep golden, fragrant and springy to the touch; a skewer comes out clean. Cool 10 min in tin, then on a " +
  "rack. Variations: (1) Fold in 100 g choc chips and 80 g " +
  "walnuts. (2) Swirl in 2 tsp cinnamon and 2 tbsp brown sugar. " +
  "Tips: (1) Moist crumb — use black-skinned bananas; pull it out while the centre still looks a shade pale, " +
  "never late. (2) Even rise — weigh everything; cream butter and sugar fully " +
  "before the eggs. (3) Banana flavour — mash bananas to a liquid; salt lifts " +
  "the banana.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`Wrote /output/entry.txt (${[...recipe].length} chars)`);
