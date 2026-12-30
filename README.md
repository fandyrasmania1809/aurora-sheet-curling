# Aurora Sheet Curling

An original, complete curling game that plays offline in a desktop browser from static files.

## Play

Open `game/index.html` in a desktop browser. No network connection or build step is needed to play.

- Aim with the mouse or `A` / `D`
- Set power with the slider or `W` / `S`
- Set curl with the curl buttons or `Q` / `E`
- Throw with the button or `Enter`
- Hold `Space`, the sweep button, or press on the ice to sweep your stone

The match lasts four ends, with four stones per team in each end. The team whose stone is closest to the button scores one point for each of its stones closer than the opponent's best stone. The hammer goes to the team that did not score.

## Build output

With Node.js 22.18 or later:

```sh
node main.ts
```

This copies the playable static game, and screenshots when present, to `out/` or to `MAKEFUN_OUTPUT_DIR` when that environment variable is set.
