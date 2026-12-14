// HIGHWATER LEDGER — paper-ephemera illustration: cream ledger panels,
// ink-navy type, curved silhouettes with gradients and soft shadows.
export const INK = '#1d2a3a', CREAM = '#f7efdb', PAPER = '#efe3c2', ACCENT = '#d96f32';
export function panel(ctx,x,y,w,h,fill=CREAM){
  ctx.save();
  ctx.shadowColor='rgba(20,30,45,.35)'; ctx.shadowBlur=10; ctx.shadowOffsetY=4;
  ctx.fillStyle=fill; roundRect(ctx,x,y,w,h,10); ctx.fill();
  ctx.shadowColor='transparent';
  ctx.strokeStyle='rgba(29,42,58,.55)'; ctx.lineWidth=1.5; roundRect(ctx,x,y,w,h,10); ctx.stroke();
  ctx.strokeStyle='rgba(29,42,58,.18)'; roundRect(ctx,x+5,y+5,w-10,h-10,7); ctx.stroke();
  ctx.restore();
}
export function roundRect(ctx,x,y,w,h,r){
  ctx.beginPath();
  ctx.moveTo(x+r,y); ctx.arcTo(x+w,y,x+w,y+h,r); ctx.arcTo(x+w,y+h,x,y+h,r);
  ctx.arcTo(x,y+h,x,y,r); ctx.arcTo(x,y,x+w,y,r); ctx.closePath();
}
export function text(ctx,str,x,y,size=16,color=INK,align='left',weight=700,font='Georgia,serif'){
  ctx.fillStyle=color; ctx.textAlign=align; ctx.textBaseline='middle';
  ctx.font=`${weight} ${size}px ${font}`; ctx.fillText(str,x,y);
}
export function label(ctx,str,x,y,color=INK,bg='rgba(247,239,219,.92)'){
  ctx.font='700 13px Georgia,serif';
  const w=ctx.measureText(str).width+14;
  ctx.fillStyle=bg; roundRect(ctx,x-w/2,y-11,w,22,11); ctx.fill();
  ctx.strokeStyle='rgba(29,42,58,.4)'; ctx.lineWidth=1; roundRect(ctx,x-w/2,y-11,w,22,11); ctx.stroke();
  text(ctx,str,x,y+1,13,color,'center');
}
export function sky(ctx,W,H,dusk=0){
  const g=ctx.createLinearGradient(0,0,0,H);
  g.addColorStop(0, dusk?'#2c3e5d':'#7fb2c9'); g.addColorStop(.55, dusk?'#7a5a6e':'#c9d9c5');
  g.addColorStop(1,'#e8d9ae');
  ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
  const sun=ctx.createRadialGradient(W*.82,H*.16,10,W*.82,H*.16,260);
  sun.addColorStop(0,'rgba(255,214,130,.95)'); sun.addColorStop(1,'rgba(255,214,130,0)');
  ctx.fillStyle=sun; ctx.fillRect(0,0,W,H);
  ctx.fillStyle='rgba(255,240,200,.9)';
  ctx.beginPath(); ctx.arc(W*.82,H*.16,34,0,7); ctx.fill();
  // distant headlands, layered silhouettes
  for (const [base,col,amp] of [[H*.34,'rgba(70,95,110,.55)',26],[H*.42,'rgba(52,76,92,.7)',18]]){
    ctx.fillStyle=col; ctx.beginPath(); ctx.moveTo(0,base);
    for(let x=0;x<=W;x+=40) ctx.quadraticCurveTo(x+20,base-amp-Math.sin(x*.011)*amp,x+40,base);
    ctx.lineTo(W,H); ctx.lineTo(0,H); ctx.closePath(); ctx.fill();
  }
  // sea shimmer
  ctx.strokeStyle='rgba(255,255,255,.28)'; ctx.lineWidth=2;
  for(let i=0;i<26;i++){ const y=H*.46+i*13, x=(i*173)%W;
    ctx.beginPath(); ctx.moveTo(x,y); ctx.quadraticCurveTo(x+30,y-4,x+64,y); ctx.stroke(); }
}
export function lighthouse(ctx,x,y,s=1,beamTo=null){
  ctx.save(); ctx.translate(x,y); ctx.scale(s,s);
  ctx.fillStyle='rgba(20,30,45,.3)';
  ctx.beginPath(); ctx.ellipse(0,4,86,16,0,0,7); ctx.fill();
  // rock
  const rock=ctx.createLinearGradient(-70,0,70,0);
  rock.addColorStop(0,'#4a4238'); rock.addColorStop(.5,'#7a6a52'); rock.addColorStop(1,'#3d362c');
  ctx.fillStyle=rock; ctx.beginPath();
  ctx.moveTo(-78,2); ctx.quadraticCurveTo(-52,-46,-18,-58); ctx.quadraticCurveTo(30,-66,58,-34);
  ctx.quadraticCurveTo(80,-12,78,2); ctx.closePath(); ctx.fill();
  // tower with curved taper + stripes
  for(let i=0;i<5;i++){
    const y0=-58-i*44, w0=34-i*3.4, w1=34-(i+1)*3.4;
    ctx.fillStyle=i%2? '#c1553b' : '#f2e7cd';
    ctx.beginPath();
    ctx.moveTo(-w0,y0); ctx.quadraticCurveTo(-w1-3,y0-22,-w1,y0-44);
    ctx.lineTo(w1,y0-44); ctx.quadraticCurveTo(w1+3,y0-22,w0,y0); ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle='#2c3e50'; roundRect(ctx,-26,-306,52,16,4); ctx.fill();
  const lamp=ctx.createRadialGradient(0,-326,4,0,-326,44);
  lamp.addColorStop(0,'#fff3b0'); lamp.addColorStop(1,'rgba(255,209,102,.15)');
  ctx.fillStyle=lamp; ctx.beginPath(); ctx.arc(0,-326,42,0,7); ctx.fill();
  ctx.fillStyle='#ffd166'; roundRect(ctx,-15,-344,30,36,6); ctx.fill();
  ctx.strokeStyle=INK; ctx.lineWidth=3; roundRect(ctx,-15,-344,30,36,6); ctx.stroke();
  ctx.fillStyle='#8c3b2e'; ctx.beginPath();
  ctx.moveTo(-24,-344); ctx.quadraticCurveTo(0,-384,24,-344); ctx.closePath(); ctx.fill();
  ctx.fillStyle=INK; roundRect(ctx,-9,-96,18,38,8); ctx.fill();
  ctx.restore();
  if (beamTo){
    ctx.save();
    const g=ctx.createLinearGradient(x,y-326*s,beamTo.x,beamTo.y);
    g.addColorStop(0,'rgba(255,230,150,.55)'); g.addColorStop(1,'rgba(255,230,150,0)');
    ctx.fillStyle=g; ctx.beginPath();
    ctx.moveTo(x,y-326*s); ctx.lineTo(beamTo.x-70,beamTo.y); ctx.lineTo(beamTo.x+70,beamTo.y);
    ctx.closePath(); ctx.fill(); ctx.restore();
  }
}
// Isometric tile, raised by height, flooded tiles get animated-looking foam.
export function isoTile(ctx,cx,cy,tw,th,tile,flood,highlight){
  const lift = tile.height*7;
  const cols={stone:['#9a8a6a','#7a6c50'],sand:['#e0c184','#c8a869'],shallow:['#7fc4bd','#5da8a4'],
    deep:['#2e6f8e','#1f5470'],reef:['#8a7f72','#6b6055'],lamp:['#b8a888','#97876a'],
    wreck:['#a9805a','#8a6847'],bell:['#a89a7a','#8a7c5e']};
  let [top,side]=cols[tile.terrain]||cols.sand;
  if (flood>=2){ top='#2e6f8e'; side='#1f5470'; }
  else if (flood===1){ top='#6fb8b2'; side='#4f9894'; }
  ctx.fillStyle=side; ctx.beginPath();
  ctx.moveTo(cx-tw/2,cy-lift); ctx.lineTo(cx,cy+th/2-lift); ctx.lineTo(cx,cy+th/2);
  ctx.lineTo(cx-tw/2,cy); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(cx+tw/2,cy-lift); ctx.lineTo(cx,cy+th/2-lift); ctx.lineTo(cx,cy+th/2);
  ctx.lineTo(cx+tw/2,cy); ctx.closePath();
  ctx.fillStyle=shade(side,-18); ctx.fill();
  const g=ctx.createLinearGradient(cx,cy-th/2-lift,cx,cy+th/2-lift);
  g.addColorStop(0,shade(top,22)); g.addColorStop(1,top);
  ctx.fillStyle=g; ctx.beginPath();
  ctx.moveTo(cx,cy-th/2-lift); ctx.lineTo(cx+tw/2,cy-lift); ctx.lineTo(cx,cy+th/2-lift);
  ctx.lineTo(cx-tw/2,cy-lift); ctx.closePath(); ctx.fill();
  ctx.strokeStyle='rgba(29,42,58,.35)'; ctx.lineWidth=1.2; ctx.stroke();
  if (highlight){ ctx.strokeStyle=highlight; ctx.lineWidth=3.5; ctx.stroke(); }
  if (flood>=1){
    ctx.strokeStyle='rgba(255,255,255,.65)'; ctx.lineWidth=2;
    for(let i=-1;i<=1;i++){ ctx.beginPath();
      ctx.moveTo(cx-tw*.28,cy-lift+i*7);
      ctx.quadraticCurveTo(cx,cy-lift+i*7-5,cx+tw*.28,cy-lift+i*7); ctx.stroke(); }
  }
  if (tile.terrain==='reef' && flood===0){
    ctx.fillStyle='#5d5348';
    for(const dx of [-16,2,18]){ ctx.beginPath();
      ctx.moveTo(cx+dx-8,cy-lift+4); ctx.quadraticCurveTo(cx+dx,cy-lift-18,cx+dx+8,cy-lift+4);
      ctx.closePath(); ctx.fill(); }
  }
  if (tile.terrain==='lamp'||tile.terrain==='bell'){
    ctx.strokeStyle=INK; ctx.lineWidth=3;
    ctx.beginPath(); ctx.moveTo(cx,cy-lift); ctx.lineTo(cx,cy-lift-34); ctx.stroke();
    ctx.fillStyle=tile.terrain==='lamp'?'#ffd166':'#c9b458';
    ctx.beginPath(); ctx.arc(cx,cy-lift-42,11,0,7); ctx.fill();
    ctx.strokeStyle=INK; ctx.lineWidth=2; ctx.stroke();
  }
}
export function shade(hex,amt){
  const n=parseInt(hex.slice(1),16);
  const r=Math.max(0,Math.min(255,(n>>16)+amt)), g=Math.max(0,Math.min(255,((n>>8)&255)+amt)),
        b=Math.max(0,Math.min(255,(n&255)+amt));
  return `rgb(${r},${g},${b})`;
}
// A keeper: hooded curved silhouette, lantern glow, staff. Big and readable.
export function keeper(ctx,x,y,s,u,selected){
  ctx.save(); ctx.translate(x,y); ctx.scale(s,s);
  ctx.fillStyle='rgba(20,30,45,.35)';
  ctx.beginPath(); ctx.ellipse(0,2,26,8,0,0,7); ctx.fill();
  const cloak=ctx.createLinearGradient(0,-86,0,0);
  cloak.addColorStop(0,shade(u.hue,30)); cloak.addColorStop(1,shade(u.hue,-38));
  ctx.fillStyle=cloak; ctx.beginPath();
  ctx.moveTo(-24,0); ctx.quadraticCurveTo(-27,-48,-13,-72);
  ctx.quadraticCurveTo(0,-88,13,-72); ctx.quadraticCurveTo(27,-48,24,0);
  ctx.quadraticCurveTo(0,7,-24,0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle='rgba(29,42,58,.6)'; ctx.lineWidth=2; ctx.stroke();
  ctx.fillStyle='#f0c8a0'; ctx.beginPath(); ctx.arc(0,-70,11,0,7); ctx.fill();
  ctx.fillStyle=shade(u.hue,-55); ctx.beginPath();
  ctx.arc(0,-73,13,Math.PI,0); ctx.quadraticCurveTo(13,-60,7,-62);
  ctx.quadraticCurveTo(0,-68,-7,-62); ctx.quadraticCurveTo(-13,-60,-13,-73); ctx.fill();
  // scarf + belt
  ctx.fillStyle=ACCENT; roundRect(ctx,-13,-60,26,7,3); ctx.fill();
  ctx.fillStyle='rgba(29,42,58,.75)'; roundRect(ctx,-19,-30,38,6,3); ctx.fill();
  // staff with lantern
  ctx.strokeStyle='#5a4632'; ctx.lineWidth=4; ctx.beginPath();
  ctx.moveTo(20,0); ctx.quadraticCurveTo(26,-44,24,-84); ctx.stroke();
  const glow=ctx.createRadialGradient(24,-92,2,24,-92,30);
  glow.addColorStop(0,'rgba(255,230,150,.95)'); glow.addColorStop(1,'rgba(255,230,150,0)');
  ctx.fillStyle=glow; ctx.beginPath(); ctx.arc(24,-92,30,0,7); ctx.fill();
  ctx.fillStyle='#ffd166'; roundRect(ctx,17,-102,14,18,4); ctx.fill();
  ctx.strokeStyle=INK; ctx.lineWidth=2; roundRect(ctx,17,-102,14,18,4); ctx.stroke();
  if (selected){ ctx.strokeStyle='#ffd166'; ctx.lineWidth=3.5;
    ctx.beginPath(); ctx.ellipse(0,3,32,11,0,0,7); ctx.stroke(); }
  ctx.restore();
}
// A tide beast: hunched curved body, fin, teeth, angry eye.
export function beast(ctx,x,y,s,u,tilt=0){
  ctx.save(); ctx.translate(x,y); ctx.rotate(tilt); ctx.scale(s,s);
  ctx.fillStyle='rgba(20,30,45,.35)';
  ctx.beginPath(); ctx.ellipse(0,2,30,9,0,0,7); ctx.fill();
  const body=ctx.createLinearGradient(0,-64,0,0);
  body.addColorStop(0,shade(u.hue,34)); body.addColorStop(1,shade(u.hue,-42));
  ctx.fillStyle=body; ctx.beginPath();
  ctx.moveTo(-30,0); ctx.quadraticCurveTo(-34,-38,-12,-54);
  ctx.quadraticCurveTo(14,-68,28,-44); ctx.quadraticCurveTo(38,-24,30,0);
  ctx.quadraticCurveTo(0,8,-30,0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle='rgba(29,42,58,.6)'; ctx.lineWidth=2; ctx.stroke();
  // back fin + spikes
  ctx.fillStyle=shade(u.hue,-30);
  for(const dx of [-18,-4,10]){ ctx.beginPath();
    ctx.moveTo(dx-8,-50+Math.abs(dx)*.4); ctx.quadraticCurveTo(dx,-78,dx+10,-48+Math.abs(dx)*.4);
    ctx.closePath(); ctx.fill(); }
  // jaw + teeth
  ctx.fillStyle='rgba(29,42,58,.85)'; ctx.beginPath();
  ctx.ellipse(16,-26,15,8,.25,0,7); ctx.fill();
  ctx.fillStyle='#fff8e7';
  for(let i=0;i<4;i++){ const tx=5+i*8; ctx.beginPath();
    ctx.moveTo(tx,-31); ctx.lineTo(tx+3,-21); ctx.lineTo(tx+6,-31); ctx.closePath(); ctx.fill(); }
  ctx.fillStyle='#fff'; ctx.beginPath(); ctx.arc(10,-46,6,0,7); ctx.fill();
  ctx.fillStyle=INK; ctx.beginPath(); ctx.arc(12,-46,3,0,7); ctx.fill();
  ctx.strokeStyle=INK; ctx.lineWidth=3; ctx.beginPath();
  ctx.moveTo(2,-56); ctx.lineTo(18,-51); ctx.stroke();
  // claws
  ctx.strokeStyle=shade(u.hue,-55); ctx.lineWidth=4;
  for(const dx of [-20,18]){ ctx.beginPath();
    ctx.moveTo(dx,-6); ctx.quadraticCurveTo(dx+4,2,dx+10,3); ctx.stroke(); }
  ctx.restore();
}
export function hpBar(ctx,x,y,w,hp,max,color){
  ctx.fillStyle='rgba(29,42,58,.75)'; roundRect(ctx,x-w/2,y,w,9,4); ctx.fill();
  ctx.fillStyle=color; roundRect(ctx,x-w/2+1,y+1,Math.max(0,(w-2)*hp/max),7,3); ctx.fill();
}
