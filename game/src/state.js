// HIGHWATER LEDGER — deterministic tactics state.
// Twist: YOU MOVE. THEN THE SEA MOVES. After every unit acts, the tide
// clock ticks one step; tiles sink on a readable countdown, flooded units
// drown for 3, and a strike from the shallows pays double (RIDE THE TIDE)
// while holding dry stone pays +2 armor (BANK THE SHORE).
import { CLASSES, FOES, MISSIONS, TERRAINS, KEEPER_NAMES } from './data.js';

export function rng(seed){ let s = seed >>> 0; return ()=>{ s = (s*1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
export const W = 9, H = 7;
const key = (x,y)=> x + ',' + y;

export function newGame(missionN = 1, seed = 20261214){
  const mission = MISSIONS[missionN - 1];
  const rand = rng(seed + missionN * 977);
  const tiles = [];
  for (let y=0;y<H;y++) for (let x=0;x<W;x++){
    const shore = Math.abs(x - (W-1)/2) + Math.abs(y - (H-1)/2);
    let t = shore < 2.2 ? 'stone' : shore < 3.4 ? 'sand' : shore < 4.6 ? 'shallow' : 'deep';
    const roll = rand();
    if (t==='sand' && roll < .18) t = 'reef';
    if (t==='stone' && roll < .12) t = 'wreck';
    tiles.push({ x, y, terrain:t, height: TERRAINS.find(k=>k.id===t).height });
  }
  const at = (x,y)=> tiles[y*W+x];
  at(4,3).terrain='lamp'; at(4,3).height=3;
  at(2,1).terrain='bell'; at(2,1).height=3;
  at(6,5).terrain='bell'; at(6,5).height=3;
  const units = [];
  const squad = [0,1,3,4,8];
  squad.forEach((ci,i)=>{
    const c = CLASSES[ci];
    units.push({ id:'k'+i, side:'keeper', cls:c.id, name:KEEPER_NAMES[i], kind:c.name,
      x:1+(i%3), y:2+Math.floor(i/3)*2, hp:c.hp, maxHp:c.hp, move:c.move, range:c.range,
      dmg:c.dmg, armor:c.armor, hue:c.hue, acted:false, skill:c.skill });
  });
  for (let i=0;i<mission.foes;i++){
    const f = FOES[Math.floor(rand()*FOES.length)];
    units.push({ id:'f'+i, side:'foe', cls:f.id, name:f.name, kind:f.name,
      x:5+Math.floor(rand()*4), y:Math.floor(rand()*H), hp:f.hp, maxHp:f.hp, move:f.move,
      range:f.range, dmg:f.dmg, armor:0, hue:f.hue, acted:false, skill:'Bite' });
  }
  return { mission, seed, tiles, units, tide: mission.tideStart, tideClock:0,
    round:1, turn:'keeper', selected:null, log:[], over:null, oil:12, score:0, kills:0, pushes:0 };
}
export const tileAt = (g,x,y)=> (x<0||y<0||x>=W||y>=H) ? null : g.tiles[y*W+x];
export const unitAt = (g,x,y)=> g.units.find(u=>u.hp>0 && u.x===x && u.y===y) || null;
// Tide step 0..7; a tile is flooded when tide >= height+2, deep when tide >= height+4.
export const floodLevel = (g,t)=> Math.max(0, g.tide - t.height - 1); // 0 dry,1 shallow,2+ deep
export const sinksIn = (g,t)=> Math.max(0, t.height + 2 - g.tide);     // activations until flooded
export function moveTiles(g,u){
  const seen = new Map([[key(u.x,u.y),0]]); const q=[[u.x,u.y,0]]; const out=[];
  while(q.length){ const [x,y,c]=q.shift();
    for (const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
      const nx=x+dx, ny=y+dy, t=tileAt(g,nx,ny); if(!t) continue;
      const cost = c + (t.terrain==='reef' ? 2 : 1);
      if (cost>u.move || seen.has(key(nx,ny)) || unitAt(g,nx,ny)) continue;
      seen.set(key(nx,ny),cost); q.push([nx,ny,cost]); out.push({x:nx,y:ny,cost});
    } }
  return out;
}
export function targets(g,u){
  return g.units.filter(v=>v.hp>0 && v.side!==u.side &&
    Math.abs(v.x-u.x)+Math.abs(v.y-u.y) <= u.range);
}
function hurt(g,u,amount,why){
  const dealt = Math.max(0, amount);
  u.hp -= dealt;
  g.log.push(`${u.name} takes ${dealt} (${why})${u.hp<=0?' — down!':''}`);
  if (u.hp<=0 && u.side==='foe'){ g.kills++; g.score += 100; }
  return dealt;
}
export function strike(g,u,v){
  const t = tileAt(g,u.x,u.y);
  const riding = floodLevel(g,t) >= 1;
  const raw = riding ? u.dmg*2 : u.dmg;
  const dealt = hurt(g, v, raw - (v.armor||0), riding ? 'RIDE THE TIDE ×2' : 'strike');
  g.score += dealt * 10;
  // Push: melee strikes shove the target one tile away from the attacker.
  if (u.range===1 && v.hp>0){
    const dx = Math.sign(v.x-u.x), dy = Math.sign(v.y-u.y);
    const nx=v.x+dx, ny=v.y+dy, nt=tileAt(g,nx,ny);
    if (nt && !unitAt(g,nx,ny)){
      v.x=nx; v.y=ny; g.pushes++;
      if (floodLevel(g,nt)>=2){ hurt(g,v,9,'pushed into deep water +9'); g.score+=90; }
      else g.log.push(`${v.name} is pushed ${dx?'east/west':'north/south'}`);
    }
  }
  return dealt;
}
// THE SEA MOVES: called after every single unit activation.
export function seaMoves(g){
  g.tideClock++;
  if (g.tideClock % 2 === 0) g.tide = Math.min(7, g.tide + 1);
  for (const u of g.units){
    if (u.hp<=0) continue;
    const lvl = floodLevel(g, tileAt(g,u.x,u.y));
    if (lvl>=1 && u.cls!=='diver') hurt(g,u,3,'drowning −3');
    if (lvl>=2 && u.cls!=='diver') hurt(g,u,3,'deep water −3');
  }
  checkEnd(g);
}
export function checkEnd(g){
  const foes = g.units.filter(u=>u.side==='foe' && u.hp>0).length;
  const keeps = g.units.filter(u=>u.side==='keeper' && u.hp>0).length;
  if (foes===0) g.over='won'; else if (keeps===0) g.over='lost';
}
export function enemyTurn(g){
  for (const u of g.units.filter(u=>u.side==='foe' && u.hp>0)){
    const prey = g.units.filter(v=>v.side==='keeper' && v.hp>0)
      .sort((a,b)=>(Math.abs(a.x-u.x)+Math.abs(a.y-u.y))-(Math.abs(b.x-u.x)+Math.abs(b.y-u.y)))[0];
    if (!prey) break;
    let steps = u.move;
    while (steps-- > 0 && Math.abs(prey.x-u.x)+Math.abs(prey.y-u.y) > u.range){
      const opts = moveTiles(g,{...u,move:1}).sort((a,b)=>
        (Math.abs(prey.x-a.x)+Math.abs(prey.y-a.y))-(Math.abs(prey.x-b.x)+Math.abs(prey.y-b.y)));
      if (!opts.length) break;
      u.x=opts[0].x; u.y=opts[0].y;
    }
    if (Math.abs(prey.x-u.x)+Math.abs(prey.y-u.y) <= u.range){
      const dry = floodLevel(g,tileAt(g,prey.x,prey.y))===0;
      hurt(g, prey, u.dmg - (prey.armor + (dry?2:0)), dry?'BANK THE SHORE +2 armor':'beast strike');
    }
    seaMoves(g);
    if (g.over) return;
  }
  g.round++;
  g.units.forEach(u=>u.acted=false);
  g.oil = Math.max(0, g.oil-1);
}
