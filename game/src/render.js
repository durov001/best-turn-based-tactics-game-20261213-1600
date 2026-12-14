// HIGHWATER LEDGER — screens. Cover grammar (rank-1 pattern): top counts
// strip, huge center thesis, label on every entity, bottom ledger panels,
// content-volume strip, tutorial strip. Paper ephemera throughout.
import { CLASSES, FOES, SKILLS, TERRAINS, MISSIONS, BOSSES } from './data.js';
import { W, H, tileAt, floodLevel, sinksIn, moveTiles, targets } from './state.js';
import { INK, CREAM, ACCENT, panel, text, label, sky, lighthouse, isoTile, keeper, beast, hpBar, roundRect } from './art.js';

export const VW = 1280, VH = 800;
const TW = 126, TH = 56, OX = 640, OY = 172;
export const iso = (x,y)=>({ x: OX + (x-y)*TW/2, y: OY + (x+y)*TH/2 });

function topStrip(ctx,g,extra){
  panel(ctx,18,14,VW-36,52);
  text(ctx,'HIGHWATER LEDGER',40,41,26,INK,'left',900);
  text(ctx,extra,1240,41,19,INK,'right',700);
}
function volumeStrip(ctx,y){
  text(ctx,'18 MISSIONS · 9 KEEPER CLASSES · 14 TIDE-BEAST KINDS · 36 SKILLS · 8 TERRAINS · 6 BELL-BOSSES · 63 TILES A MAP · EVERY TILE ON A SINKING CLOCK',
    VW/2,y,14.5,INK,'center',800);
}
export function drawBattle(ctx,g,opts={}){
  sky(ctx,VW,VH);
  const sel = g.units.find(u=>u.id===g.selected);
  const sinkTarget = sel ? iso(sel.x,sel.y) : {x:760,y:430};
  lighthouse(ctx,128,486,1.02,{x:sinkTarget.x,y:sinkTarget.y-10});
  lighthouse(ctx,1188,452,.55,null);
  // board, back to front
  const moves = sel && !sel.acted ? moveTiles(g,sel) : [];
  const moveSet = new Set(moves.map(m=>m.x+','+m.y));
  const tgts = sel && !sel.acted ? targets(g,sel) : [];
  const tgtSet = new Set(tgts.map(t=>t.id));
  for (let s=0;s<W+H-1;s++) for (let x=0;x<W;x++){
    const y=s-x; if (y<0||y>=H) continue;
    const t=tileAt(g,x,y), p=iso(x,y), fl=floodLevel(g,t);
    isoTile(ctx,p.x,p.y,TW,TH,t,fl, moveSet.has(x+','+y)?'rgba(255,209,102,.95)':null);
    const si=sinksIn(g,t);
    if (fl===0 && si<=2 && (x+y)%2===0)
      label(ctx,`SINKS IN ${si}`,p.x,p.y-t.height*7+16,'#b03a2e');
    else if (fl>=2 && (x+y)%3===0)
      label(ctx,'DEEP +9',p.x,p.y+14,'#1f5470');
  }
  const sorted=[...g.units].filter(u=>u.hp>0).sort((a,b)=>(a.x+a.y)-(b.x+b.y));
  for (const u of sorted){
    const p=iso(u.x,u.y), t=tileAt(g,u.x,u.y), base=p.y-t.height*7+16;
    const big = opts.hero===u.id ? 1.3 : 0.95;
    if (u.side==='keeper') keeper(ctx,p.x,base,big,u,u.id===g.selected);
    else beast(ctx,p.x,base,big,u, opts.tilt===u.id ? .38 : 0);
    hpBar(ctx,p.x,base-104*big,58,u.hp,u.maxHp,u.side==='keeper'?'#7fb069':'#c1553b');
    label(ctx,`${u.name} ${u.hp}/${u.maxHp}`,p.x,base-122*big,
      tgtSet.has(u.id)?'#b03a2e':INK);
    if (u.acted && u.side==='keeper') label(ctx,'ACTED',p.x,base+16,'#6b7a8a');
  }
  const foes=g.units.filter(u=>u.side==='foe'&&u.hp>0).length;
  const keeps=g.units.filter(u=>u.side==='keeper'&&u.hp>0).length;
  topStrip(ctx,g,`MISSION ${g.mission.n}/18 · ${g.mission.name.toUpperCase()} · ROUND ${g.round} · TIDE STEP ${g.tide}/7 · KEEPERS ${keeps} · BEASTS ${foes} · LAMP OIL ${g.oil}`);
  // center thesis — the mechanic IS the headline
  ctx.save();
  ctx.shadowColor='rgba(247,239,219,.9)'; ctx.shadowBlur=16;
  text(ctx,'YOU MOVE. THEN THE SEA MOVES.',VW/2,104,47,INK,'center',900);
  ctx.restore();
  text(ctx,'Push beasts in. Climb before your tile sinks.',VW/2,140,21,'#3d4f63','center',700,'Georgia,serif');
  // fork panels: the dilemma with live numbers
  panel(ctx,24,548,300,118);
  text(ctx,'BANK THE SHORE',174,576,22,'#7a5a1e','center',900);
  text(ctx,'Hold dry stone: +2 armor',174,606,18,INK,'center');
  text(ctx,`strike ${sel?sel.dmg:7} · drown 0 · safe`,174,634,18,INK,'center');
  panel(ctx,956,548,300,118);
  text(ctx,'RIDE THE TIDE',1106,576,22,'#1f5470','center',900);
  text(ctx,'Strike from the flood: ×2 damage',1106,606,18,INK,'center');
  text(ctx,`strike ${sel?sel.dmg*2:14} · then drown −3`,1106,634,18,'#b03a2e','center');
  // turn order ledger
  panel(ctx,340,548,600,118);
  text(ctx,'TURN ORDER — the sea acts after every unit',640,574,17,INK,'center',800);
  const order=[...g.units].filter(u=>u.hp>0).slice(0,9);
  order.forEach((u,i)=>{
    const x=392+i*62;
    ctx.fillStyle=u.hue; ctx.beginPath(); ctx.arc(x,612,17,0,7); ctx.fill();
    ctx.strokeStyle=u.id===g.selected?'#ffd166':INK; ctx.lineWidth=u.id===g.selected?4:2; ctx.stroke();
    text(ctx,u.name.slice(0,4).toUpperCase(),x,642,12.5,INK,'center',800);
  });
  const last=g.log[g.log.length-1]||'Select a keeper. Gold tiles are moves; red names are in range.';
  text(ctx,last.slice(0,72),640,654,15,'#3d4f63','center',600);
  // tutorial strip + volume
  panel(ctx,18,680,VW-36,104);
  const steps=['1 MOVE','2 STRIKE','3 PUSH INTO TIDE','4 CLIMB BEFORE IT RISES'];
  steps.forEach((s,i)=> text(ctx,s,180+i*310,712,21,i===2?ACCENT:INK,'center',900));
  text(ctx,'Click a keeper, click a gold tile, click a red-named beast. Space ends the round. Every activation ticks the tide clock.',
    VW/2,742,16,'#3d4f63','center',600);
  volumeStrip(ctx,768);
  if (g.over){
    panel(ctx,390,300,500,190);
    text(ctx,g.over==='won'?'THE LEDGER BALANCES':'THE SEA COLLECTS',640,356,34,INK,'center',900);
    text(ctx,`Score ${g.score} · beasts down ${g.kills} · pushes ${g.pushes} · rounds ${g.round}`,640,402,19,INK,'center');
    text(ctx,'Press N for the next mission.',640,440,17,'#3d4f63','center');
  }
}
export function drawMap(ctx,g){
  sky(ctx,VW,VH,1);
  lighthouse(ctx,110,560,1.15,null);
  topStrip(ctx,g,'CAMPAIGN CHART · 18 MISSIONS · THE TIDE RISES ONE STEP EVERY TWO ACTIVATIONS');
  text(ctx,'EVERY KILL RAISES THE SEA. EVERY MAP ENDS.',VW/2,108,40,CREAM,'center',900);
  // winding route of 18 missions
  const pts=MISSIONS.map((m,i)=>{
    const x=210+ (i%6)*172 + (Math.floor(i/6)%2? 40:-10);
    const y=210+ Math.floor(i/6)*150 + Math.sin(i*1.7)*22;
    return {x,y,m};
  });
  ctx.strokeStyle='rgba(247,239,219,.75)'; ctx.lineWidth=4; ctx.setLineDash([10,8]);
  ctx.beginPath(); pts.forEach((p,i)=> i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y)); ctx.stroke();
  ctx.setLineDash([]);
  pts.forEach(({x,y,m},i)=>{
    const done=i<g.mission.n-1, cur=i===g.mission.n-1;
    ctx.fillStyle=cur?'#ffd166':done?'#7fb069':CREAM;
    ctx.beginPath(); ctx.arc(x,y,cur?30:24,0,7); ctx.fill();
    ctx.strokeStyle=INK; ctx.lineWidth=2.5; ctx.stroke();
    text(ctx,String(m.n),x,y+1,20,INK,'center',900);
    label(ctx,`${m.name} · ${m.foes} beasts${m.boss?' · BOSS':''}`,x,y+44);
    label(ctx,`reward ${m.reward} oil`,x,y-42,'#7a5a1e');
  });
  panel(ctx,18,680,VW-36,104);
  text(ctx,'Bosses ring the bell every third mission: '+BOSSES.map(b=>b.name).join(' · '),VW/2,714,16.5,INK,'center',700);
  volumeStrip(ctx,752);
}
export function drawCodex(ctx,g){
  sky(ctx,VW,VH);
  topStrip(ctx,g,'KEEPER CODEX · 9 CLASSES · 14 BEAST KINDS · 36 SKILLS · 8 TERRAINS');
  text(ctx,'KNOW THE WATER. KNOW THE DEBT.',VW/2,104,38,INK,'center',900);
  CLASSES.forEach((c,i)=>{
    const x=36+(i%3)*420, y=140+Math.floor(i/3)*168;
    panel(ctx,x,y,396,150);
    keeper(ctx,x+58,y+132,.92,{hue:c.hue},false);
    text(ctx,c.name,x+104,y+30,21,INK,'left',900);
    text(ctx,`HP ${c.hp} · MOVE ${c.move} · RANGE ${c.range} · DMG ${c.dmg} · ARMOR ${c.armor}`,x+104,y+58,14,INK,'left',800);
    text(ctx,`Skill: ${c.skill}`,x+104,y+82,16,ACCENT,'left',800);
    wrap(ctx,c.blurb,x+104,y+108,278,15,'#3d4f63');
  });
  panel(ctx,18,656,VW-36,128);
  text(ctx,'TIDE BEASTS: '+FOES.slice(0,7).map(f=>`${f.name} ${f.hp}hp`).join(' · '),VW/2,684,15,INK,'center',700);
  text(ctx,FOES.slice(7).map(f=>`${f.name} ${f.hp}hp`).join(' · '),VW/2,706,15,INK,'center',700);
  text(ctx,'TERRAINS: '+TERRAINS.map(t=>`${t.name} h${t.height}`).join(' · '),VW/2,730,15,INK,'center',700);
  volumeStrip(ctx,756);
}
export function drawLedger(ctx,g){
  sky(ctx,VW,VH,1);
  lighthouse(ctx,1150,540,1.05,{x:640,y:420});
  topStrip(ctx,g,`MISSION LEDGER · ${g.mission.name.toUpperCase()} · ROUND ${g.round}`);
  panel(ctx,190,120,900,470);
  text(ctx,'THE TIDE LEDGER',640,168,40,INK,'center',900);
  text(ctx,'You move. Then the sea moves. Here is what it collected.',640,206,19,'#3d4f63','center',600);
  const rows=[
    ['Beasts drowned or downed',g.kills,'×100'],
    ['Pushes into the flood',g.pushes,'+9 deep'],
    ['Rounds survived',g.round,'tide step '+g.tide+'/7'],
    ['Lamp oil remaining',g.oil,'reward '+g.mission.reward],
    ['Keepers standing',g.units.filter(u=>u.side==='keeper'&&u.hp>0).length,'of 5'],
    ['SCORE',g.score,'the sea keeps the rest'],
  ];
  rows.forEach((r,i)=>{
    const y=262+i*52;
    text(ctx,r[0],300,y,20,INK,'left',700);
    text(ctx,String(r[1]),820,y,26,i===5?ACCENT:INK,'right',900);
    text(ctx,r[2],850,y,16,'#3d4f63','left',600);
    ctx.strokeStyle='rgba(29,42,58,.25)'; ctx.beginPath();
    ctx.moveTo(290,y+24); ctx.lineTo(990,y+24); ctx.stroke();
  });
  panel(ctx,18,620,VW-36,164);
  text(ctx,'SKILLS EARNED: '+SKILLS.slice(0,12).map(s=>s.name).join(' · '),VW/2,656,16,INK,'center',700);
  text(ctx,'36 skills in the full ledger · 6 bell-bosses · the Final Toll waits at mission 18',VW/2,692,17,INK,'center',800);
  volumeStrip(ctx,742);
}
function wrap(ctx,str,x,y,maxW,size,color){
  ctx.font=`600 ${size}px Georgia,serif`;
  const words=str.split(' '); let line='',yy=y;
  for(const w of words){
    if(ctx.measureText(line+w).width>maxW){ text(ctx,line,x,yy,size,color,'left',600); line=''; yy+=19; }
    line+=w+' ';
  }
  text(ctx,line,x,yy,size,color,'left',600);
}
