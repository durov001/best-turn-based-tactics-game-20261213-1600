[![make.fun](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600.svg)](https://make.fun/c/best-turn-based-tactics-game-20261213-1600)
[![rank](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/durov001/best-turn-based-tactics-game-20261213-1600/rank.svg)](https://make.fun/c/best-turn-based-tactics-game-20261213-1600)
[![reward](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/durov001/best-turn-based-tactics-game-20261213-1600/reward.svg)](https://make.fun/c/best-turn-based-tactics-game-20261213-1600)

# SHELLMARK — every turn, the guns mark where you stand: move, dig in, or pay for smoke. 24 missions, 12 soldier classes, 18 enemy kinds, 48 skills, 16 sectors, 8 barrage bosses

**EVERY TURN, THE GUNS MARK WHERE YOU STAND.** A turn-based tactics game on
the last ridge. Your squad of five holds 16 named sectors against an enemy
company — and their artillery is watching. At the end of every turn the
guns paint a red mark on the tile under each of your soldiers; when your
next turn ends, shells land on every marked tile for 8 damage. Move off
the mark, dig cover to halve it, or pay the fork: **COUNTER-BATTERY**
(180g, silence the guns for 3 turns), **SMOKE SCREEN** (45g, the marks
fade and shells hit empty mud), or **HOLD POSITION** (free — keep your
gold, eat 40 damage). Win by holding 12 of 16 sectors at turn 28 or
clearing the field; lose when the squad is gone.

## How to play

Open `game/index.html` in desktop Chrome. Click a soldier, click a gold
tile to move, click a red-named enemy in range to strike. Space ends the
turn: the enemy advances and fires, then the shells land on last turn's
marks and new marks are painted. Keys: `T` counter-battery, `F` smoke
screen, `L` hold position, `D` dig cover, `M` war ledger, `B` back to
battle, `1`–`5` select soldier, `R` restart.

1. **MOVE** — gold tiles are this soldier's range.
2. **STRIKE** — red names are in weapon range; high ground pays +2.
3. **DODGE THE MARK** — red rings are where the shells land: −8 each.
4. **HOLD THE RIDGE** — 12 sectors at turn 28 wins the war.

## Content (all real, in `game/src/data.js`)

24 missions across 4 fronts, 12 soldier classes with 48 named skills, 18
enemy kinds (grey riflemen to the Tank Mk IV and Colonel Vex), 10 terrains
(trench, sandbags, rubble, crater, high ground, road, barbed wire, pine
wood, mud flat, river ford), 16 named sectors, 8 barrage bosses on a
28-turn calendar (Dawn Guns to the Final Argument), 200 ledger goals,
rival companies on the leaderboard, enemy AI that advances into range and
fires, cover that cuts damage, and win/lose states.

## Build

No build step: plain ES modules and one canvas. `main.ts` copies `game/`
and `screenshots/` to the output directory and writes `dossier.json`.
Screenshots render from real staged game state via `?shot=1..4`.
