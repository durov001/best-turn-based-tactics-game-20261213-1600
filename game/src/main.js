// SHELLMARK entry point: canvas, mouse, keys.
import { newGame, selected, unitAt, tryMove, tryAttack, digCover, fork, endTurn, COLS, ROWS } from './state.js';
import { render, tileCentre, W, H } from './render.js';
import { stagedGame } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const params = new URLSearchParams(location.search);
const shot = Number(params.get('shot') || 0);
let g = shot >= 1 && shot <= 4 ? stagedGame(shot) : newGame(14);
if (!shot) {
  g.log = 'Turn 14 — the guns have marked your squad. Move off the red rings, then strike. Space ends the turn.';
}

function draw() { render(ctx, g); }
draw();

function tileAt(px, py) {
  let best = null, bestD = 1e9;
  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      const { cx, cy } = tileCentre(x, y);
      const d = ((px - cx) / 52) ** 2 + ((py - cy) / 26) ** 2;
      if (d < bestD) { bestD = d; best = { x, y }; }
    }
  }
  return bestD <= 1.6 ? best : null;
}

canvas.addEventListener('click', (ev) => {
  const rect = canvas.getBoundingClientRect();
  const px = (ev.clientX - rect.left) * (W / rect.width);
  const py = (ev.clientY - rect.top) * (H / rect.height);
  const hit = (g._hits || []).find((h) =>
    px >= h.x && px <= h.x + h.w && py >= h.y && py <= h.y + h.h);
  if (hit) { act(hit.action); return; }
  if (g.view !== 'battle' && g.view !== 'shelling') return;
  const t = tileAt(px, py);
  if (!t) return;
  const u = unitAt(g, t.x, t.y);
  const sel = selected(g);
  if (u && u.side === 'you') {
    g.selectedId = u.id;
    g.log = `${u.name} — move ${u.cls.move}, strike ${u.cls.strike}, range ${u.cls.range}. Gold tiles are in reach.`;
  } else if (u && u.side === 'foe' && sel) {
    if (!tryAttack(g, sel, u)) {
      g.log = `${u.name} is out of ${sel.name}'s range (${sel.cls.range}). Move closer first.`;
    }
  } else if (sel) {
    if (!tryMove(g, sel, t.x, t.y)) {
      g.log = sel.moved ? `${sel.name} has already moved this turn.`
        : 'That tile is out of reach, blocked, or wired.';
    }
  }
  draw();
});

function act(action) {
  if (action === 'end') { endTurn(g); g.view = 'battle'; g.bursts = null; }
  else if (action === 'ledger') g.view = g.view === 'ledger' ? 'battle' : 'ledger';
  else if (action.startsWith('fork:')) { fork(g, action.slice(5)); g.view = 'battle'; }
  draw();
}

window.addEventListener('keydown', (ev) => {
  const k = ev.key.toLowerCase();
  if (k === ' ') { ev.preventDefault(); act('end'); }
  else if (k === 't') act('fork:counter');
  else if (k === 'f') act('fork:smoke');
  else if (k === 'l') act('fork:hold');
  else if (k === 'm' || k === 'c') act('ledger');
  else if (k === 'b') { g.view = 'battle'; draw(); }
  else if (k === 'd') { digCover(g, selected(g)); draw(); }
  else if (k === 'r') { g = newGame(14); g.log = 'Turn 14 — the guns have marked your squad again.'; draw(); }
  else if (['1', '2', '3', '4', '5'].includes(k)) {
    const u = g.units[Number(k) - 1];
    if (u && u.hp > 0) { g.selectedId = u.id; draw(); }
  }
});
