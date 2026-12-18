# Emberfall Duel

[![make.fun](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000) [![rank](https://make.fun/badge/best-card-game-20261218-0000/newmrd0003-create/best-card-game-20261218-0000/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard) [![reward](https://make.fun/badge/best-card-game-20261218-0000/newmrd0003-create/best-card-game-20261218-0000/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000)

**Emberfall Duel** is an original elemental card duel for desktop Chrome: you, the
Ember Duelist, face the Ash Warden across a burning table. Both heroes start at
**30 life**. Spend growing **energy** (1 → 10, refilled each round) to play
creature and spell cards from a five-element deck — ▲ Ember, ● Tide, ◆ Verdant,
✦ Storm, ⬟ Stone — then send your creatures into battle. Reduce the Warden to
0 life before he does the same to you.

Everything is one static page (`game/index.html`) with inline CSS/JS and
hand-drawn inline-SVG card art: no network, no libraries, no assets to load.
Synthesized WebAudio sound effects, floating damage numbers, attack lunges and
drifting ember particles included.

## How to play

- **Play a card:** click a card in your hand (or press `1`–`7`). The blue gem is
  its energy cost. Creatures land on your board (max 5); damage spells then ask
  for a target, healing spells cast at once.
- **Attack:** a creature is ready the turn after it lands — **RUSH** creatures
  attack immediately. Click a glowing creature, then an enemy creature or the
  Warden himself. Attacker and defender deal their ⚔ attack to each other's
  ♥ health at the same time.
- **GUARD** creatures must be attacked before anything else on their side —
  damage spells are the way past them.
- **Element edge:** ▲ Ember > ◆ Verdant > ● Tide > ▲ Ember, and ✦ Storm >
  ⬟ Stone > ✦ Storm. Attacking a creature your element beats deals **+1 damage**.
- **End turn** with the button or `Space`. You draw 1 card, energy grows by 1,
  and the Ash Warden plays his own hand: he develops big creatures, heals when
  hurt, burns removal on your threats, respects your Guards, takes good trades
  and goes for lethal when he sees it.
- **Score:** 10 per point of damage to the Warden, 25 per creature destroyed,
  plus a victory bonus of 200 + 20 per life remaining.
- Keys: `1`–`7` play card · `Space`/`E` end turn · `Esc` cancel · `H` help ·
  `M` sound · `Enter` start / duel again. Mouse works for everything.

The deck has 20 original cards (two copies each): Cinder Imp, Ashwing Drake,
Magma Golem, Ember Bolt, Sunfall Phoenix, Reef Sprite, Tide Serpent, Wavecaller,
Healing Rain, Thorn Cub, Elder Treant, Vine Lash, Spark Runner, Tempest Roc,
Arc Nova, Pebble Knight, Granite Titan, Crystal Oracle, Gale Wisp and
Basalt Turtle.

## Run it

```sh
node serve.ts          # serves game/ on http://localhost:8080
# or just open game/index.html in Chrome — it works offline from file:// too.
```

Hand-in program (Node 22, standard library only):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This copies `game/` and `screenshots/` to the output directory and writes
`dossier.json` via the vendored make.fun library in `vendor/makefun-game.ts`.

Screenshot scenes are staged deterministically through the game's own state and
renderer with `?shot=title|table|win|loss` (see `shots.json`); normal play is
unaffected, and `?seed=N` fixes the shuffle.

## License

MIT — see [LICENSE](LICENSE).
