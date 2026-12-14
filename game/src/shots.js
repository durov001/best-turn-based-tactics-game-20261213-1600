// Deterministic screenshot staging from real game state (no mock-ups).
import { newGame, strike } from './state.js';
export function stageShot(n){
  const g = newGame(n===4 ? 3 : 1);
  // Advance the tide so sinking countdowns and flooded tiles read in frame.
  g.tide = 3; g.tideClock = 6; g.round = 4; g.oil = 9;
  const keepers = g.units.filter(u=>u.side==='keeper');
  const foes = g.units.filter(u=>u.side==='foe');
  // Stage a peak moment: warden mid-push, a beast tilting into deep water,
  // harpooner riding the shallows, chart keeper on a tile that sinks in 1.
  const spots = [[3,3],[1,4],[4,1],[5,5],[2,2]];
  keepers.forEach((u,i)=>{ u.x=spots[i][0]; u.y=spots[i][1]; });
  const foeSpots = [[4,3],[7,1],[7,4],[8,3],[6,0],[8,5],[5,6],[8,2]];
  foes.forEach((u,i)=>{ const s=foeSpots[i%foeSpots.length]; u.x=s[0]; u.y=s[1]; });
  keepers[0].hp = 19; keepers[3].hp = 14;
  if (foes[0]) foes[0].hp = Math.max(3, foes[0].hp - 9);
  g.kills = 2; g.pushes = 3; g.score = 1240;
  g.log.push('Maren shoves the Ledger Crab into deep water +9. Then the sea moves.');
  g.selected = keepers[0].id;
  if (typeof window !== 'undefined')
    window.__stage = { hero: keepers[0].id, tilt: foes[0] ? foes[0].id : null };
  if (n===2) return { g, screen:'map' };
  if (n===3) return { g, screen:'codex' };
  if (n===4){ g.over='won'; return { g, screen:'ledger' }; }
  return { g, screen:'battle' };
}
