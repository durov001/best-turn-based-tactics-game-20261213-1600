// SHELLMARK illustration: curved, gradient-shaded figures on an isometric
// battlefield. No flat boxes or circles as final art — every soldier is a
// layered silhouette (coat, helmet, rifle, pack) with soft shadows.

export const INK = '#26324a';
export const CREAM = '#f7efdb';
export const RED = '#b23a2e';
export const GOLD = '#c9962e';

export function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function panel(ctx, x, y, w, h) {
  ctx.save();
  ctx.shadowColor = 'rgba(20,28,44,.35)';
  ctx.shadowBlur = 10; ctx.shadowOffsetY = 4;
  const grad = ctx.createLinearGradient(x, y, x, y + h);
  grad.addColorStop(0, '#fbf4e2'); grad.addColorStop(1, '#f1e3c2');
  ctx.fillStyle = grad;
  rr(ctx, x, y, w, h, 14); ctx.fill();
  ctx.restore();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.5;
  rr(ctx, x, y, w, h, 14); ctx.stroke();
  ctx.strokeStyle = 'rgba(38,50,74,.35)'; ctx.lineWidth = 1;
  rr(ctx, x + 5, y + 5, w - 10, h - 10, 10); ctx.stroke();
}

export function text(ctx, s, x, y, size, colour = INK, weight = 700,
  align = 'left', font = 'Georgia, "Times New Roman", serif') {
  ctx.fillStyle = colour;
  ctx.font = `${weight} ${size}px ${font}`;
  ctx.textAlign = align; ctx.textBaseline = 'alphabetic';
  ctx.fillText(s, x, y);
}

export function pill(ctx, cx, cy, s, fill, colour = '#fff8ea', size = 13) {
  ctx.font = `800 ${size}px Georgia, serif`;
  const w = ctx.measureText(s).width + 22;
  ctx.save();
  ctx.shadowColor = 'rgba(20,28,44,.35)'; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2;
  ctx.fillStyle = fill;
  rr(ctx, cx - w / 2, cy - size - 5, w, size + 11, (size + 11) / 2); ctx.fill();
  ctx.restore();
  ctx.strokeStyle = 'rgba(38,50,74,.6)'; ctx.lineWidth = 1.2;
  rr(ctx, cx - w / 2, cy - size - 5, w, size + 11, (size + 11) / 2); ctx.stroke();
  text(ctx, s, cx, cy, size, colour, 800, 'center');
  return w;
}

function shade(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255]
    .map((v) => Math.max(0, Math.min(255, Math.round(v * f))));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
}

// A soldier standing at (x, y) = ground point, `h` px tall, facing dir
// (+1 right, -1 left). coat = uniform colour; foe adds spiked helmet,
// dark greatcoat and a red sash. hero adds a peaked cap and gold braid.
export function soldier(ctx, x, y, h, coat, dir = 1, opts = {}) {
  const u = h / 100; // unit
  ctx.save();
  ctx.translate(x, y);
  // soft ground shadow
  const sh = ctx.createRadialGradient(0, 0, 2, 0, 0, 30 * u);
  sh.addColorStop(0, 'rgba(24,30,20,.45)'); sh.addColorStop(1, 'rgba(24,30,20,0)');
  ctx.fillStyle = sh;
  ctx.beginPath(); ctx.ellipse(0, 1 * u, 30 * u, 8 * u, 0, 0, Math.PI * 2); ctx.fill();
  ctx.scale(dir, 1);

  // legs + boots, mid-stride
  ctx.strokeStyle = shade(coat, 0.55); ctx.lineCap = 'round';
  ctx.lineWidth = 9 * u;
  ctx.beginPath(); ctx.moveTo(-4 * u, -34 * u);
  ctx.quadraticCurveTo(-11 * u, -16 * u, -13 * u, -2 * u); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(5 * u, -34 * u);
  ctx.quadraticCurveTo(12 * u, -18 * u, 15 * u, -3 * u); ctx.stroke();
  ctx.fillStyle = '#2c2118';
  for (const bx of [-16, 12]) {
    ctx.beginPath();
    ctx.moveTo(bx * u, -4 * u); ctx.lineTo((bx + 11) * u, -4 * u);
    ctx.quadraticCurveTo((bx + 13) * u, 0, (bx + 9) * u, 0);
    ctx.lineTo(bx * u, 0); ctx.closePath(); ctx.fill();
  }

  // greatcoat: flared curved silhouette with gradient + fold lines
  const cg = ctx.createLinearGradient(-20 * u, -80 * u, 22 * u, -20 * u);
  cg.addColorStop(0, shade(coat, 1.25)); cg.addColorStop(0.55, coat);
  cg.addColorStop(1, shade(coat, 0.6));
  ctx.fillStyle = cg;
  ctx.beginPath();
  ctx.moveTo(-13 * u, -78 * u);
  ctx.quadraticCurveTo(-24 * u, -52 * u, -21 * u, -22 * u);
  ctx.quadraticCurveTo(-10 * u, -16 * u, 0, -19 * u);
  ctx.quadraticCurveTo(12 * u, -16 * u, 20 * u, -23 * u);
  ctx.quadraticCurveTo(20 * u, -54 * u, 12 * u, -78 * u);
  ctx.quadraticCurveTo(0, -85 * u, -13 * u, -78 * u);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(20,24,36,.55)'; ctx.lineWidth = 1.4 * u; ctx.stroke();
  ctx.strokeStyle = 'rgba(0,0,0,.22)'; ctx.lineWidth = 1.6 * u;
  for (const fx of [-9, 0, 9]) {
    ctx.beginPath(); ctx.moveTo(fx * u, -62 * u);
    ctx.quadraticCurveTo((fx * 1.5) * u, -40 * u, (fx * 1.7) * u, -22 * u); ctx.stroke();
  }
  // belt + brass buckle
  ctx.fillStyle = '#3a2a1a';
  ctx.fillRect(-15 * u, -56 * u, 31 * u, 6 * u);
  ctx.fillStyle = GOLD; ctx.fillRect(-3 * u, -55 * u, 7 * u, 4.5 * u);
  if (opts.foe) { // red sash across the chest
    ctx.strokeStyle = RED; ctx.lineWidth = 7 * u;
    ctx.beginPath(); ctx.moveTo(-13 * u, -76 * u); ctx.lineTo(14 * u, -54 * u); ctx.stroke();
  }
  if (opts.hero) { // gold braid
    ctx.strokeStyle = '#e8bc55'; ctx.lineWidth = 2.4 * u;
    ctx.beginPath(); ctx.moveTo(-12 * u, -74 * u);
    ctx.quadraticCurveTo(2 * u, -64 * u, 13 * u, -72 * u); ctx.stroke();
  }
  // backpack roll
  ctx.fillStyle = shade(coat, 0.75);
  ctx.beginPath(); ctx.ellipse(-17 * u, -66 * u, 8 * u, 13 * u, 0.25, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(20,24,36,.4)'; ctx.lineWidth = 1.2 * u; ctx.stroke();

  // arms holding a rifle angled up-forward
  ctx.strokeStyle = shade(coat, 0.85); ctx.lineWidth = 8.5 * u;
  ctx.beginPath(); ctx.moveTo(9 * u, -74 * u);
  ctx.quadraticCurveTo(20 * u, -62 * u, 26 * u, -54 * u); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-10 * u, -72 * u);
  ctx.quadraticCurveTo(2 * u, -58 * u, 15 * u, -60 * u); ctx.stroke();
  // rifle: stock, barrel, bayonet
  ctx.strokeStyle = '#5a3d22'; ctx.lineWidth = 4.5 * u;
  ctx.beginPath(); ctx.moveTo(2 * u, -50 * u); ctx.lineTo(30 * u, -66 * u); ctx.stroke();
  ctx.strokeStyle = '#39424f'; ctx.lineWidth = 2.6 * u;
  ctx.beginPath(); ctx.moveTo(28 * u, -65 * u); ctx.lineTo(52 * u, -79 * u); ctx.stroke();
  ctx.strokeStyle = '#c8ccd4'; ctx.lineWidth = 1.8 * u;
  ctx.beginPath(); ctx.moveTo(52 * u, -79 * u); ctx.lineTo(63 * u, -85 * u); ctx.stroke();
  // hands
  ctx.fillStyle = '#e0aa7e';
  for (const [hx, hy] of [[26, -54], [15, -60]]) {
    ctx.beginPath(); ctx.arc(hx * u, hy * u, 4 * u, 0, Math.PI * 2); ctx.fill();
  }

  // head + helmet / cap
  const hg = ctx.createRadialGradient(-3 * u, -92 * u, 2, 0, -88 * u, 14 * u);
  hg.addColorStop(0, '#f2c79b'); hg.addColorStop(1, '#cf9264');
  ctx.fillStyle = hg;
  ctx.beginPath(); ctx.arc(0, -88 * u, 11.5 * u, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#26324a'; // eye + moustache
  ctx.beginPath(); ctx.arc(5.5 * u, -89 * u, 1.5 * u, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#4a3421'; ctx.lineWidth = 2.6 * u;
  ctx.beginPath(); ctx.moveTo(1 * u, -82.5 * u);
  ctx.quadraticCurveTo(6 * u, -80.5 * u, 10 * u, -82.5 * u); ctx.stroke();
  if (opts.hero) {
    ctx.fillStyle = shade(coat, 0.8);
    ctx.beginPath();
    ctx.moveTo(-12 * u, -95 * u);
    ctx.quadraticCurveTo(-6 * u, -109 * u, 6 * u, -107 * u);
    ctx.quadraticCurveTo(14 * u, -104 * u, 13 * u, -95 * u);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#1d2739'; // peak
    ctx.beginPath(); ctx.ellipse(13 * u, -94 * u, 8 * u, 2.6 * u, 0.12, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e8bc55';
    ctx.beginPath(); ctx.arc(2 * u, -101 * u, 2.6 * u, 0, Math.PI * 2); ctx.fill();
  } else {
    const helm = ctx.createLinearGradient(-14 * u, -104 * u, 14 * u, -90 * u);
    helm.addColorStop(0, opts.foe ? '#6b6f78' : '#7d8471');
    helm.addColorStop(1, opts.foe ? '#3c4048' : '#4c5546');
    ctx.fillStyle = helm;
    ctx.beginPath();
    ctx.moveTo(-14 * u, -93 * u);
    ctx.quadraticCurveTo(-13 * u, -107 * u, 0, -108 * u);
    ctx.quadraticCurveTo(13 * u, -107 * u, 14 * u, -93 * u);
    ctx.quadraticCurveTo(16 * u, -89 * u, 10 * u, -88.5 * u);
    ctx.lineTo(-10 * u, -88.5 * u);
    ctx.quadraticCurveTo(-16 * u, -89 * u, -14 * u, -93 * u);
    ctx.closePath(); ctx.fill();
    if (opts.foe) { // pickelhaube spike
      ctx.strokeStyle = '#c8ccd4'; ctx.lineWidth = 3 * u;
      ctx.beginPath(); ctx.moveTo(0, -107 * u); ctx.lineTo(0, -119 * u); ctx.stroke();
      ctx.fillStyle = '#c8ccd4';
      ctx.beginPath(); ctx.arc(0, -120 * u, 2.4 * u, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.restore();
}

// Red artillery mark: target rings + crosshair on a tile centre.
export function targetMark(ctx, x, y, w, pulse = 0) {
  ctx.save();
  ctx.strokeStyle = RED; ctx.lineWidth = 3;
  for (const f of [0.42, 0.27, 0.13]) {
    ctx.beginPath();
    ctx.ellipse(x, y, w * f * (1 + pulse * 0.05), w * f * 0.5, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.lineWidth = 2.5;
  for (const [dx, dy] of [[1, 0.5], [-1, -0.5], [1, -0.5], [-1, 0.5]]) {
    ctx.beginPath();
    ctx.moveTo(x + dx * w * 0.30, y + dy * w * 0.30);
    ctx.lineTo(x + dx * w * 0.52, y + dy * w * 0.52);
    ctx.stroke();
  }
  ctx.fillStyle = RED;
  ctx.beginPath(); ctx.ellipse(x, y, 4, 2.2, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

// Shell burst: fireball petals, smoke plume, flying earth.
export function burst(ctx, x, y, s) {
  ctx.save();
  const smoke = ctx.createRadialGradient(x, y - 46 * s, 4, x, y - 46 * s, 44 * s);
  smoke.addColorStop(0, 'rgba(70,66,62,.85)'); smoke.addColorStop(1, 'rgba(70,66,62,0)');
  ctx.fillStyle = smoke;
  ctx.beginPath(); ctx.ellipse(x, y - 48 * s, 30 * s, 42 * s, 0, 0, Math.PI * 2); ctx.fill();
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2;
    const fx = x + Math.cos(a) * 20 * s, fy = y - 8 * s + Math.sin(a) * 12 * s;
    const fg = ctx.createRadialGradient(fx, fy, 1, fx, fy, 17 * s);
    fg.addColorStop(0, '#ffe9a8'); fg.addColorStop(0.5, '#f08a2e');
    fg.addColorStop(1, 'rgba(178,58,46,0)');
    ctx.fillStyle = fg;
    ctx.beginPath(); ctx.arc(fx, fy, 17 * s, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = '#4a3a28';
  for (let i = 0; i < 14; i++) {
    const a = i * 2.4, r = (16 + (i * 7) % 30) * s;
    ctx.beginPath();
    ctx.arc(x + Math.cos(a) * r, y - 14 * s - Math.abs(Math.sin(a)) * 34 * s,
      2.4 * s, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

// Terrain dressing inside one iso tile centred (x, y), tile width w.
export function terrainArt(ctx, name, x, y, w, seed) {
  const u = w / 100;
  ctx.save();
  const rnd = (n) => ((seed * 37 + n * 53) % 17) / 17 - 0.5;
  if (name === 'Trench' || name === 'Sandbags') {
    for (let i = 0; i < 5; i++) {
      const bx = x - 30 * u + i * 15 * u, by = y + 4 * u + (i % 2) * 5 * u;
      const bg = ctx.createLinearGradient(bx, by - 9 * u, bx, by + 5 * u);
      bg.addColorStop(0, '#c9b183'); bg.addColorStop(1, '#8f7648');
      ctx.fillStyle = bg;
      ctx.beginPath(); ctx.ellipse(bx, by, 10 * u, 6 * u, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(74,58,36,.6)'; ctx.lineWidth = 1; ctx.stroke();
    }
    if (name === 'Trench') {
      ctx.fillStyle = 'rgba(52,40,26,.75)';
      ctx.beginPath(); ctx.ellipse(x, y + 12 * u, 34 * u, 7 * u, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#6b4e2e'; ctx.lineWidth = 3 * u;
      for (let i = -2; i <= 2; i++) {
        ctx.beginPath(); ctx.moveTo(x + i * 15 * u, y - 6 * u);
        ctx.lineTo(x + i * 15 * u, y + 8 * u); ctx.stroke();
      }
    }
  } else if (name === 'Crater') {
    const cg = ctx.createRadialGradient(x, y, 2, x, y, 36 * u);
    cg.addColorStop(0, '#3d2f1f'); cg.addColorStop(0.7, '#6e5c44');
    cg.addColorStop(1, 'rgba(110,92,68,0)');
    ctx.fillStyle = cg;
    ctx.beginPath(); ctx.ellipse(x, y, 36 * u, 16 * u, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(93,127,150,.8)';
    ctx.beginPath(); ctx.ellipse(x - 4 * u, y + 2 * u, 15 * u, 5.5 * u, 0, 0, Math.PI * 2); ctx.fill();
  } else if (name === 'Rubble') {
    for (let i = 0; i < 7; i++) {
      const bx = x + rnd(i) * 56 * u, by = y + rnd(i + 9) * 18 * u;
      ctx.fillStyle = ['#a89a86', '#8d7f6c', '#b8ab94'][i % 3];
      ctx.beginPath();
      ctx.moveTo(bx - 9 * u, by + 5 * u); ctx.lineTo(bx - 3 * u, by - 7 * u);
      ctx.lineTo(bx + 8 * u, by - 4 * u); ctx.lineTo(bx + 10 * u, by + 5 * u);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(60,50,40,.5)'; ctx.lineWidth = 1; ctx.stroke();
    }
    ctx.strokeStyle = '#7a4a38'; ctx.lineWidth = 3.4 * u; // broken beam
    ctx.beginPath(); ctx.moveTo(x - 24 * u, y + 8 * u); ctx.lineTo(x + 18 * u, y - 12 * u); ctx.stroke();
  } else if (name === 'Pine Wood') {
    for (const [tx, ts] of [[-22, 0.8], [4, 1.15], [26, 0.7]]) {
      const bx = x + tx * u, by = y + 8 * u;
      ctx.fillStyle = '#5a4230';
      ctx.fillRect(bx - 2.4 * u * ts, by - 16 * u * ts, 4.8 * u * ts, 16 * u * ts);
      for (let i = 0; i < 3; i++) {
        const wTier = (26 - i * 6) * u * ts, yTier = by - (14 + i * 13) * u * ts;
        const tg = ctx.createLinearGradient(bx - wTier / 2, yTier, bx + wTier / 2, yTier);
        tg.addColorStop(0, '#5d8260'); tg.addColorStop(1, '#33513a');
        ctx.fillStyle = tg;
        ctx.beginPath();
        ctx.moveTo(bx - wTier / 2, yTier);
        ctx.quadraticCurveTo(bx, yTier - 20 * u * ts, bx + wTier / 2, yTier);
        ctx.quadraticCurveTo(bx, yTier + 5 * u * ts, bx - wTier / 2, yTier);
        ctx.closePath(); ctx.fill();
      }
    }
  } else if (name === 'Barbed Wire') {
    ctx.strokeStyle = '#4c463e'; ctx.lineWidth = 2.4 * u;
    for (const px of [-28, 0, 28]) {
      ctx.beginPath(); ctx.moveTo(x + px * u, y + 8 * u);
      ctx.lineTo(x + px * u, y - 14 * u); ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(60,58,54,.9)'; ctx.lineWidth = 1.6 * u;
    for (const wy of [-12, -5, 2]) {
      ctx.beginPath();
      for (let i = 0; i <= 12; i++) {
        const wx = x - 34 * u + i * 5.7 * u;
        const yy = y + wy * u + (i % 2 ? 3.4 : -3.4) * u;
        if (i === 0) ctx.moveTo(wx, yy); else ctx.lineTo(wx, yy);
      }
      ctx.stroke();
    }
  } else if (name === 'High Ground') {
    ctx.strokeStyle = 'rgba(90,84,40,.65)'; ctx.lineWidth = 2 * u;
    for (const f of [0.75, 0.5, 0.26]) {
      ctx.beginPath(); ctx.ellipse(x, y + 3 * u, 42 * u * f, 18 * u * f, 0, Math.PI, Math.PI * 2); ctx.stroke();
    }
    ctx.strokeStyle = '#6b4e2e'; ctx.lineWidth = 2.6 * u;
    ctx.beginPath(); ctx.moveTo(x, y + 2 * u); ctx.lineTo(x, y - 30 * u); ctx.stroke();
    ctx.fillStyle = RED;
    ctx.beginPath();
    ctx.moveTo(x, y - 30 * u); ctx.lineTo(x + 17 * u, y - 25 * u); ctx.lineTo(x, y - 19 * u);
    ctx.closePath(); ctx.fill();
  } else if (name === 'River Ford') {
    ctx.strokeStyle = 'rgba(220,238,248,.85)'; ctx.lineWidth = 2.2 * u;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(x - 30 * u, y - 6 * u + i * 7 * u);
      ctx.quadraticCurveTo(x - 8 * u, y - 11 * u + i * 7 * u, x + 14 * u, y - 6 * u + i * 7 * u);
      ctx.quadraticCurveTo(x + 26 * u, y - 3 * u + i * 7 * u, x + 34 * u, y - 6 * u + i * 7 * u);
      ctx.stroke();
    }
  } else if (name === 'Road') {
    ctx.strokeStyle = 'rgba(120,104,74,.7)'; ctx.lineWidth = 2 * u;
    ctx.setLineDash([6 * u, 6 * u]);
    ctx.beginPath(); ctx.moveTo(x - 36 * u, y + 10 * u); ctx.lineTo(x + 36 * u, y - 10 * u); ctx.stroke();
    ctx.setLineDash([]);
  } else { // Mud Flat — shell holes and puddles
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = 'rgba(70,58,40,.55)';
      ctx.beginPath();
      ctx.ellipse(x + rnd(i + 3) * 50 * u, y + rnd(i + 7) * 16 * u, 11 * u, 4.5 * u, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

// Backdrop: dawn sky, ruined skyline, hills, smoke columns.
export function backdrop(ctx, W, H) {
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, '#7fa3c4'); sky.addColorStop(0.34, '#c8cdb4');
  sky.addColorStop(0.55, '#8a9a68'); sky.addColorStop(1, '#5d6b42');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
  const sun = ctx.createRadialGradient(640, 96, 8, 640, 96, 190);
  sun.addColorStop(0, 'rgba(255,240,200,.95)'); sun.addColorStop(1, 'rgba(255,240,200,0)');
  ctx.fillStyle = sun; ctx.fillRect(420, 0, 440, 300);
  // distant ruined village silhouette
  ctx.fillStyle = 'rgba(74,84,102,.55)';
  const ruins = [[300, 150, 46, 66], [352, 128, 30, 88], [392, 158, 58, 58],
    [820, 142, 40, 74], [868, 118, 26, 98], [902, 156, 52, 60]];
  for (const [x, y, w, h] of ruins) {
    ctx.beginPath();
    ctx.moveTo(x, y + h); ctx.lineTo(x, y + 14);
    ctx.lineTo(x + w * 0.4, y); ctx.lineTo(x + w * 0.62, y + 18);
    ctx.lineTo(x + w, y + 6); ctx.lineTo(x + w, y + h);
    ctx.closePath(); ctx.fill();
  }
  // smoke columns
  for (const sx of [366, 880]) {
    const sg = ctx.createRadialGradient(sx, 70, 4, sx, 70, 66);
    sg.addColorStop(0, 'rgba(80,80,84,.5)'); sg.addColorStop(1, 'rgba(80,80,84,0)');
    ctx.fillStyle = sg;
    ctx.beginPath(); ctx.ellipse(sx, 74, 30, 58, 0.14, 0, Math.PI * 2); ctx.fill();
  }
  // rolling ground shading
  const ground = ctx.createLinearGradient(0, 430, 0, H);
  ground.addColorStop(0, 'rgba(0,0,0,0)'); ground.addColorStop(1, 'rgba(38,46,26,.45)');
  ctx.fillStyle = ground; ctx.fillRect(0, 430, W, H - 430);
}

// Ruined watchtower standing in the left margin.
export function watchtower(ctx, x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const tg = ctx.createLinearGradient(-30, 0, 30, 0);
  tg.addColorStop(0, '#b8a888'); tg.addColorStop(1, '#7d6f56');
  ctx.fillStyle = tg;
  ctx.beginPath();
  ctx.moveTo(-26, 0); ctx.lineTo(-19, -118); ctx.lineTo(-6, -104);
  ctx.lineTo(4, -126); ctx.lineTo(15, -108); ctx.lineTo(24, -118);
  ctx.lineTo(27, 0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(60,50,38,.6)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.strokeStyle = 'rgba(60,50,38,.35)'; ctx.lineWidth = 1.4;
  for (const ly of [-88, -62, -36]) {
    ctx.beginPath(); ctx.moveTo(-23, ly); ctx.lineTo(25, ly - 4); ctx.stroke();
  }
  ctx.fillStyle = '#2e2a24'; // window + door arch
  ctx.beginPath(); ctx.ellipse(2, -84, 7, 11, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-9, 0); ctx.lineTo(-9, -26);
  ctx.quadraticCurveTo(0, -38, 9, -26); ctx.lineTo(9, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#5a4230'; ctx.lineWidth = 4; // snapped beam
  ctx.beginPath(); ctx.moveTo(10, -112); ctx.lineTo(38, -88); ctx.stroke();
  ctx.fillStyle = '#6e4a34'; // broken roof remnant
  ctx.beginPath();
  ctx.moveTo(-22, -112); ctx.lineTo(2, -140); ctx.lineTo(10, -112);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#4a3421'; ctx.lineWidth = 3; // flag pole + banner
  ctx.beginPath(); ctx.moveTo(2, -138); ctx.lineTo(2, -162); ctx.stroke();
  ctx.fillStyle = RED;
  ctx.beginPath();
  ctx.moveTo(2, -162); ctx.quadraticCurveTo(18, -158, 26, -150);
  ctx.quadraticCurveTo(14, -148, 2, -146); ctx.closePath(); ctx.fill();
  ctx.restore();
}

// Bunker with sandbag roof in the right margin.
export function bunker(ctx, x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const bg = ctx.createLinearGradient(0, -52, 0, 6);
  bg.addColorStop(0, '#8d8272'); bg.addColorStop(1, '#5d554a');
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.moveTo(-52, 4); ctx.quadraticCurveTo(-50, -44, -16, -50);
  ctx.lineTo(30, -50); ctx.quadraticCurveTo(54, -42, 54, 4);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(40,36,30,.6)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#221e1a'; // firing slit
  rr(ctx, -30, -36, 58, 9, 4); ctx.fill();
  for (let i = 0; i < 6; i++) { // sandbags on the roof
    const bx = -38 + i * 15, by = -52 + (i % 2) * 3;
    const sg = ctx.createLinearGradient(bx, by - 7, bx, by + 6);
    sg.addColorStop(0, '#c9b183'); sg.addColorStop(1, '#8f7648');
    ctx.fillStyle = sg;
    ctx.beginPath(); ctx.ellipse(bx, by, 10, 6, 0, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}
