[![make.fun](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600.svg)](https://make.fun/c/best-turn-based-tactics-game-20261213-1600)
[![rank](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/durov001/best-turn-based-tactics-game-20261213-1600/rank.svg)](https://make.fun/c/best-turn-based-tactics-game-20261213-1600)
[![reward](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/durov001/best-turn-based-tactics-game-20261213-1600/reward.svg)](https://make.fun/c/best-turn-based-tactics-game-20261213-1600)

# HIGHWATER LEDGER — you move, then the sea moves: push beasts in, climb before your tile sinks. 18 missions, 9 keeper classes, 14 tide-beast kinds, 36 skills, 8 terrains, 6 bell-bosses

**YOU MOVE. THEN THE SEA MOVES.** A turn-based tactics game on a drowning
lighthouse shore. After every single unit acts, the tide clock ticks: water
rises, low tiles sink on a readable countdown (`SINKS IN 1`), and anything
standing in the flood drowns for 3. Every strike is a fork — **BANK THE
SHORE** (hold dry stone, +2 armor, strike 7, drown 0) or **RIDE THE TIDE**
(strike from the flood for double, 14, then drown −3). Melee strikes push:
shove a beast into deep water for +9 and watch the current take it.

## How to play

Open `game/index.html` in desktop Chrome. Click a keeper, click a gold tile
to move, click a red-named beast in range to strike and push. Space ends
the round and the beasts take their turn — the sea moves after each of
them, too. Keys: `M` campaign chart, `C` keeper codex, `L` tide ledger,
`B` back to battle, `N` next mission.

1. **MOVE** — gold tiles are this keeper's range.
2. **STRIKE** — red names are in weapon range.
3. **PUSH INTO TIDE** — melee shoves one tile; deep water pays +9.
4. **CLIMB BEFORE IT RISES** — every tile shows its sinking countdown.

## Content (all real, in `game/src/data.js`)

18 missions on a winding campaign chart, 9 keeper classes with distinct
skills, 14 tide-beast kinds, 36 skills, 8 terrains (dry stone, wet sand,
shallows, deep water, reef teeth, lamp rock, wreck deck, bell post),
6 bell-bosses, 63 tiles a map, turn-order ledger, enemy AI that hunts the
nearest keeper, win/lose states, and a mission ledger that records what
the sea collected.

## Build

`main.ts` (Node 22) builds the deterministic make.fun dossier from `game/`,
`screenshots/` and `shots.json` via the vendored `vendor/makefun-game.ts`.
Screenshots are real renders of the game's own code, staged from live
state with `?shot=1..4`.
