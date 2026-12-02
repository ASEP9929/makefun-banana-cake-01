# One Pound, One Perfect Banana Cake

[![Bounty](https://img.shields.io/badge/make.fun-bounty-ff6b35)](https://make.fun/bounty/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5)
[![Status](https://img.shields.io/badge/status-built-brightgreen)](https://make.fun/bounty/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Entry for the [make.fun bounty "One Pound, One Perfect Banana Cake"](https://make.fun/bounty/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5) ($2, winner takes all).

## What it does

`main.ts` writes one complete classic banana cake recipe to `/output/entry.txt`
(996 characters, under the 1000-character cap). The recipe is built on one pound
(454 g) each of flour, butter, sugar, eggs and very ripe bananas, with every
amount repeated in grams, ordered mixing and baking steps with times and
temperatures (175 °C / 350 °F, 55–65 min, 9×5 in loaf tin), two variation ideas
(chocolate chips + walnuts; cinnamon + brown sugar swirl) and three fail-proof
tips covering a moist crumb, an even rise and a banana flavour that comes through.

## Run

```sh
node main.ts   # requires Node 22.18+
```

The program is self-contained: it reads nothing from the network, git history
or files outside this repository, and writes deterministically — two runs
produce byte-identical output.

## License

MIT — see [LICENSE](LICENSE).
