// HIGHWATER LEDGER — input + loop. Keyboard and mouse, no network.
import { newGame, moveTiles, targets, strike, seaMoves, enemyTurn, unitAt, tileAt, W, H } from './state.js';
import { drawBattle, drawMap, drawCodex, drawLedger, iso, VW, VH } from './render.js';
import { stageShot } from './shots.js';

const canvas = document.getElementById('game');
canvas.width = VW; canvas.height = VH;
const ctx = canvas.getContext('2d');
let g = newGame(1);
let screen = 'battle';
const params = new URLSearchParams(location.search);
if (params.get('shot')){ const s = stageShot(Number(params.get('shot'))); g = s.g; screen = s.screen; }
g.selected = g.units.find(u=>u.side==='keeper').id;

function draw(){
  if (screen==='battle') drawBattle(ctx,g,window.__stage||{});
  else if (screen==='map') drawMap(ctx,g);
  else if (screen==='codex') drawCodex(ctx,g);
  else drawLedger(ctx,g);
}
function pickTile(mx,my){
  let best=null,bd=1e9;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    const p=iso(x,y), d=(p.x-mx)**2+((p.y-tileAt(g,x,y).height*7)-my)**2;
    if(d<bd){bd=d;best={x,y};}
  }
  return bd<4200?best:null;
}
canvas.addEventListener('click',e=>{
  if (screen!=='battle'||g.over) return;
  const r=canvas.getBoundingClientRect();
  const mx=(e.clientX-r.left)*VW/r.width, my=(e.clientY-r.top)*VH/r.height;
  const t=pickTile(mx,my); if(!t) return;
  const clicked=unitAt(g,t.x,t.y);
  const sel=g.units.find(u=>u.id===g.selected);
  if (clicked && clicked.side==='keeper'){ g.selected=clicked.id; draw(); return; }
  if (!sel || sel.acted) return;
  if (clicked && clicked.side==='foe' && targets(g,sel).includes(clicked)){
    strike(g,sel,clicked); sel.acted=true; seaMoves(g); draw(); return;
  }
  const mv=moveTiles(g,sel).find(m=>m.x===t.x&&m.y===t.y);
  if (mv){ sel.x=t.x; sel.y=t.y; g.log.push(`${sel.name} climbs to ${t.x},${t.y}. Then the sea moves.`); seaMoves(g); draw(); }
});
addEventListener('keydown',e=>{
  if (e.code==='Space'){ e.preventDefault();
    if(screen==='battle'&&!g.over){ enemyTurn(g);
      const next=g.units.find(u=>u.side==='keeper'&&u.hp>0); if(next)g.selected=next.id; } }
  else if (e.key==='m') screen='map';
  else if (e.key==='c') screen='codex';
  else if (e.key==='l') screen='ledger';
  else if (e.key==='b') screen='battle';
  else if (e.key==='n'){ g=newGame(Math.min(18,g.mission.n+1)); screen='battle';
    g.selected=g.units.find(u=>u.side==='keeper').id; }
  draw();
});
draw();
