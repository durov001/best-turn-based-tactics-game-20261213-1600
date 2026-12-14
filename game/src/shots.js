// Screenshot staging: ?shot=1..4 poses real game state, nothing painted on.
import { newGame } from './state.js';

export function stagedGame(shot) {
  const g = newGame(14);
  if (shot === 2) {
    // Dawn after holding position: the shells landed where the marks were.
    g.turn = 15; g.view = 'shelling';
    g.banner = 'SHELLING: 3 SOLDIERS DOWN';
    g.bannerSub = '5 shells landed on marked tiles · 24 damage · 2 soldiers dodged';
    g.bursts = g.marks.slice(0, 3).map((m) => ({ ...m }));
    g.units[0].hp -= 8; g.units[1].hp -= 8; g.units[2].hp -= 8;
    g.shellsLanded = 5; g.dodged = 2; g.supply -= 40;
    g.log = 'Turn 15 — Widowmaker fired on the marks. Move off the red rings, dig in (D), or buy smoke.';
  } else if (shot === 3) {
    g.view = 'fork';
    g.log = 'The fork: counter-battery 180g, smoke 45g, or hold and eat 40 damage at dawn.';
  } else if (shot === 4) {
    g.view = 'ledger';
    g.log = 'War ledger: 28 turns, 8 barrage bosses, 24 missions. Silence the guns before turn 18.';
  } else {
    g.log = 'Turn 14 — Barrage No. 3 lands tomorrow. Click a soldier, a gold tile, then a red enemy. Space ends the turn.';
  }
  return g;
}
