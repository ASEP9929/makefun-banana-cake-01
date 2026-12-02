import { mkdirSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";

const entry = `One-Pound Banana Cake

1 lb (454 g) plain flour; 1 lb (454 g) softened butter; 1 lb (454 g) caster sugar; 1 lb (454 g) eggs, beaten; 1 lb (454 g) very ripe bananas, mashed.

Heat the oven to 170°C (325°F). Butter and line a 23 cm round tin.

Cream butter and sugar until pale and fluffy, about 4 minutes. Beat in the eggs a little at a time, then stir in the banana.

Sift in the flour with 2 tsp baking powder and a pinch of salt; fold gently until just combined.

Bake 60-70 minutes until deep golden, a skewer comes out clean and the top springs back. Cool 10 minutes in the tin, then turn out onto a rack.

Variations: fold in 100 g dark chocolate chunks for a chocolate banana cake; or swirl honey and toasted hazelnuts over the top for a sticky nutty crust.

Tips: use bananas freckled all over - the blacker the skin, the deeper the flavour. Stop folding once the flour disappears, so the crumb stays tender and moist. If the top browns early, cover it loosely with foil so it rises evenly.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(
  `chars=${[...entry].length} sha256=${createHash("sha256").update(entry, "utf8").digest("hex")}`,
);
