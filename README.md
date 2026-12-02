# Char Siu & Burnt-Honey Fried Rice

[![make.fun](https://make.fun/badge/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e.svg)](https://make.fun/bounty/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e)
[![rank](https://make.fun/badge/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e/ichwann12/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e/rank.svg)](https://make.fun/bounty/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e/leaderboard)
[![reward](https://make.fun/badge/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e/ichwann12/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e/reward.svg)](https://make.fun/bounty/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e)

An entry for [The Seriously Upgraded Fried Rice Recipe](https://make.fun/bounty/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e) on make.fun.

`main.ts` writes one complete fried rice recipe (991 characters) to `entry.txt`:
char siu pork charred at the wok's edge, honey that burns to toffee, chilli
crisp, pickled greens, egg ribbons, and a pressed crispy rice crust — with
exact amounts for the sauce, protein, vegetables, egg and aromatics, timed
steps with heat levels, two variations, and three tips for grains that stay
separate, smoky and never soggy.

Run it with Node 22+:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

It writes `entry.txt` into `$MAKEFUN_OUTPUT_DIR` (falling back to
`$MAKEFUN_BOT_DIR`, then `/output`) and refuses to write anything outside
the 1–1000 character gate.
