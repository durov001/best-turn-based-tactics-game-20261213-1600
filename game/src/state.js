// SHELLMARK battle state and rules.
//
// The twist, mechanically: at the end of every enemy phase the guns paint
// a red mark on the tile under each of your soldiers. When your next turn
// ends, shells land on every marked tile for SHELL_DAMAGE. Move off the
// mark, dig cover to halve it, buy smoke to erase the marks, pay for a
// counter-battery to silence the guns — or hold position and eat it.

import { CLASSES, ENEMIES, TERRAINS, SECTORS, BARRAGES, FORK } from './data.js';

export const COLS = 8, ROWS = 8;
export const SHELL_DAMAGE = 8;
export const LAST_TURN = 28;

const idx = (x, y) => y * COLS + x;
export const inGrid = (x, y) => x >= 0 && y >= 0 && x < COLS && y < ROWS;
export const dist = (a, b) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y);

function makeBoard() {
  // Hand-laid sector: trenches low-left, high ground and wire mid-field,
  // rubble village top-right. Terrain index into TERRAINS.
  const rows = [
    [7, 7, 9, 9, 2, 2, 5, 2],
    [7, 4, 9, 5, 5, 2, 6, 1],
    [8, 4, 4, 6, 3, 5, 1, 0],
    [8, 3, 6, 4, 4, 6, 0, 0],
    [0, 0, 5, 3, 8, 4, 6, 3],
    [0, 1, 5, 8, 8, 3, 4, 7],
    [1, 0, 0, 5, 3, 8, 7, 7],
    [1, 1, 0, 5, 5, 8, 8, 3],
  ];
  return rows.flat();
}
export const terrainAt = (g, x, y) => TERRAINS[g.board[idx(x, y)]];

let nextId = 1;
function soldier(classIdx, x, y, name) {
  const c = CLASSES[classIdx];
  return { id: nextId++, side: 'you', cls: c, name: name || c.name,
    x, y, hp: c.hp, maxHp: c.hp, moved: false, acted: false, dug: false };
}
function foe(enemyIdx, x, y) {
  const e = ENEMIES[enemyIdx];
  return { id: nextId++, side: 'foe', cls: e, name: e.name,
    x, y, hp: e.hp, maxHp: e.hp, moved: false, acted: false, dug: false };
}

export function newGame(turn = 14) {
  nextId = 1;
  const g = {
    turn, gold: 1240, supply: 342, sectorsHeld: 12,
    board: makeBoard(),
    units: [
      soldier(0, 3, 4, 'Captain Vane'), soldier(1, 1, 6, 'Rifleman Odo'),
      soldier(2, 4, 6, 'Grenadier Bric'), soldier(5, 6, 4, 'Scout Wren'),
      soldier(4, 2, 7, 'Medic Hallow'),
    ],
    foes: [
      foe(1, 5, 1), foe(0, 3, 1), foe(3, 6, 2), foe(7, 0, 4), foe(9, 6, 3),
    ],
    marks: [], selectedId: null, view: 'battle', banner: null,
    silenced: 0, smoke: false, over: null, shellsLanded: 0, dodged: 0,
    log: '',
  };
  g.selectedId = g.units[0].id;
  paintMarks(g);
  return g;
}

export const unitAt = (g, x, y) =>
  [...g.units, ...g.foes].find((u) => u.hp > 0 && u.x === x && u.y === y);
export const selected = (g) => g.units.find((u) => u.id === g.selectedId) || null;
export const barrageAt = (turn) => BARRAGES.find((b) => b.turn === turn) || null;
export const nextBarrage = (turn) => BARRAGES.find((b) => b.turn >= turn) || null;

// The guns mark where your soldiers stand. Silenced guns paint nothing.
export function paintMarks(g) {
  g.marks = g.silenced > 0 ? [] :
    g.units.filter((u) => u.hp > 0).map((u) => ({ x: u.x, y: u.y }));
}

export function reachable(g, u) {
  const seen = new Map([[idx(u.x, u.y), 0]]);
  const queue = [[u.x, u.y, 0]];
  while (queue.length) {
    const [x, y, d] = queue.shift();
    if (d >= u.cls.move) continue;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = x + dx, ny = y + dy;
      if (!inGrid(nx, ny) || seen.has(idx(nx, ny))) continue;
      if (unitAt(g, nx, ny)) continue;
      if (terrainAt(g, nx, ny).name === 'Barbed Wire') continue;
      seen.set(idx(nx, ny), d + 1);
      queue.push([nx, ny, d + 1]);
    }
  }
  seen.delete(idx(u.x, u.y));
  return [...seen.keys()].map((i) => ({ x: i % COLS, y: (i / COLS) | 0 }));
}

export function tryMove(g, u, x, y) {
  if (u.moved || g.over) return false;
  if (!reachable(g, u).some((t) => t.x === x && t.y === y)) return false;
  u.x = x; u.y = y; u.moved = true; u.dug = false;
  g.log = `${u.name} advances to ${terrainAt(g, x, y).name.toLowerCase()} — off the mark.`;
  return true;
}

export function tryAttack(g, u, target) {
  if (u.acted || g.over || target.hp <= 0) return false;
  if (dist(u, target) > u.cls.range) return false;
  let dmg = u.cls.strike;
  if (terrainAt(g, u.x, u.y).name === 'High Ground') dmg += 2;
  target.hp -= dmg; u.acted = true;
  if (target.hp <= 0) {
    g.gold += target.cls.bounty || 0;
    g.log = `${u.name} drops the ${target.name} (+${target.cls.bounty}g bounty).`;
  } else {
    g.log = `${u.name} hits ${target.name} for ${dmg} — ${target.hp} HP left.`;
  }
  checkEnd(g);
  return true;
}

export function digCover(g, u) {
  if (!u || u.acted || g.over) return false;
  u.dug = true; u.acted = true;
  g.log = `${u.name} digs in — shell damage halved on this tile.`;
  return true;
}

// The fork. Returns a message; charges gold only when the order is legal.
export function fork(g, which) {
  if (g.over) return 'The battle is decided.';
  const f = FORK[which];
  if (g.gold < f.price) return `Not enough gold: ${f.name} costs ${f.price}g.`;
  g.gold -= f.price;
  if (which === 'counter') {
    g.silenced = 3; g.marks = [];
    g.log = `Counter-battery! Our guns silence theirs for 3 turns (−180g).`;
  } else if (which === 'smoke') {
    g.smoke = true;
    g.log = `Smoke screen up (−45g) — the marks fade, shells will hit mud.`;
  } else {
    g.log = 'Hold position. Gold kept, marks kept — shells land at turn\'s end.';
  }
  return g.log;
}

function enemyPhase(g) {
  for (const f of g.foes) {
    if (f.hp <= 0) continue;
    const targets = g.units.filter((u) => u.hp > 0)
      .sort((a, b) => dist(f, a) - dist(f, b));
    if (!targets.length) break;
    let t = targets[0];
    // Advance until in range, stepping around occupied tiles and wire.
    let steps = f.cls.move;
    while (steps-- > 0 && dist(f, t) > f.cls.range) {
      const options = [[1, 0], [-1, 0], [0, 1], [0, -1]]
        .map(([dx, dy]) => ({ x: f.x + dx, y: f.y + dy }))
        .filter((p) => inGrid(p.x, p.y) && !unitAt(g, p.x, p.y) &&
          terrainAt(g, p.x, p.y).name !== 'Barbed Wire')
        .sort((a, b) => dist(a, t) - dist(b, t));
      if (!options.length || dist(options[0], t) >= dist(f, t)) break;
      f.x = options[0].x; f.y = options[0].y;
    }
    t = g.units.filter((u) => u.hp > 0).sort((a, b) => dist(f, a) - dist(f, b))[0];
    if (t && dist(f, t) <= f.cls.range) {
      let dmg = f.cls.strike;
      const cover = terrainAt(g, t.x, t.y).note.match(/cover -(\d)/);
      if (cover) dmg = Math.max(1, dmg - Number(cover[1]));
      if (t.dug) dmg = Math.max(1, Math.ceil(dmg / 2));
      t.hp -= dmg;
      g.log = `${f.name} fires on ${t.name} for ${dmg}.`;
    }
  }
}

// Shells land on last turn's marks. Returns how many soldiers were hit.
export function shelling(g) {
  if (g.smoke || g.silenced > 0) { g.smoke = false; return 0; }
  let hit = 0;
  for (const m of g.marks) {
    g.shellsLanded++;
    const u = g.units.find((s) => s.hp > 0 && s.x === m.x && s.y === m.y);
    if (u) {
      let dmg = SHELL_DAMAGE;
      const cover = terrainAt(g, u.x, u.y).note.match(/cover -(\d)/);
      if (cover) dmg = Math.max(1, dmg - Number(cover[1]));
      if (u.dug) dmg = Math.max(1, Math.ceil(dmg / 2));
      u.hp -= dmg; hit++;
    } else {
      g.dodged++;
    }
  }
  return hit;
}

function checkEnd(g) {
  if (g.foes.every((f) => f.hp <= 0)) {
    g.over = 'win';
    g.log = `Sector cleared on turn ${g.turn} — ${SECTORS[g.sectorsHeld]} is ours.`;
  } else if (g.units.every((u) => u.hp <= 0)) {
    g.over = 'lose';
    g.log = 'The squad is gone. The guns keep the ridge.';
  } else if (g.turn > LAST_TURN) {
    g.over = g.sectorsHeld >= 12 ? 'win' : 'lose';
    g.log = g.over === 'win'
      ? `Turn ${LAST_TURN} survived — ${g.sectorsHeld}/16 sectors held. The line holds.`
      : 'Turn 28: too little ground left to call it a victory.';
  }
}

export function endTurn(g) {
  if (g.over) return g;
  enemyPhase(g);
  const hit = shelling(g);
  if (hit > 0) g.log = `Shelling: ${hit} soldier${hit > 1 ? 's' : ''} caught on marked tiles.`;
  if (g.silenced > 0) g.silenced--;
  g.turn++;
  for (const u of g.units) { u.moved = false; u.acted = false; }
  const alive = g.units.filter((u) => u.hp > 0);
  if (alive.length && !alive.some((u) => u.id === g.selectedId)) {
    g.selectedId = alive[0].id;
  }
  paintMarks(g);
  checkEnd(g);
  return g;
}
