// SHELLMARK renderer: paper-ledger panels on every side, isometric battle
// in the middle, thesis on top, counts along the bottom. The cover is the
// game — every number shown comes from state or the content tables.

import {
  INK, CREAM, RED, GOLD, rr, panel, text, pill, soldier, targetMark, burst,
  terrainArt, backdrop, watchtower, bunker,
} from './art.js';
import {
  CLASSES, COUNTS, FORK, MISSIONS, BARRAGES, RIVALS, SECTORS,
} from './data.js';
import {
  COLS, ROWS, SHELL_DAMAGE, LAST_TURN, terrainAt, selected, reachable,
  barrageAt, nextBarrage, dist,
} from './state.js';

export const W = 1280, H = 800;
const TW = 104, TH = 52, OX = 640, OY = 130;
export const tileCentre = (x, y) => ({
  cx: OX + (x - y) * (TW / 2), cy: OY + (x + y + 1) * (TH / 2),
});

function fit(ctx, s, maxW, size, weight = 800) {
  let px = size;
  ctx.font = `${weight} ${px}px Georgia, serif`;
  while (ctx.measureText(s).width > maxW && px > 9) {
    px -= 0.5;
    ctx.font = `${weight} ${px}px Georgia, serif`;
  }
  return px;
}

function diamond(ctx, cx, cy, w, h) {
  ctx.beginPath();
  ctx.moveTo(cx, cy - h / 2); ctx.lineTo(cx + w / 2, cy);
  ctx.lineTo(cx, cy + h / 2); ctx.lineTo(cx - w / 2, cy);
  ctx.closePath();
}

function drawBoard(ctx, g) {
  // board slab edge for depth
  diamond(ctx, OX, OY + (COLS + ROWS) * TH / 4 + 7, (COLS + ROWS) * TW / 2 + 14,
    (COLS + ROWS) * TH / 2 + 14);
  ctx.fillStyle = '#4c4232'; ctx.fill();
  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      const { cx, cy } = tileCentre(x, y);
      const t = terrainAt(g, x, y);
      const grad = ctx.createLinearGradient(cx - TW / 2, cy - TH / 2, cx + TW / 2, cy + TH / 2);
      grad.addColorStop(0, t.colour);
      grad.addColorStop(1, shadeDown(t.colour));
      diamond(ctx, cx, cy, TW - 2, TH - 2);
      ctx.fillStyle = grad; ctx.fill();
      ctx.strokeStyle = 'rgba(46,42,30,.45)'; ctx.lineWidth = 1; ctx.stroke();
      terrainArt(ctx, t.name, cx, cy, TW * 0.92, x * 8 + y + 3);
    }
  }
  // move range for the selected soldier
  const sel = selected(g);
  if (sel && !sel.moved && !g.over && g.view === 'battle') {
    for (const t of reachable(g, sel)) {
      const { cx, cy } = tileCentre(t.x, t.y);
      diamond(ctx, cx, cy, TW - 14, TH - 8);
      ctx.fillStyle = 'rgba(240,192,64,.5)'; ctx.fill();
      ctx.strokeStyle = '#a87c14'; ctx.lineWidth = 2; ctx.stroke();
    }
  }
  // artillery marks — the twist, painted on the ground
  g.marks.forEach((m, i) => {
    const { cx, cy } = tileCentre(m.x, m.y);
    targetMark(ctx, cx, cy + 4, TW * 0.94);
    if (i % 2 === 0) pill(ctx, cx + (i % 4 === 0 ? 48 : -48), cy + 24, `MARKED −${SHELL_DAMAGE}`, RED, '#fff8ea', 11);
  });
  if (g.smoke) {
    ctx.fillStyle = 'rgba(226,228,224,.5)';
    for (const m of g.marks) {
      const { cx, cy } = tileCentre(m.x, m.y);
      ctx.beginPath(); ctx.ellipse(cx, cy - 26, 58, 30, 0, 0, Math.PI * 2); ctx.fill();
    }
  }
}

function shadeDown(hex) {
  const n = parseInt(hex.slice(1), 16);
  const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255]
    .map((v) => Math.round(v * 0.78));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
}

function drawUnits(ctx, g) {
  const all = [
    ...g.foes.filter((f) => f.hp > 0).map((u) => ({ u, foe: true })),
    ...g.units.filter((u) => u.hp > 0).map((u) => ({ u, foe: false })),
  ].sort((a, b) => (a.u.x + a.u.y) - (b.u.x + b.u.y));
  const sel = selected(g);
  for (const { u, foe } of all) {
    const { cx, cy } = tileCentre(u.x, u.y);
    const isSel = sel && u.id === sel.id;
    const hero = !foe && u.cls.name === 'Captain';
    const h = hero ? 148 : foe ? 104 : 112;
    if (isSel) {
      diamond(ctx, cx, cy + 4, TW - 8, TH - 4);
      ctx.strokeStyle = '#f0c040'; ctx.lineWidth = 3.5; ctx.stroke();
    }
    if (foe && sel && !sel.acted && dist(sel, u) <= sel.cls.range) {
      ctx.strokeStyle = RED; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(cx, cy + 4, 40, 19, 0, 0, Math.PI * 2); ctx.stroke();
    }
    soldier(ctx, cx, cy + 6, h, foe ? '#4a4d55' : u.cls.coat, foe ? -1 : 1,
      { foe, hero });
    if (u.dug) pill(ctx, cx - 46, cy - 6, 'DUG IN', '#5d6b42', '#fff8ea', 10);
    const label = isSel
      ? `${u.name.toUpperCase()} · ${u.hp}/${u.maxHp} HP · STRIKE ${u.cls.strike}`
      : `${u.name.toUpperCase()} ${u.hp}HP`;
    pill(ctx, cx, cy - h - 8, label, foe ? RED : isSel ? '#8a5a14' : INK,
      '#fff8ea', isSel ? 14 : 12);
    // hp bar under the label
    const bw = 62, bx = cx - bw / 2, by = cy - h + 2;
    ctx.fillStyle = 'rgba(30,34,44,.75)';
    rr(ctx, bx, by, bw, 6, 3); ctx.fill();
    ctx.fillStyle = u.hp / u.maxHp > 0.4 ? '#7fae4c' : RED;
    rr(ctx, bx + 1, by + 1, (bw - 2) * Math.max(0, u.hp / u.maxHp), 4, 2); ctx.fill();
  }
  if (g.bursts) {
    for (const b of g.bursts) {
      const { cx, cy } = tileCentre(b.x, b.y);
      burst(ctx, cx, cy + 4, 1.15);
    }
  }
}

function leftLedger(ctx, g) {
  panel(ctx, 10, 10, 255, 178);
  text(ctx, 'THE FRONT LEDGER', 26, 36, 14, RED, 800);
  text(ctx, `TURN ${g.turn}`, 24, 78, 40, INK, 800);
  text(ctx, `of ${LAST_TURN}`, 196, 78, 19, '#6b5a3a', 700);
  const nb = nextBarrage(g.turn + 1);
  text(ctx, `${SECTORS[g.sectorsHeld].toUpperCase()} · DAWN ASSAULT`, 26, 100, 13.5, INK, 700);
  for (let i = 0; i < 7; i++) {
    const turn = g.turn - 2 + i;
    const x = 24 + i * 33.5, y = 110;
    const bar = barrageAt(turn);
    ctx.fillStyle = turn === g.turn ? '#f0c040' : bar ? '#e8b4a8' : '#efe6cc';
    rr(ctx, x, y, 30, 40, 6); ctx.fill();
    ctx.strokeStyle = turn === g.turn ? RED : 'rgba(38,50,74,.5)';
    ctx.lineWidth = turn === g.turn ? 2.5 : 1.2;
    rr(ctx, x, y, 30, 40, 6); ctx.stroke();
    text(ctx, String(turn), x + 15, y + 18, 15, INK, 800, 'center');
    text(ctx, bar ? `P${bar.power}` : '·', x + 15, y + 34, 12,
      bar ? RED : '#8a7a5a', 800, 'center');
  }
  const nbLine = nb
    ? `${nb.turn === g.turn + 1 ? 'TOMORROW' : 'NEXT'}: ${nb.name.toUpperCase()} · TURN ${nb.turn}`
    : 'THE GUNS ARE SILENT';
  text(ctx, nbLine, 26, 172, fit(ctx, nbLine, 224, 13), RED, 800);
}

function thesis(ctx) {
  panel(ctx, 285, 10, 710, 108);
  text(ctx, 'SHELLMARK · TURN-BASED TACTICS ON THE LAST RIDGE', 640, 38, 15, RED, 800, 'center');
  text(ctx, 'EVERY TURN, THE GUNS', 640, 73, 42, INK, 800, 'center');
  text(ctx, 'MARK WHERE YOU STAND.', 640, 109, 42, RED, 800, 'center');
}

function warChest(ctx, g) {
  panel(ctx, 1015, 10, 255, 108);
  const cg = ctx.createRadialGradient(1052, 48, 4, 1058, 56, 30);
  cg.addColorStop(0, '#f6d67c'); cg.addColorStop(1, '#b8860f');
  ctx.fillStyle = cg;
  ctx.beginPath(); ctx.arc(1058, 56, 27, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#8a6508'; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.beginPath(); ctx.arc(1058, 56, 20, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(138,101,8,.6)'; ctx.lineWidth = 1.5; ctx.stroke();
  text(ctx, 'g', 1058, 66, 30, '#7a5a06', 800, 'center');
  text(ctx, g.gold.toLocaleString('en-US'), 1096, 72, 44, INK, 800);
  text(ctx, 'GOLD IN THE WAR CHEST', 1098, 92, 12, '#6b5a3a', 700);
  text(ctx, `SECTORS ${g.sectorsHeld}/16 · SUPPLY ${g.supply}`, 1031, 112, 14.5, INK, 800);
}

function forkButtons(ctx, g, x, y, w, big = false) {
  const rows = [
    ['counter', '#3f6b4f'], ['smoke', '#b8860f'], ['hold', RED],
  ];
  const bh = big ? 62 : 40;
  rows.forEach(([key, colour], i) => {
    const f = FORK[key];
    const by = y + i * (bh + (big ? 8 : 6));
    const grad = ctx.createLinearGradient(x, by, x, by + bh);
    grad.addColorStop(0, colour); grad.addColorStop(1, shadeDown(colour.startsWith('#') ? colour : '#b23a2e'));
    ctx.fillStyle = grad;
    rr(ctx, x, by, w, bh, 10); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    rr(ctx, x, by, w, bh, 10); ctx.stroke();
    ctx.fillStyle = CREAM;
    rr(ctx, x + 8, by + bh / 2 - 14, 28, 28, 6); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
    rr(ctx, x + 8, by + bh / 2 - 14, 28, 28, 6); ctx.stroke();
    text(ctx, f.key, x + 22, by + bh / 2 + 7, 18, INK, 800, 'center');
    text(ctx, f.name, x + 46, by + (big ? 26 : 19), big ? 21 : fit(ctx, f.name, w - 108, 15), '#fff8ea', 800);
    text(ctx, f.note, x + 46, by + (big ? 48 : 34), big ? 15 : 11.5, 'rgba(255,248,234,.9)', 600);
    text(ctx, f.price ? `${f.price}g` : 'FREE', x + w - 10, by + (big ? 30 : 22),
      big ? 24 : 16, '#fff8ea', 800, 'right');
    g._hits.push({ x, y: by, w, h: bh, action: 'fork:' + key });
  });
  return y + rows.length * (bh + (big ? 8 : 6));
}

function eventPanel(ctx, g) {
  panel(ctx, 1015, 128, 255, 240);
  const nb = nextBarrage(g.turn + 1) || BARRAGES[BARRAGES.length - 1];
  const when = nb.turn === g.turn + 1 ? 'TOMORROW' : `TURN ${nb.turn}`;
  text(ctx, `⚠ EVENT — AT DAWN ${when === 'TOMORROW' ? 'TOMORROW' : 'ON ' + when}`, 1031, 150, 12.5, RED, 800);
  text(ctx, nb.name.toUpperCase(), 1031, 178, fit(ctx, nb.name.toUpperCase(), 224, 27), RED, 800);
  text(ctx, when, 1031, 204, 25, RED, 800);
  const inbound = g.marks.length * SHELL_DAMAGE;
  text(ctx, `${g.marks.length} marks painted · ${inbound} damage inbound`,
    1031, 222, 13.5, INK, 700);
  forkButtons(ctx, g, 1027, 230, 231);
}

function hirePanel(ctx, g) {
  panel(ctx, 10, 428, 255, 182);
  text(ctx, 'SOLDIERS FOR HIRE · SKILLS', 26, 454, 14, RED, 800);
  CLASSES.slice(0, 5).forEach((c, i) => {
    const y = 480 + i * 24;
    ctx.fillStyle = c.coat;
    ctx.beginPath(); ctx.arc(36, y - 5, 8, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
    text(ctx, c.name, 52, y, 16, INK, 800);
    text(ctx, c.skills[0], 140, y, 12, '#6b5a3a', 600);
    text(ctx, `${c.price}g`, 249, y, 15, '#8a6508', 800, 'right');
  });
  ctx.strokeStyle = 'rgba(38,50,74,.4)'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(26, 592); ctx.lineTo(249, 592); ctx.stroke();
  text(ctx, `${COUNTS.classes} CLASSES · ${COUNTS.skills} SKILLS · PRESS M`, 26, 606, 12.5, INK, 800);
}

function rivalPanel(ctx, g) {
  panel(ctx, 1015, 378, 255, 232);
  text(ctx, 'COMPANY LEADERBOARD', 1031, 402, 14, RED, 800);
  RIVALS.forEach((r, i) => {
    const y = 426 + i * 23;
    if (i === 1) {
      ctx.fillStyle = 'rgba(240,192,64,.45)';
      rr(ctx, 1025, y - 16, 235, 21, 5); ctx.fill();
    }
    const sectors = i === 1 ? g.sectorsHeld : r.sectors;
    const gold = i === 1 ? g.gold : r.gold;
    text(ctx, `${i + 1}. ${r.name}`, 1031, y, fit(ctx, `${i + 1}. ${r.name}`, 138, 14.5, i === 1 ? 800 : 700), i === 1 ? RED : INK, i === 1 ? 800 : 700);
    text(ctx, `${sectors}S · ${gold.toLocaleString('en-US')}g`, 1254, y, 13.5, INK, 700, 'right');
  });
  const sel = selected(g);
  text(ctx, 'SELECTED SOLDIER', 1031, 548, 12.5, RED, 800);
  if (sel) {
    text(ctx, sel.name, 1031, 573, 23, INK, 800);
    text(ctx, `${sel.hp}/${sel.maxHp} HP`, 1254, 573, 16, RED, 800, 'right');
    ctx.fillStyle = 'rgba(30,34,44,.8)';
    rr(ctx, 1031, 579, 223, 7, 3); ctx.fill();
    ctx.fillStyle = '#7fae4c';
    rr(ctx, 1032, 580, 221 * Math.max(0, sel.hp / sel.maxHp), 5, 2); ctx.fill();
    text(ctx, `MOVE ${sel.cls.move} · STRIKE ${sel.cls.strike} · RANGE ${sel.cls.range}`,
      1031, 602, 14, INK, 800);
  }
}

function bottomBars(ctx, g) {
  panel(ctx, 285, 606, 710, 36);
  const steps = [['1 MOVE', INK], ['2 STRIKE', INK], ['3 DODGE THE MARK', RED], ['4 HOLD THE RIDGE', INK]];
  let x = 330;
  steps.forEach(([s, colour], i) => {
    text(ctx, s, x, 630, 19, colour, 800);
    x += ctx.measureText(s).width + 26;
    if (i < 3) { text(ctx, '›', x - 18, 630, 19, '#8a7a5a', 800); }
  });

  panel(ctx, 285, 650, 710, 80);
  const sel = selected(g);
  text(ctx, 'IN HAND:', 305, 678, 13, RED, 800);
  if (sel) {
    text(ctx, `${sel.name} · ${sel.cls.skills[0]}`, 372, 679, 19, INK, 800);
  }
  const buttons = [['SPACE END TURN', 'end', INK, 128], ['T COUNTER', 'fork:counter', null, 96],
    ['F SMOKE', 'fork:smoke', null, 82], ['L HOLD', 'fork:hold', null, 70],
    ['M LEDGER', 'ledger', null, 86]];
  let bx = 640;
  for (const [label, action, fill, bw] of buttons) {
    if (fill) {
      ctx.fillStyle = fill; rr(ctx, bx, 660, bw, 27, 8); ctx.fill();
      text(ctx, label, bx + bw / 2, 679, 13.5, '#fff8ea', 800, 'center');
    } else {
      ctx.fillStyle = '#efe6cc'; rr(ctx, bx, 660, bw, 27, 8); ctx.fill();
      ctx.strokeStyle = INK; ctx.lineWidth = 1.6; rr(ctx, bx, 660, bw, 27, 8); ctx.stroke();
      text(ctx, label, bx + bw / 2, 679, 13.5, INK, 800, 'center');
    }
    g._hits.push({ x: bx, y: 660, w: bw, h: 27, action });
    bx += bw + 7;
  }
  const logSize = fit(ctx, g.log, 668, 15.5, 600);
  text(ctx, g.log, 305, 714, logSize, '#4a4232', 600);
}

function footer(ctx) {
  ctx.fillStyle = '#1d2739'; ctx.fillRect(0, 738, W, 62);
  ctx.fillStyle = GOLD; ctx.fillRect(0, 738, W, 3);
  const counts = `${COUNTS.missions} MISSIONS · ${COUNTS.classes} SOLDIER CLASSES · ` +
    `${COUNTS.enemies} ENEMY KINDS · ${COUNTS.skills} SKILLS · ${COUNTS.terrains} TERRAINS · ` +
    `${COUNTS.sectors} SECTORS · ${COUNTS.barrages} BARRAGE BOSSES · ${COUNTS.goals} GOALS`;
  text(ctx, counts, 640, 768, fit(ctx, counts, 1240, 22), '#f7efdb', 800, 'center');
  const sub = '4 FRONTS × 28 TURNS · WIN: HOLD 12 SECTORS · CLICK SOLDIER → GOLD TILE → RED ENEMY · ' +
    'SPACE = END TURN · T/F/L = THE FORK · M = LEDGER';
  text(ctx, sub, 640, 791, fit(ctx, sub, 1240, 14.5, 700), '#b8c4d8', 700, 'center');
}

function shellingBanner(ctx, g) {
  panel(ctx, 330, 138, 620, 96);
  ctx.strokeStyle = RED; ctx.lineWidth = 4;
  rr(ctx, 330, 138, 620, 96, 14); ctx.stroke();
  text(ctx, g.banner || 'SHELLING: 3 SOLDIERS DOWN', 640, 182, 40, RED, 800, 'center');
  text(ctx, g.bannerSub || '5 shells landed on marked tiles · 24 damage · nobody moved',
    640, 214, 17, INK, 700, 'center');
}

function forkOverlay(ctx, g) {
  ctx.fillStyle = 'rgba(24,30,44,.45)'; ctx.fillRect(0, 0, W, H);
  panel(ctx, 290, 158, 700, 392);
  const nb = nextBarrage(g.turn + 1) || BARRAGES[BARRAGES.length - 1];
  text(ctx, 'THE FORK — CHOOSE YOUR PRICE', 640, 196, 17, RED, 800, 'center');
  text(ctx, `${nb.name.toUpperCase()} AT DAWN`, 640, 238, 42, INK, 800, 'center');
  text(ctx, `${g.marks.length} red marks on your squad · ${g.marks.length * SHELL_DAMAGE} damage ` +
    `inbound · ${g.gold.toLocaleString('en-US')}g in the chest`, 640, 266, 17, '#4a4232', 700, 'center');
  forkButtons(ctx, g, 340, 284, 600, true);
  text(ctx, 'Or move every soldier off his mark — free, if you have the legs.',
    640, 530, 16.5, INK, 700, 'center');
}

function ledgerOverlay(ctx, g) {
  ctx.fillStyle = 'rgba(24,30,44,.45)'; ctx.fillRect(0, 0, W, H);
  panel(ctx, 170, 108, 940, 524);
  text(ctx, 'THE WAR LEDGER — 28 TURNS, 8 BARRAGE BOSSES', 640, 146, 26, INK, 800, 'center');
  for (let i = 0; i < LAST_TURN; i++) {
    const turn = i + 1;
    const x = 206 + (i % 7) * 74, y = 166 + Math.floor(i / 7) * 62;
    const bar = barrageAt(turn);
    ctx.fillStyle = turn === g.turn ? '#f0c040' : bar ? '#e8b4a8' : '#efe6cc';
    rr(ctx, x, y, 66, 54, 8); ctx.fill();
    ctx.strokeStyle = turn === g.turn ? RED : 'rgba(38,50,74,.5)';
    ctx.lineWidth = turn === g.turn ? 3 : 1.2;
    rr(ctx, x, y, 66, 54, 8); ctx.stroke();
    text(ctx, String(turn), x + 33, y + 24, 19, INK, 800, 'center');
    const short = bar ? bar.name.replace(/^The /, '').split(' ')[0].toUpperCase() : '—';
    text(ctx, short, x + 33, y + 44, fit(ctx, short, 54, 11),
      bar ? RED : '#8a7a5a', 800, 'center');
  }
  text(ctx, 'MISSIONS (24)', 206, 442, 16, RED, 800);
  MISSIONS.slice(0, 6).forEach((m, i) => {
    text(ctx, `${m.n}. ${m.name} — turn ${m.turn}, ${m.reward}g, ${m.objective}`,
      206, 466 + i * 22, 14.5, INK, 600);
  });
  text(ctx, 'CODEX', 742, 442, 16, RED, 800);
  const codex = [
    `${COUNTS.classes} soldier classes · ${COUNTS.skills} skills`,
    `${COUNTS.enemies} enemy kinds · ${COUNTS.terrains} terrains`,
    `${COUNTS.sectors} named sectors · ${COUNTS.goals} ledger goals`,
    `${COUNTS.barrages} barrage bosses · ${COUNTS.missions} missions`,
    `shell damage ${SHELL_DAMAGE} · dig cover halves it`,
    'win: hold 12/16 sectors at turn 28',
  ];
  codex.forEach((s, i) => text(ctx, s, 742, 466 + i * 22, 14.5, INK, 600));
  text(ctx, 'PRESS B FOR BATTLE · M FOR LEDGER', 640, 612, 14, '#6b5a3a', 800, 'center');
}

export function render(ctx, g) {
  g._hits = [];
  backdrop(ctx, W, H);
  watchtower(ctx, 138, 428, 1.05);
  bunker(ctx, 1172, 734, 1.0);
  drawBoard(ctx, g);
  drawUnits(ctx, g);
  leftLedger(ctx, g);
  thesis(ctx);
  warChest(ctx, g);
  eventPanel(ctx, g);
  hirePanel(ctx, g);
  rivalPanel(ctx, g);
  bottomBars(ctx, g);
  footer(ctx);
  if (g.view === 'shelling') shellingBanner(ctx, g);
  if (g.view === 'fork') forkOverlay(ctx, g);
  if (g.view === 'ledger') ledgerOverlay(ctx, g);
  if (g.over) {
    panel(ctx, 340, 300, 600, 130);
    text(ctx, g.over === 'win' ? 'THE LINE HOLDS.' : 'THE RIDGE IS LOST.', 640, 358,
      42, g.over === 'win' ? '#3f6b4f' : RED, 800, 'center');
    text(ctx, 'Press R to fight the sector again.', 640, 396, 18, INK, 700, 'center');
  }
}
