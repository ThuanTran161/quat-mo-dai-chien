// Realistic handcrafted court art: snowdrifts, footprints, ice sheen, terracotta bricks,
// wet flagstone reflections, lakeside fireworks, reactive drums/pillars/ring, lighting & diegetic UI.
import { W, H, GOAL_HALF, DRUM_LEFT, DRUM_RIGHT, WIND_HALF, DASH_COOLDOWN, RING_HALF, PILLARS, LOTUS_PADS, CYCLONES, LAVA_VENTS, PEARL_PORTALS, BAMBOO_X, BAMBOO_R, MOON_WELL, DRAGON_GATES, SAKURA_PADS, THUNDER_PYLONS, SAND_WHIRLS, STAR_GATES, POWERUPS } from '/shared/engine.mjs';

const TAU = Math.PI * 2;
const INK = '#2b2330';
const cream = '#fff1c7';

export const paperThemes = {
  noel: {
    paper:'#dcebf2', tile:'#c4dce8', seam:'#9cb9cc', rail:'#3b5368', rim:'#1a2a3b',
    trim:'#f2d49b', goal:'#b84537', line:'#739cb5', accent:'#5a89a4',
    skyTop:'#071324', skyBot:'#19324a', glow:'#9ae3ff', warm:'#ffd988',
  },
  dinh: {
    paper:'#dba374', tile:'#c78757', seam:'#9f6541', rail:'#8a3e31', rim:'#3d2728',
    trim:'#f8cf86', goal:'#b53e34', line:'#b3734a', accent:'#a65d3b',
    skyTop:'#191121', skyBot:'#452226', glow:'#ffb85c', warm:'#ffe08c',
  },
  denlong: {
    paper:'#9fb4ad', tile:'#7f9b95', seam:'#627e7a', rail:'#375560', rim:'#21293b',
    trim:'#f4cc95', goal:'#b8424d', line:'#5d817b', accent:'#a85d56',
    skyTop:'#0f1628', skyBot:'#233247', glow:'#ffad6b', warm:'#ffdf96',
  },
  phaohoa: {
    paper:'#2d3d54', tile:'#374a66', seam:'#223045', rail:'#4d4658', rim:'#131a29',
    trim:'#f5ca7b', goal:'#d45348', line:'#5d7698', accent:'#e2a854',
    skyTop:'#080e1d', skyBot:'#16233c', glow:'#ffd26b', warm:'#ffe79c',
  },
  tramsen: {
    paper:'#245658', tile:'#1d484c', seam:'#15383c', rail:'#6e3a2e', rim:'#17272c',
    trim:'#f4cf7e', goal:'#d9626e', line:'#62a89c', accent:'#f29aa8',
    skyTop:'#0b1a2a', skyBot:'#1a3c48', glow:'#ffe28a', warm:'#ffc4cf',
  },
  dinhmay: {
    paper:'#dfc093', tile:'#cfa977', seam:'#a88255', rail:'#8f3c2d', rim:'#33222b',
    trim:'#fbe094', goal:'#c44332', line:'#9c734c', accent:'#3e8e8a',
    skyTop:'#2a1d36', skyBot:'#b5563b', glow:'#ffe18a', warm:'#ffad66',
  },
  nuilua: {
    paper:'#3b2826', tile:'#2e1f1e', seam:'#52302a', rail:'#7c2a1e', rim:'#1a1012',
    trim:'#ffbe55', goal:'#e84a2a', line:'#b35c3c', accent:'#ff7a33',
    skyTop:'#14090c', skyBot:'#4d1812', glow:'#ff7b38', warm:'#ffe07a',
  },
  bienngoc: {
    paper:'#1b6375', tile:'#165466', seam:'#247c90', rail:'#1e5468', rim:'#0c2530',
    trim:'#8ff7eb', goal:'#e66b5c', line:'#62c4d4', accent:'#ff9880',
    skyTop:'#051b2b', skyBot:'#0f4c63', glow:'#7ef7ec', warm:'#ffd6a5',
  },
  rungtre: {
    paper:'#c7d4a5', tile:'#b3c48d', seam:'#8ba166', rail:'#476b41', rim:'#1e301d',
    trim:'#f2de9b', goal:'#b84635', line:'#6b8751', accent:'#3b7a4f',
    skyTop:'#0d241b', skyBot:'#25523b', glow:'#d7f59d', warm:'#ffe89e',
  },
  cungtrang: {
    paper:'#2c2f59', tile:'#24274c', seam:'#3e4378', rail:'#524582', rim:'#12132b',
    trim:'#ffe48c', goal:'#d96b6b', line:'#8a84c9', accent:'#ffe07a',
    skyTop:'#07081c', skyBot:'#1f2152', glow:'#fff0a6', warm:'#ffcf7a',
  },
  hoangthanh: {
    paper:'#d6a76c', tile:'#c29055', seam:'#8f5932', rail:'#8f2321', rim:'#2e1416',
    trim:'#ffe17a', goal:'#c4322b', line:'#a66032', accent:'#f2bd49',
    skyTop:'#240c14', skyBot:'#6e261f', glow:'#ffd866', warm:'#ffad5c',
  },
  rungdao: {
    paper:'#efe1d4', tile:'#e5d1c3', seam:'#c4a499', rail:'#854a4a', rim:'#3b2228',
    trim:'#ffd9e6', goal:'#d95b7a', line:'#c48a98', accent:'#f08aa8',
    skyTop:'#2e1a2c', skyBot:'#7d4660', glow:'#ffc4d8', warm:'#ffe6b8',
  },
  thapset: {
    paper:'#21304a', tile:'#19253b', seam:'#314a70', rail:'#3d4f6e', rim:'#0d1424',
    trim:'#7df2ff', goal:'#48a8e8', line:'#5684b5', accent:'#6ef2ff',
    skyTop:'#060c1a', skyBot:'#14294a', glow:'#6ef2ff', warm:'#b5f8ff',
  },
  samac: {
    paper:'#e0be7e', tile:'#cfa866', seam:'#a87e42', rail:'#78532a', rim:'#302114',
    trim:'#62e8d4', goal:'#c95638', line:'#a87d43', accent:'#32b8a8',
    skyTop:'#19162e', skyBot:'#5e3a32', glow:'#ffe17a', warm:'#6ee8d8',
  },
  thienha: {
    paper:'#241b4a', tile:'#1d153d', seam:'#3d2f7a', rail:'#473382', rim:'#0e0921',
    trim:'#8cf5ff', goal:'#c958b8', line:'#8a74d6', accent:'#7df2ff',
    skyTop:'#070417', skyBot:'#23144d', glow:'#9e80ff', warm:'#7df2ff',
  },
};

function line(c,points,color,width=2) {
  c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=color;c.lineWidth=width;c.stroke();
}
function poly(c,points,fill,stroke=INK,width=2) {
  c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();
  if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}
}
function oval(c,x,y,rx,ry,fill,stroke=null,w=2) {
  c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);
  if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.lineWidth=w;c.strokeStyle=stroke;c.stroke()}
}
function arc(c,x,y,r,a,b,color,w=2) {
  c.beginPath();c.arc(x,y,r,a,b);c.lineWidth=w;c.strokeStyle=color;c.stroke();
}
function star(c,x,y,r,inner,points,rot,fill,stroke=INK) {
  poly(c,Array.from({length:points*2},(_,i)=>[x+Math.cos(rot+i*Math.PI/points)*(i%2?inner:r),y+Math.sin(rot+i*Math.PI/points)*(i%2?inner:r)]),fill,stroke,2);
}
export function drawHeart(c,x,y,r,fill,stroke=null,w=1.3){
  c.save();c.translate(x,y);c.beginPath();
  c.moveTo(0,r*.42);
  c.bezierCurveTo(-r*1.15,-r*.32,-r*1.05,-r*1.22,0,-r*.42);
  c.bezierCurveTo(r*1.05,-r*1.22,r*1.15,-r*.32,0,r*.42);
  c.closePath();
  if(fill){c.fillStyle=fill;c.fill();}
  if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke();}
  c.restore();
}
function glowDisc(c,x,y,r,innerColor,outerColor='rgba(255,220,140,0)') {
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,innerColor);g.addColorStop(1,outerColor);
  c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();
}
function lantern(c,x,y,k,color,sway=0) {
  c.save();c.translate(x,y);c.rotate(sway);c.scale(k,k);
  line(c,[[0,-41],[0,-16]],'#a97858',2);
  oval(c,0,0,15,17,color,INK,2);
  // Inner warm core gradient
  glowDisc(c,0,0,12,'rgba(255,244,196,.48)','rgba(255,180,80,0)');
  oval(c,0,0,8,17,null,'#8f4232',1.5);
  line(c,[[-8,-16],[8,-16]],'#f6c06b',4);line(c,[[-7,16],[7,16]],'#e9ad66',4);
  line(c,[[0,18],[0,24],[-2+sway*14,30]],'#e79952',2.5);
  c.restore();
}
function drawPine(c,x,y,scale,snowy=true) {
  c.save();c.translate(x,y);c.scale(scale,scale);
  c.fillStyle='#3d2d25';c.fillRect(-3,-6,6,10);
  for(let layer=0;layer<3;layer++){
    const ty=-10-layer*10, w=17-layer*3.5, h=14;
    poly(c,[[0,ty-h],[-w,ty],[w,ty]],'#1d423e','#12282a',1.2);
    if(snowy){
      // Thick realistic snow cap clinging to pine boughs
      poly(c,[[0,ty-h],[-w*.78,ty-4],[-w*.35,ty-1],[0,ty-4],[w*.38,ty-1],[w*.78,ty-4]],'#edf7fd','#9bb7cc',.9);
    }
  }
  c.restore();
}
function drawSnowBank(c,x0,x1,yBase,dir,seed) {
  // Organic 3D shaded snowdrift piled along court borders
  const steps=14, dx=(x1-x0)/steps;
  const pts=[[x0,yBase]];
  for(let i=0;i<=steps;i++){
    const x=x0+i*dx;
    const h=8+Math.abs(Math.sin(i*.9+seed))*11+Math.abs(Math.cos(i*1.7+seed*2))*5;
    pts.push([x,yBase+dir*h]);
  }
  pts.push([x1,yBase]);
  // Cool blue-violet snow shadow base
  c.save();
  c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();
  const g=c.createLinearGradient(0,yBase,0,yBase+dir*22);
  g.addColorStop(0,'#f6fcff');g.addColorStop(.55,'#dcebf5');g.addColorStop(1,'rgba(148,178,204,.55)');
  c.fillStyle=g;c.fill();
  // Crisp moonlit ridge line
  c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=1.8;
  c.beginPath();
  for(let i=1;i<=steps;i++){
    const [x,y]=pts[i];
    i===1?c.moveTo(x,y-dir*3):c.lineTo(x,y-dir*3);
  }
  c.stroke();
  c.restore();
}
function drawLotus(c,x,y,s,now,phase) {
  const bob=Math.sin(now*1.8+phase)*2;
  c.save();c.translate(x,y+bob);c.scale(s,s);
  c.globalCompositeOperation='lighter';
  glowDisc(c,0,0,22,'rgba(255,196,110,.32)','rgba(255,140,70,0)');
  c.globalCompositeOperation='source-over';
  oval(c,0,4,13,5,'rgba(24,78,68,.75)');
  for(let i=-2;i<=2;i++){
    c.save();c.rotate(i*.28);
    poly(c,[[0,-11],[4,-2],[0,3],[-4,-2]],i%2?'#ff9878':'#ffc878','#7c3430',1);
    c.restore();
  }
  oval(c,0,-2,3.5,3.5,'#fff7cc');
  c.restore();
}

export function drawParallaxBackdrop(c,stageW,stageH,mapId,now,camX=0,camY=0) {
  const t=paperThemes[mapId]||paperThemes.dinh;
  const sky=c.createLinearGradient(0,0,0,stageH);
  sky.addColorStop(0,t.skyTop);sky.addColorStop(1,t.skyBot);
  c.fillStyle=sky;c.fillRect(0,0,stageW,stageH);

  const px=-camX*.34, py=-camY*.24;
  c.save();
  if(mapId==='noel') {
    // Deep winter starry night + moonlight glow
    const moonX=stageW*.84+px*.18, moonY=stageH*.16+py*.16;
    glowDisc(c,moonX,moonY,Math.min(stageW,stageH)*.34,'rgba(176,225,255,.22)','rgba(120,180,225,0)');
    oval(c,moonX,moonY,22,22,'#eff8ff');
    for(let i=0;i<34;i++){
      const sx=((i*173.7)%stageW+px*.18+stageW)%stageW;
      const sy=((i*91.3)%(stageH*.58)+py*.14+stageH)%stageH;
      const tw=.3+.7*Math.abs(Math.sin(now*1.7+i*1.9));
      c.globalAlpha=tw*.82;c.fillStyle='#f4fbff';
      c.fillRect(sx,sy,i%3?1.6:2.6,i%3?1.6:2.6);
    }
    // Swaying aurora ribbons
    c.globalAlpha=.17;
    for(let b=0;b<2;b++){
      const g=c.createLinearGradient(0,stageH*.04,stageW,stageH*.42);
      g.addColorStop(0,'rgba(78,224,200,0)');g.addColorStop(.5,b?'rgba(130,218,255,.78)':'rgba(98,242,198,.85)');g.addColorStop(1,'rgba(78,224,200,0)');
      c.strokeStyle=g;c.lineWidth=stageH*.11;c.beginPath();
      for(let x=-40;x<=stageW+40;x+=60){
        const y=stageH*(.14+b*.09)+Math.sin(x*.0045+now*.35+b*2)*24+py*.3;
        x===-40?c.moveTo(x+px*.2,y):c.lineTo(x+px*.2,y);
      }
      c.stroke();
    }
    c.globalAlpha=1;
    // Far snow-capped mountain range
    c.fillStyle='#19334b';c.beginPath();c.moveTo(-60,stageH);
    for(let i=0;i<=8;i++){const x=-60+i*(stageW+120)/8+px*.42,y=stageH*.70-((i%2)?72:22)+py*.32;c.lineTo(x,y);}
    c.lineTo(stageW+60,stageH);c.closePath();c.fill();
    // Moonlit snow ridges on mountain peaks
    c.strokeStyle='rgba(220,242,255,.35)';c.lineWidth=3;c.beginPath();
    for(let i=0;i<=8;i++){const x=-60+i*(stageW+120)/8+px*.42,y=stageH*.70-((i%2)?72:22)+py*.32;i?c.lineTo(x,y):c.moveTo(x,y);}
    c.stroke();
    // Mid-ground snow-laden pine silhouettes
    for(let i=-1;i<16;i++){
      const x=i*(stageW/13.5)+px*.72, base=stageH*.94+py*.48, sc=1.15+(i%3)*.32;
      drawPine(c,x,base,sc,true);
    }
    // Far slow falling snow behind the court
    c.fillStyle='rgba(235,248,255,.45)';
    for(let i=0;i<36;i++){
      const fx=((i*97.3+now*(12+(i%5)*3)+Math.sin(now+i)*14)%stageW+stageW)%stageW;
      const fy=((i*61.7+now*(18+(i%4)*7))%stageH+stageH)%stageH;
      c.beginPath();c.arc(fx,fy,1+(i%2)*.9,0,TAU);c.fill();
    }
  } else if(mapId==='dinh') {
    const mx=stageW*.82+px*.22, my=stageH*.20+py*.2;
    glowDisc(c,mx,my,Math.min(stageW,stageH)*.28,'rgba(255,214,126,.30)','rgba(255,190,100,0)');
    oval(c,mx,my,26,26,'#fff0bd');
    // Curved communal temple roof silhouette
    c.fillStyle='rgba(36,19,25,.82)';
    const ry=stageH*.77+py*.35;
    c.beginPath();c.moveTo(-80,stageH);c.lineTo(-80,ry);
    c.quadraticCurveTo(stageW*.22+px*.4,ry-52,stageW*.48+px*.4,ry-6);
    c.quadraticCurveTo(stageW*.74+px*.4,ry-56,stageW+80,ry-8);
    c.lineTo(stageW+80,stageH);c.closePath();c.fill();
    for(let i=0;i<16;i++){
      const lx=((i*139.5)%stageW+px*.6+stageW)%stageW;
      const ly=stageH*(.14+(i*37%70)/100)+Math.sin(now*.9+i)*5+py*.45;
      glowDisc(c,lx,ly,18+(i%3)*8,i%2?'rgba(255,176,84,.18)':'rgba(235,96,72,.15)','rgba(255,170,80,0)');
    }
  } else if(mapId==='denlong') {
    const ry=stageH*.72+py*.3;
    for(let i=-1;i<7;i++){
      const x=i*(stageW/5.5)+px*.42, w=stageW/4.6, h=42+(i%3)*18;
      poly(c,[[x-12,ry],[x+w*.5,ry-h],[x+w+12,ry],[x+w+12,stageH],[x-12,stageH]],'rgba(18,28,44,.78)',null);
    }
    for(let i=0;i<18;i++){
      const lx=((i*127+now*6*(i%2?1:-1))%stageW+stageW)%stageW+px*.65;
      const ly=stageH*(.12+(i*53%76)/100)+Math.sin(now*1.1+i)*6+py*.5;
      const col=i%3===0?'rgba(255,126,95,.22)':i%3===1?'rgba(255,204,108,.22)':'rgba(118,214,198,.18)';
      glowDisc(c,lx,ly,18+(i%3)*7,col,'rgba(255,180,100,0)');
    }
  } else if(mapId==='phaohoa'){
    // Hội Pháo Hoa: Starry night sky + shimmering river water + bursting sky fireworks + floating hoa đăng!
    for(let i=0;i<30;i++){
      const sx=((i*151.3)%stageW+px*.15+stageW)%stageW;
      const sy=((i*73.1)%(stageH*.5)+py*.12+stageH)%stageH;
      c.globalAlpha=.3+.65*Math.abs(Math.sin(now*1.5+i));c.fillStyle='#fff6d6';
      c.fillRect(sx,sy,2,2);
    }
    c.globalAlpha=1;
    // Periodic sky chrysanthemum fireworks
    const fwColors=['#ffd966','#ff7961','#6ff2d6','#ffb25c'];
    for(let f=0;f<4;f++){
      const cycle=(now*.38+f*.27)%1;
      const fx=stageW*(.16+f*.23)+px*.3, fy=stageH*(.16+(f%2)*.14)+py*.2;
      if(cycle<.18){
        // Rising rocket trail
        const k=cycle/.18;
        c.strokeStyle='rgba(255,230,150,.55)';c.lineWidth=2;
        c.beginPath();c.moveTo(fx,stageH*.55);c.lineTo(fx,stageH*.55-(stageH*.55-fy)*k);c.stroke();
      } else if(cycle<.82){
        const k=(cycle-.18)/.64, ease=1-(1-k)*(1-k);
        const rad=34+ease*78, alpha=(1-k)*.88;
        c.save();c.globalCompositeOperation='lighter';c.globalAlpha=alpha;
        glowDisc(c,fx,fy,rad*.7,fwColors[f]+'44','rgba(255,200,90,0)');
        c.strokeStyle=fwColors[f];c.lineWidth=1.8*(1-k*.5);
        for(let r=0;r<16;r++){
          const a=r*TAU/16+f*.3;
          const r0=rad*.32, r1=rad*(.85+(r%2)*.2);
          c.beginPath();
          c.moveTo(fx+Math.cos(a)*r0,fy+Math.sin(a)*r0+k*k*18);
          c.lineTo(fx+Math.cos(a)*r1,fy+Math.sin(a)*r1+k*k*28);
          c.stroke();
        }
        c.restore();
      }
    }
    // Distant curved river pavilions
    const waterY=stageH*.54+py*.28;
    c.fillStyle='#0d1729';c.fillRect(0,waterY,stageW,stageH-waterY);
    // Shimmering water reflection streaks
    for(let i=0;i<22;i++){
      const wy=waterY+12+i*((stageH-waterY)/22);
      const wx=stageW*.5+Math.sin(now*1.3+i*.9)*38+px*.45;
      const rw=45+i*8+Math.sin(now*2.5+i)*14;
      c.fillStyle=i%3===0?'rgba(255,212,118,.13)':i%3===1?'rgba(255,134,98,.09)':'rgba(116,220,204,.09)';
      c.fillRect(wx-rw/2,wy,rw,2.2);
    }
    // Floating lotus hoa đăng lanterns on river surface
    for(let i=0;i<10;i++){
      const lx=((i*137+now*9*(i%2?1:.65))%(stageW+80)+stageW+80)%(stageW+80)-40+px*.6;
      const ly=waterY+20+((i*57)%(Math.max(40,stageH-waterY-35)));
      drawLotus(c,lx,ly,.62+(i%3)*.14,now,i);
    }
  } else if(mapId==='tramsen'){
    // Giant golden harvest moon & shimmering reflections on deep moonlit lotus lake
    const mx=stageW*.24+px*.14, my=stageH*.18+py*.1;
    glowDisc(c,mx,my,135,'rgba(255,232,146,.30)','rgba(255,210,110,0)');
    oval(c,mx,my,36,36,'#fff1b8','#e8c26d',1.5);
    const waterY=stageH*.42+py*.22;
    c.fillStyle='#0d2934';c.fillRect(0,waterY,stageW,stageH-waterY);
    for(let i=0;i<24;i++){
      const wy=waterY+10+i*((stageH-waterY)/24);
      const rw=48+i*7+Math.sin(now*2+i)*14;
      c.fillStyle=i%3===0?'rgba(255,230,136,.16)':'rgba(110,210,196,.09)';
      c.fillRect(mx-rw/2+Math.sin(now*1.5+i)*12,wy,rw,2.4);
    }
    for(let i=0;i<9;i++){
      const lx=((i*151+now*6*(i%2?1:.7))%(stageW+80)+stageW+80)%(stageW+80)-40+px*.5;
      const ly=waterY+22+((i*61)%Math.max(40,stageH-waterY-30));
      drawLotus(c,lx,ly,.72+(i%3)*.16,now,i);
    }
  } else if(mapId==='dinhmay'){
    // Sunset sea of golden clouds + distant ink mountains + soaring white cranes
    const sunX=stageW*.72+px*.12, sunY=stageH*.24+py*.1;
    glowDisc(c,sunX,sunY,150,'rgba(255,198,108,.36)','rgba(255,120,68,0)');
    oval(c,sunX,sunY,38,38,'#ffe399');
    // Mountain peaks
    c.fillStyle='#4a2d3c';
    c.beginPath();c.moveTo(0,stageH);
    for(let i=0;i<=8;i++){
      const x=i*stageW/8+px*.18, h=stageH*.54+(i%2?-62:24)+(i%3)*12;
      c.lineTo(x,h);
    }
    c.lineTo(stageW,stageH);c.closePath();c.fill();
    // Rolling auspicious cloud sea
    for(let i=0;i<14;i++){
      const cx=((i*140+now*16*(i%2?1:.65))%(stageW+220)+stageW+220)%(stageW+220)-110+px*.45;
      const cy=stageH*(.62+(i%3)*.13)+py*.25;
      oval(c,cx,cy,78+(i%3)*26,22+(i%2)*8,i%2?'rgba(255,226,172,.28)':'rgba(240,176,120,.22)');
    }
    // Soaring white crane silhouettes
    c.strokeStyle='#fff3d4';c.lineWidth=2.2;
    for(let i=0;i<4;i++){
      const bx=((i*260+now*38)%(stageW+120))-60, by=stageH*(.16+(i%3)*.1)+Math.sin(now*2.4+i)*8;
      const wing=Math.sin(now*6+i*2)*6;
      c.beginPath();c.moveTo(bx-11,by+wing);c.quadraticCurveTo(bx-4,by-5,bx,by);c.quadraticCurveTo(bx+4,by-5,bx+11,by+wing);c.stroke();
    }
  } else if(mapId==='nuilua'){
    // Volcanic obsidian peaks + glowing molten crater horizon + embers
    glowDisc(c,stageW*.5+px*.2,stageH*.82+py*.2,stageW*.52,'rgba(255,96,36,.32)','rgba(180,32,12,0)');
    c.fillStyle='#1f0d0f';c.beginPath();c.moveTo(-60,stageH);
    for(let i=0;i<=8;i++){
      const x=-60+i*(stageW+120)/8+px*.32;
      const y=stageH*.62-((i===2||i===6)?86:(i%2?38:10))+py*.22;
      c.lineTo(x,y);
    }
    c.lineTo(stageW+60,stageH);c.closePath();c.fill();
    // Glowing magma rivers down peaks
    c.strokeStyle='rgba(255,126,48,.52)';c.lineWidth=3;
    for(const vx of [stageW*.25+px*.32,stageW*.75+px*.32]){
      c.beginPath();c.moveTo(vx,stageH*.45+py*.22);c.quadraticCurveTo(vx+18,stageH*.62,vx-12,stageH*.84);c.stroke();
    }
    for(let i=0;i<24;i++){
      const ex=((i*131+Math.sin(now*1.6+i)*24)%stageW+stageW)%stageW;
      const ey=((stageH-(now*(24+(i%4)*11)+i*47)%stageH)+stageH)%stageH;
      c.globalAlpha=.35+.55*Math.abs(Math.sin(now*3+i));c.fillStyle=i%2?'#ffbe55':'#ff5a2b';
      c.beginPath();c.arc(ex,ey,1.6+(i%3)*.8,0,TAU);c.fill();
    }
    c.globalAlpha=1;
  } else if(mapId==='bienngoc'){
    // Sunlit turquoise underwater palace beams + swaying coral reefs + bubbles
    c.save();c.globalCompositeOperation='lighter';
    for(let i=0;i<5;i++){
      const rx=stageW*(.12+i*.20)+Math.sin(now*.5+i)*22+px*.22;
      const g=c.createLinearGradient(rx,0,rx+45,stageH*.85);
      g.addColorStop(0,'rgba(145,250,242,.18)');g.addColorStop(1,'rgba(40,180,196,0)');
      c.fillStyle=g;c.beginPath();c.moveTo(rx-28,0);c.lineTo(rx+28,0);c.lineTo(rx+95,stageH);c.lineTo(rx-5,stageH);c.closePath();c.fill();
    }
    c.restore();
    for(let i=0;i<16;i++){
      const bx=((i*113+Math.sin(now*1.3+i)*18)%stageW+stageW)%stageW;
      const by=((stageH-(now*(18+(i%4)*8)+i*53)%stageH)+stageH)%stageH;
      oval(c,bx,by,2.5+(i%3)*1.4,2.5+(i%3)*1.4,'rgba(190,252,255,.16)','rgba(170,248,255,.42)',1);
    }
  } else if(mapId==='rungtre'){
    // Misty sunlit bamboo grove silhouettes swaying softly
    glowDisc(c,stageW*.78+px*.14,stageH*.18+py*.12,180,'rgba(245,248,186,.26)','rgba(140,210,130,0)');
    for(let i=0;i<18;i++){
      const bx=((i*94+px*(.25+(i%3)*.16))%(stageW+120)+stageW+120)%(stageW+120)-60;
      const sway=Math.sin(now*1.1+i*.8)*10;
      c.strokeStyle=i%3===0?'rgba(20,58,42,.55)':i%3===1?'rgba(32,82,56,.45)':'rgba(64,122,78,.32)';
      c.lineWidth=6+(i%3)*4;
      c.beginPath();c.moveTo(bx,stageH+20);c.quadraticCurveTo(bx+sway,stageH*.5,bx+sway*1.6,-20);c.stroke();
    }
  } else if(mapId==='cungtrang'){
    // Giant luminous Harvest Full Moon + banyan branch silhouette + twinkling stars
    const mx=stageW*.5+px*.12, my=stageH*.22+py*.10;
    glowDisc(c,mx,my,Math.min(stageW,stageH)*.42,'rgba(255,238,154,.30)','rgba(130,110,220,0)');
    oval(c,mx,my,52,52,'#fff4c2','#f0ca6e',1.8);
    oval(c,mx-14,my-8,11,9,'rgba(218,184,108,.28)');oval(c,mx+16,my+12,14,10,'rgba(218,184,108,.24)');
    for(let i=0;i<42;i++){
      const sx=((i*163.3)%stageW+px*.16+stageW)%stageW;
      const sy=((i*89.7)%(stageH*.75)+py*.12+stageH)%stageH;
      c.globalAlpha=.28+.68*Math.abs(Math.sin(now*1.9+i*1.7));c.fillStyle=i%4===0?'#ffe58a':'#eef4ff';
      c.fillRect(sx,sy,i%3?1.6:2.6,i%3?1.6:2.6);
    }
    c.globalAlpha=1;
  }
  c.restore();
}

export function boardArt(mapId) {
  const t=paperThemes[mapId]||paperThemes.noel;
  const image=document.createElement('canvas');image.width=1132;image.height=680;
  const c=image.getContext('2d');c.translate(66,60);c.lineJoin='round';c.lineCap='round';
  let r=499;const rand=()=>((r=(Math.imul(r,1664525)+1013904223)>>>0)/4294967296);

  // Outer frame (transparent water-edge margin for phaohoa, rich wood/snow frame for others)
  if(mapId==='phaohoa'||mapId==='tramsen'||mapId==='bienngoc'||mapId==='cungtrang'){
    c.fillStyle='rgba(12,20,34,.82)';c.beginPath();c.roundRect(-24,-22,1048,604,16);c.fill();
    c.fillStyle=mapId==='tramsen'?'#6e3a2e':mapId==='bienngoc'?'#1b5a6e':mapId==='cungtrang'?'#453b73':'#3b4257';c.beginPath();c.roundRect(-16,-16,1032,592,11);c.fill();
    c.fillStyle=t.trim;c.fillRect(-5,-6,1010,572);
  } else {
    c.fillStyle=t.rim;c.fillRect(-66,-60,1132,680);
    for(let i=-66;i<1080;i+=18){
      line(c,[[i,-58],[i+8,-50],[i+16,-58]],t.rail,2);
      line(c,[[i,617],[i+8,609],[i+16,617]],t.rail,2);
    }
    c.fillStyle='#1f1c2a';c.fillRect(-16,-14,1032,598);
    c.fillStyle=t.rail;c.fillRect(-12,-16,1024,593);
    c.fillStyle=t.trim;c.fillRect(-5,-6,1010,572);
  }

  // Court surface base
  c.fillStyle=t.paper;c.fillRect(0,0,1000,560);
  c.save();c.beginPath();c.rect(0,0,1000,560);c.clip();

  if(mapId==='noel') {
    // Realistic winter courtyard: snow-packed outer ground transitioning to glossy frozen ice center!
    const groundGrad=c.createRadialGradient(500,280,60,500,280,580);
    groundGrad.addColorStop(0,'#d4ebf6');
    groundGrad.addColorStop(.52,'#c7e0ee');
    groundGrad.addColorStop(.82,'#ddebf2');
    groundGrad.addColorStop(1,'#edf5fa');
    c.fillStyle=groundGrad;c.fillRect(0,0,1000,560);

    // Subtle stone cobbles poking faintly through packed snow
    for(let y=-1;y<560;y+=46){
      for(let x=((y+1)/46)%2?-51:0;x<1000;x+=102){
        c.globalAlpha=.07+rand()*.09;c.fillStyle='#91b3ca';c.fillRect(x+2,y+2,98,42);
        c.globalAlpha=.16;line(c,[[x,y],[x+102,y],[x+102,y+46]],'#87a7bf',1);
      }
    }
    // Glossy frozen-ice diagonal specular reflection across center rink
    c.globalAlpha=1;
    const sheen=c.createLinearGradient(160,0,840,560);
    sheen.addColorStop(0,'rgba(255,255,255,0)');
    sheen.addColorStop(.32,'rgba(255,255,255,.26)');
    sheen.addColorStop(.44,'rgba(255,255,255,.04)');
    sheen.addColorStop(.58,'rgba(255,255,255,.20)');
    sheen.addColorStop(1,'rgba(255,255,255,0)');
    c.fillStyle=sheen;c.fillRect(0,0,1000,560);

    // Delicate ice-crystal fracture lines near center
    c.strokeStyle='rgba(255,255,255,.45)';c.lineWidth=1;
    for(let i=0;i<14;i++){
      const cx=240+rand()*520, cy=110+rand()*340, a=rand()*TAU, l=18+rand()*32;
      line(c,[[cx,cy],[cx+Math.cos(a)*l,cy+Math.sin(a)*l],[cx+Math.cos(a+.4)*l*1.4,cy+Math.sin(a+.4)*l*1.4]],'rgba(255,255,255,.35)',1);
    }

    // Soft wind-sculpted snow patches clinging around edges & corners
    for(let i=0;i<22;i++){
      const edge=i%2?rand()*95:H-rand()*95;
      const sx=rand()*1000;
      glowDisc(c,sx,edge,45+rand()*55,'rgba(248,253,255,.68)','rgba(230,244,252,0)');
    }
    // Sparkling snow crystal grain
    for(let i=0;i<4200;i++){
      c.globalAlpha=.22+rand()*.32;
      c.fillStyle=i%3?'#ffffff':'#9cb8ce';
      c.fillRect(rand()*1000,rand()*560,1.4,1.4);
    }
    c.globalAlpha=1;
  } else if(mapId==='dinh') {
    // Realistic Bát Tràng terracotta courtyard bricks with bevels & mortar depth
    for(let y=-1;y<560;y+=44){
      for(let x=((y+1)/44)%2?-48:0;x<1000;x+=96){
        const shade=(rand()-.5)*18;
        c.fillStyle=`rgb(${214+shade|0},${148+shade*.8|0},${102+shade*.6|0})`;
        c.fillRect(x+2,y+2,92,40);
        // Top-left warm bevel highlight & bottom-right shadow
        c.fillStyle='rgba(255,232,188,.20)';c.fillRect(x+2,y+2,92,2.5);c.fillRect(x+2,y+2,2.5,40);
        c.fillStyle='rgba(78,38,24,.22)';c.fillRect(x+2,y+39.5,92,2.5);c.fillRect(x+91.5,y+2,2.5,40);
      }
    }
    // Subtle aged stone dust & warm courtyard vignette
    c.globalAlpha=.30;
    for(let i=0;i<5000;i++){c.fillStyle=i%2?'#8c5234':'#ffdfae';c.fillRect(rand()*1000,rand()*560,rand()*2+.5,.9);}
    c.globalAlpha=1;
  } else if(mapId==='denlong') {
    // Rain-damp Hội An slate flagstones with wet colored lantern reflections
    for(let y=-1;y<560;y+=48){
      for(let x=((y+1)/48)%2?-54:0;x<1000;x+=108){
        const shade=(rand()-.5)*16;
        c.fillStyle=`rgb(${132+shade|0},${161+shade|0},${154+shade|0})`;
        c.fillRect(x+2,y+2,104,44);
        c.fillStyle='rgba(255,250,235,.14)';c.fillRect(x+2,y+2,104,2);
        c.fillStyle='rgba(34,48,54,.24)';c.fillRect(x+2,y+44,104,2.5);
      }
    }
    // Soft wet reflection pools of red/gold silk lanterns on damp stone
    for(let i=0;i<8;i++){
      glowDisc(c,80+i*120,26,65,i%2?'rgba(232,108,82,.16)':'rgba(255,204,112,.16)','rgba(255,180,90,0)');
      glowDisc(c,120+i*120,534,65,i%2?'rgba(255,198,108,.15)':'rgba(104,204,192,.14)','rgba(255,180,90,0)');
    }
    // Wind corridor inlaid stone strip
    c.globalAlpha=.14;c.fillStyle='#3c7e79';
    c.fillRect(W/2-WIND_HALF,0,WIND_HALF*2,H);
    c.globalAlpha=.46;c.setLineDash([6,8]);
    line(c,[[W/2-WIND_HALF,8],[W/2-WIND_HALF,H-8]],'#e2f4ee',1.8);
    line(c,[[W/2+WIND_HALF,8],[W/2+WIND_HALF,H-8]],'#e2f4ee',1.8);
    c.setLineDash([]);c.globalAlpha=1;
  } else if(mapId==='tramsen'){
    // Đầm Sen Trăng Vàng: Moonlit emerald water pavilion with translucent ripples & teak boardwalks
    const pondGrad=c.createRadialGradient(500,280,50,500,280,580);
    pondGrad.addColorStop(0,'#2a6b6c');pondGrad.addColorStop(.55,'#1e5256');pondGrad.addColorStop(1,'#143b42');
    c.fillStyle=pondGrad;c.fillRect(0,0,1000,560);
    // Decorative carved wooden walkway border strips along goal sides
    for(const sx of [0,916]){
      c.fillStyle='#5c3429';c.fillRect(sx,0,84,560);
      for(let y=0;y<560;y+=28){
        c.fillStyle='rgba(255,214,158,.08)';c.fillRect(sx+2,y+2,80,24);
        line(c,[[sx,y],[sx+84,y]],'#381d18',1.5);
      }
    }
    // Delicate lotus ripples & moon sheen on pond surface
    for(let i=0;i<16;i++){
      const rx=120+rand()*760, ry=40+rand()*480;
      oval(c,rx,ry,16+rand()*26,16+rand()*26,null,'rgba(148,232,216,.12)',1.2);
    }
    const moonSheen=c.createLinearGradient(220,0,780,560);
    moonSheen.addColorStop(0,'rgba(255,232,148,0)');moonSheen.addColorStop(.5,'rgba(255,232,148,.13)');moonSheen.addColorStop(1,'rgba(255,232,148,0)');
    c.fillStyle=moonSheen;c.fillRect(0,0,1000,560);
  } else if(mapId==='dinhmay'){
    // Đỉnh Mây Thần Gió: Sun-warmed ancient sandstone temple altar high above the clouds
    for(let y=-1;y<560;y+=56){
      for(let x=((y+1)/56)%2?-50:0;x<1000;x+=100){
        const shade=(rand()-.5)*16;
        c.fillStyle=`rgb(${224+shade|0},${190+shade*.8|0},${142+shade*.6|0})`;
        c.fillRect(x+2,y+2,96,52);
        c.fillStyle='rgba(255,248,224,.24)';c.fillRect(x+2,y+2,96,2.5);
        c.fillStyle='rgba(110,74,48,.18)';c.fillRect(x+2,y+52,96,2.5);
      }
    }
    // Golden sunset glow across sky-altar
    const altarGlow=c.createRadialGradient(500,280,50,500,280,520);
    altarGlow.addColorStop(0,'rgba(255,238,176,.24)');altarGlow.addColorStop(1,'rgba(176,84,54,.16)');
    c.fillStyle=altarGlow;c.fillRect(0,0,1000,560);
    // Carved cloud scroll motifs in the 4 corners
    c.globalAlpha=.35;
    for(const [cx,cy] of [[68,54],[932,54],[68,506],[932,506]]){
      oval(c,cx,cy,26,12,null,'#8f3c2d',2);oval(c,cx+12,cy-5,14,8,null,'#8f3c2d',1.6);
    }
    c.globalAlpha=1;
  } else if(mapId==='nuilua'){
    // Dark basalt volcanic tiles with glowing magma fissure veins
    for(let y=-1;y<560;y+=56){
      for(let x=((y+1)/56)%2?-50:0;x<1000;x+=100){
        const shade=(rand()-.5)*14;
        c.fillStyle=`rgb(${58+shade|0},${38+shade*.7|0},${36+shade*.7|0})`;
        c.fillRect(x+2,y+2,96,52);
        c.fillStyle='rgba(255,140,66,.08)';c.fillRect(x+2,y+2,96,2);
      }
    }
    // Glowing magma fissure cracks in corners
    c.strokeStyle='rgba(255,108,42,.42)';c.lineWidth=2.4;
    for(const pts of [[[0,70],[95,120],[150,82]],[[1000,490],[905,435],[850,478]],[[0,480],[110,450]],[[1000,80],[895,115]]]){
      line(c,pts,'rgba(255,112,44,.42)',2.5);line(c,pts,'rgba(255,222,120,.38)',1);
    }
  } else if(mapId==='bienngoc'){
    // Luminous coral-marble underwater palace floor with caustic light shimmer
    const seaGrad=c.createRadialGradient(500,280,60,500,280,580);
    seaGrad.addColorStop(0,'#237e91');seaGrad.addColorStop(.55,'#196175');seaGrad.addColorStop(1,'#104356');
    c.fillStyle=seaGrad;c.fillRect(0,0,1000,560);
    for(let y=0;y<560;y+=56){
      for(let x=(y/56)%2?-56:0;x<1000;x+=112){
        c.fillStyle='rgba(150,248,245,.05)';c.fillRect(x+2,y+2,108,52);
        c.strokeStyle='rgba(120,232,240,.10)';c.lineWidth=1;c.strokeRect(x+2,y+2,108,52);
      }
    }
    for(let i=0;i<18;i++){
      glowDisc(c,rand()*1000,rand()*560,35+rand()*45,'rgba(155,252,248,.08)','rgba(100,220,235,0)');
    }
  } else if(mapId==='rungtre'){
    // Sunlit jade bamboo-dojo courtyard stone slabs + bamboo rail grooves
    for(let y=-1;y<560;y+=48){
      for(let x=((y+1)/48)%2?-52:0;x<1000;x+=104){
        const shade=(rand()-.5)*14;
        c.fillStyle=`rgb(${194+shade|0},${209+shade|0},${158+shade*.8|0})`;
        c.fillRect(x+2,y+2,100,44);
        c.fillStyle='rgba(255,255,235,.22)';c.fillRect(x+2,y+2,100,2);
        c.fillStyle='rgba(46,74,40,.14)';c.fillRect(x+2,y+44,100,2);
      }
    }
    // Carved vertical guide tracks for the 2 sliding bamboo pillars
    for(const bx of BAMBOO_X){
      c.fillStyle='rgba(48,86,48,.16)';c.fillRect(bx-5,92,10,H-184);
      c.strokeStyle='rgba(48,86,48,.42)';c.lineWidth=1.5;c.setLineDash([5,6]);
      line(c,[[bx,96],[bx,H-96]],'rgba(48,86,48,.42)',1.5);c.setLineDash([]);
    }
  } else if(mapId==='cungtrang'){
    // Starlit indigo moonstone pavilion with gilded constellation tiles
    const mGrad=c.createRadialGradient(500,280,40,500,280,560);
    mGrad.addColorStop(0,'#3b3c75');mGrad.addColorStop(.55,'#2b2d5a');mGrad.addColorStop(1,'#1b1d3d');
    c.fillStyle=mGrad;c.fillRect(0,0,1000,560);
    for(let i=0;i<160;i++){
      c.fillStyle=i%3?'rgba(255,240,175,.28)':'rgba(170,210,255,.26)';
      c.fillRect(rand()*1000,rand()*560,1.6,1.6);
    }
    // Golden crescent emblems in corners
    for(const [cx,cy] of [[66,54],[934,54],[66,506],[934,506]]){
      oval(c,cx,cy,14,14,'rgba(255,224,126,.22)');
      oval(c,cx+5,cy-2,12,12,'#22244a');
    }
  } else if(mapId==='hoangthanh'){
    // Imperial Forbidden Citadel warm sandstone & inlaid golden imperial carpet strip
    for(let y=-1;y<560;y+=56){
      for(let x=((y+1)/56)%2?-50:0;x<1000;x+=100){
        const shade=(rand()-.5)*14;
        c.fillStyle=`rgb(${214+shade|0},${168+shade*.8|0},${108+shade*.6|0})`;
        c.fillRect(x+2,y+2,96,52);
        c.fillStyle='rgba(255,240,192,.22)';c.fillRect(x+2,y+2,96,2);
      }
    }
    c.fillStyle='rgba(148,28,28,.22)';c.fillRect(W/2-58,12,116,H-24);
    c.strokeStyle='rgba(255,216,102,.52)';c.lineWidth=2.2;c.strokeRect(W/2-54,16,108,H-32);
  } else if(mapId==='rungdao'){
    // Sunlit Sakura Shrine stone slabs scattered with delicate pink petals
    for(let y=-1;y<560;y+=48){
      for(let x=((y+1)/48)%2?-52:0;x<1000;x+=104){
        const shade=(rand()-.5)*12;
        c.fillStyle=`rgb(${238+shade|0},${222+shade*.8|0},${210+shade*.7|0})`;
        c.fillRect(x+2,y+2,100,44);
        c.fillStyle='rgba(255,250,248,.35)';c.fillRect(x+2,y+2,100,2);
      }
    }
    for(let i=0;i<90;i++){
      c.save();c.translate(rand()*1000,rand()*560);c.rotate(rand()*TAU);
      oval(c,0,0,4.5,2.4,i%2?'rgba(255,156,192,.55)':'rgba(255,204,224,.6)');
      c.restore();
    }
  } else if(mapId==='thapset'){
    // Sapphire Thunder Spire rune tiles with cyan circuit lines
    for(let y=-1;y<560;y+=56){
      for(let x=((y+1)/56)%2?-50:0;x<1000;x+=100){
        const shade=(rand()-.5)*14;
        c.fillStyle=`rgb(${34+shade|0},${50+shade|0},${78+shade|0})`;
        c.fillRect(x+2,y+2,96,52);
        c.fillStyle='rgba(125,242,255,.08)';c.fillRect(x+2,y+2,96,2);
      }
    }
    c.strokeStyle='rgba(110,242,255,.22)';c.lineWidth=2;
    line(c,[[340,150],[500,280],[660,410]],'rgba(110,242,255,.24)',2.2);
    line(c,[[120,280],[880,280]],'rgba(110,242,255,.14)',1.6);
  } else if(mapId==='samac'){
    // Golden Desert Oasis sandstone mosaic with emerald oasis corner pools
    for(let y=-1;y<560;y+=56){
      for(let x=((y+1)/56)%2?-50:0;x<1000;x+=100){
        const shade=(rand()-.5)*14;
        c.fillStyle=`rgb(${224+shade|0},${189+shade*.8|0},${126+shade*.6|0})`;
        c.fillRect(x+2,y+2,96,52);
        c.fillStyle='rgba(255,246,208,.22)';c.fillRect(x+2,y+2,96,2);
      }
    }
    for(const [ox,oy] of [[32,32],[968,32],[32,528],[968,528]]){
      glowDisc(c,ox,oy,74,'rgba(44,212,188,.34)','rgba(44,212,188,0)');
    }
    c.strokeStyle='rgba(44,184,168,.28)';c.lineWidth=2.5;c.strokeRect(24,24,952,512);
  } else if(mapId==='thienha'){
    // Celestial Galaxy Sky-Bridge with starlight grid & aurora nebula glow
    const gGrad=c.createRadialGradient(500,280,40,500,280,580);
    gGrad.addColorStop(0,'#35236b');gGrad.addColorStop(.55,'#20164a');gGrad.addColorStop(1,'#110b2e');
    c.fillStyle=gGrad;c.fillRect(0,0,1000,560);
    glowDisc(c,260,150,240,'rgba(110,242,255,.14)','rgba(110,242,255,0)');
    glowDisc(c,740,410,240,'rgba(224,102,255,.14)','rgba(224,102,255,0)');
    for(let i=0;i<190;i++){
      c.fillStyle=i%3===0?'rgba(140,245,255,.45)':i%3===1?'rgba(255,232,148,.42)':'rgba(255,180,255,.35)';
      c.fillRect(rand()*1000,rand()*560,1.8,1.8);
    }
  } else {
    // Hội Pháo Hoa: Dark wet granite pier slabs reflecting fireworks overhead
    for(let y=-1;y<560;y+=48){
      for(let x=((y+1)/48)%2?-56:0;x<1000;x+=112){
        const shade=(rand()-.5)*14;
        c.fillStyle=`rgb(${46+shade|0},${62+shade|0},${84+shade|0})`;
        c.fillRect(x+2,y+2,108,44);
        c.fillStyle='rgba(195,220,255,.10)';c.fillRect(x+2,y+2,108,2);
        c.fillStyle='rgba(12,18,30,.36)';c.fillRect(x+2,y+44,108,2.5);
      }
    }
    // Subtle golden reflection sheen down the pier center
    const pierGlow=c.createRadialGradient(500,280,40,500,280,460);
    pierGlow.addColorStop(0,'rgba(255,204,112,.12)');pierGlow.addColorStop(1,'rgba(16,24,42,.22)');
    c.fillStyle=pierGlow;c.fillRect(0,0,1000,560);
  }

  // Ambient occlusion along inner court walls
  const topAO=c.createLinearGradient(0,0,0,34);topAO.addColorStop(0,'rgba(18,22,30,.20)');topAO.addColorStop(1,'rgba(18,22,30,0)');
  c.fillStyle=topAO;c.fillRect(0,0,1000,34);
  const botAO=c.createLinearGradient(0,560,0,526);botAO.addColorStop(0,'rgba(18,22,30,.18)');botAO.addColorStop(1,'rgba(18,22,30,0)');
  c.fillStyle=botAO;c.fillRect(0,526,1000,34);

  // Court lines & center emblem
  c.globalAlpha=.74;
  c.setLineDash([10,9]);line(c,[[500,8],[500,552]],t.line,2.3);c.setLineDash([]);
  for(const d of [0,1]){
    c.save();c.translate(d?1000:0,280);c.scale(d?-1:1,1);
    c.beginPath();c.moveTo(0,-133);c.lineTo(50,-133);c.bezierCurveTo(190,-133,190,133,50,133);c.lineTo(0,133);c.strokeStyle=t.line;c.lineWidth=3;c.stroke();
    arc(c,64,0,3,0,TAU,t.line,3);c.restore();
  }
  oval(c,500,280,79,79,null,t.line,2.2);oval(c,500,280,66,66,null,t.line,1);
  c.save();c.translate(500,280);c.globalAlpha=.44;
  for(let i=0;i<8;i++){c.rotate(TAU/8);poly(c,[[0,-10],[7,-38],[0,-56],[-7,-38]],null,t.accent,2)}
  c.restore();c.globalAlpha=1;

  // REAL SNOWDRIFTS clinging onto the Noel court edges & corners!
  if(mapId==='noel'){
    drawSnowBank(c,0,1000,0,1,1.2);
    drawSnowBank(c,0,1000,560,-1,3.7);
    // Corner snow mounds
    for(const [cx,cy] of [[0,0],[1000,0],[0,560],[1000,560]]){
      glowDisc(c,cx,cy,56,'rgba(248,253,255,.92)','rgba(220,238,248,0)');
    }
    // Delicate hanging icicles along the top timber rail
    c.fillStyle='rgba(218,242,255,.88)';
    for(let x=26;x<980;x+=28){
      const ih=6+(x*17%11);
      poly(c,[[x-3,0],[x+3,0],[x,ih]],'rgba(224,244,255,.88)','rgba(130,175,205,.55)',.8);
    }
  }
  c.restore(); // end court clip

  // Goals with braided nets & brass finials (snow-capped on Noel!)
  for(const x of [0,1000]){
    const sign=x===0?-1:1;
    c.fillStyle=t.rim;c.fillRect(x-4,190,8,180);
    c.fillStyle=t.goal;c.fillRect(x+(sign<0?-21:4),190,17,180);
    for(let i=195;i<=366;i+=13)line(c,[[x+sign*5,i],[x+sign*20,i-5]],t.trim,2);
    for(const y of [190,370]){oval(c,x,y,7.5,7.5,t.trim,INK,2);oval(c,x-1.2,y-1.2,2.2,2.2,cream)}
    if(mapId==='noel'){
      // Snow cap sitting right on top of each goal post
      oval(c,x+sign*9,190,12,5,'#f4fbff','#9ebbd0',1);
      oval(c,x+sign*9,370,11,4.5,'#e8f4fb','#9ebbd0',1);
    }
  }

  // Drum base frames on Sân đình (brass studs + lacquered wood)
  if(mapId==='dinh'){
    for(const y of [0,560]){
      c.fillStyle='#722f29';c.fillRect(DRUM_LEFT,y===0?-14:560,DRUM_RIGHT-DRUM_LEFT,14);
      for(let x=DRUM_LEFT+7;x<DRUM_RIGHT;x+=18){
        line(c,[[x,y],[x+9,y===0?-11:571],[x+18,y]],'#e6ad54',1.7);
        oval(c,x+9,y===0?-4:564,1.8,1.8,'#ffe396');
      }
    }
  }

  // Border scenery: Noel timber cottages & snow-laden pines!
  for(let i=0;i<16;i++){
    const x=19+i*64,bot=!!(i%2);
    if(mapId==='noel'){
      if(i%3===1){
        drawPine(c,x,-18,.82,true);
      } else {
        // Wooden chalet with stone chimney & heavy snow roof
        c.fillStyle='#5c6670';c.fillRect(x+5,-46,5,12);
        c.fillStyle=i%2?'#6b5040':'#7c463b';c.fillRect(x-13,-32,26,17);
        poly(c,[[x-17,-30],[x,-46-(i%2)*2],[x+17,-30]],'#f1f8fd','#8ba8be',1.4);
      }
      if(bot)drawPine(c,x,608,.75,true);
      else star(c,x,590,6.5,2.8,4,0,'#f3ca78',null);
    }
  }
  for(const y of [11,549])for(const x of [13,987]){
    line(c,[[x+(x<500?19:-19),y],[x,y],[x,y+(y<280?18:-18)]],t.line,2.3)
  }
  return image;
}

export function windRibbons(c,wind,now=0) {
  const dir=wind>=0?1:-1, mag=Math.min(1,Math.abs(wind));
  c.save();
  if(mag>.04){
    const count=12;
    for(let i=0;i<count;i++){
      const lane=W/2-WIND_HALF+14+(i/(count-1))*(WIND_HALF*2-28);
      const speed=(100+mag*230)*dir;
      const offset=((now*speed+i*97)%H+H)%H;
      const len=30+mag*46;
      const g=c.createLinearGradient(lane,offset-dir*len,lane,offset+dir*len);
      g.addColorStop(0,'rgba(255,244,210,0)');
      g.addColorStop(.5,`rgba(255,241,196,${(.16+mag*.28).toFixed(3)})`);
      g.addColorStop(1,'rgba(255,244,210,0)');
      c.strokeStyle=g;c.lineWidth=1.9+mag*1.4;
      c.beginPath();c.moveTo(lane,offset-dir*len);
      c.quadraticCurveTo(lane+Math.sin(now*4+i)*6,offset,lane,offset+dir*len);
      c.stroke();
    }
    c.globalAlpha=.16+mag*.26;c.strokeStyle='#fff3cf';c.lineWidth=2.2;
    for(let k=0;k<3;k++){
      const cy=((now*120*dir+k*186)%H+H)%H;
      c.beginPath();c.moveTo(W/2-10,cy-dir*6);c.lineTo(W/2,cy+dir*5);c.lineTo(W/2+10,cy-dir*6);c.stroke();
    }
    c.globalAlpha=1;
  }
  for(const y of [22,538])for(const x of [W/2-WIND_HALF,W/2+WIND_HALF]){
    line(c,[[x-6,y],[x+6,y]],INK,2.2);
    const wave=Math.sin(now*8+x*.05)*3.5*(.3+mag);
    const tailY=y+dir*(10+mag*23);
    poly(c,[
      [x-3,y],[x+3,y],
      [x+4+wave,tailY],[x+wave*.7,tailY-dir*4],[x-4+wave,tailY]
    ],mag>.35?'#de6b4e':'#c98967',INK,1.3);
  }
  c.restore();
}

export function drawSnowTracks(c,tracks) {
  if(!tracks?.length)return;
  c.save();
  for(const tr of tracks){
    const alpha=Math.max(0,1-tr.age/tr.life)*.38;
    c.globalAlpha=alpha;
    c.fillStyle='#88a8c2';
    c.save();c.translate(tr.x,tr.y);c.rotate(tr.ang||0);
    if(tr.skid){
      c.beginPath();c.roundRect(-9,-4,18,8,4);c.fill();
      c.fillStyle='rgba(255,255,255,.55)';c.fillRect(-7,-5,14,1.6);
    } else {
      oval(c,0,0,4.5,2.6,'#84a4be');
    }
    c.restore();
  }
  c.restore();
}

export function drawMapLive(c,mapId,state,now,fx={}) {
  const totalGoals=(state.score?.[0]||0)+(state.score?.[1]||0);
  if(mapId==='noel'){
    // Lit cottage windows + warm orange light spills onto snow + curling chimney smoke!
    const litCount=Math.min(16,4+totalGoals*3);
    c.save();
    for(let i=0;i<16;i++){
      if(i%3===1)continue;
      const x=19+i*64, lit=i<litCount;
      const flicker=lit?.86+.14*Math.sin(now*4.5+i*2.1):1;
      c.fillStyle=lit?'#ffe58a':'#32404d';
      c.globalAlpha=flicker;
      c.fillRect(x-7,-28,5.5,6.5);c.fillRect(x+1.5,-28,5.5,6.5);
      if(lit){
        c.save();c.globalCompositeOperation='lighter';
        glowDisc(c,x,-24,22,'rgba(255,204,106,.34)','rgba(255,180,80,0)');
        // Warm window glow spilling down onto the top snow bank!
        glowDisc(c,x,-4,26,'rgba(255,196,102,.18)','rgba(255,180,80,0)');
        c.restore();
        // Gentle chimney smoke puffs drifting in winter wind
        for(let s=0;s<3;s++){
          const ph=(now*.45+i*.3+s*.33)%1;
          c.globalAlpha=(1-ph)*.26;
          oval(c,x+8+ph*14+Math.sin(now*2+s+i)*3,-48-ph*22,3+ph*5.5,2.5+ph*4,'#e8f3fa');
        }
      }
    }
    // Twinkling warm fairy lights along snow rail
    for(let i=0;i<14;i++){
      const lx=45+i*70, pulse=.45+.55*Math.abs(Math.sin(now*2.2+i*.9));
      c.globalAlpha=pulse;
      oval(c,lx,-10,2.5,2.5,i%2?'#ffe68f':'#8ee6d8');
      oval(c,lx,570,2.5,2.5,i%2?'#8ee6d8':'#ffe68f');
    }
    c.restore();
  } else if(mapId==='dinh'){
    const topP=fx.drumTop||0, botP=fx.drumBottom||0;
    for(const [y,p,sign] of [[0,topP,1],[560,botP,-1]]){
      const bend=Math.sin(p*Math.PI*2.5)*p*10*sign;
      c.save();
      c.strokeStyle=p>.05?'#fff6cc':'#ffe5a3';
      c.lineWidth=5+p*3.5;
      c.beginPath();c.moveTo(DRUM_LEFT,y);c.quadraticCurveTo((DRUM_LEFT+DRUM_RIGHT)/2,y+bend,DRUM_RIGHT,y);c.stroke();
      if(p>.03){
        c.globalCompositeOperation='lighter';
        glowDisc(c,fx.drumX||500,y,40+p*55,`rgba(255,205,96,${(p*.58).toFixed(3)})`,'rgba(255,160,60,0)');
      }
      c.restore();
    }
    // 4 Corner glowing brass braziers casting dancing firelight onto courtyard tiles
    for(const [bx,by] of [[24,24],[976,24],[24,536],[976,536]]){
      const flk=.82+.18*Math.sin(now*11+bx);
      c.save();c.globalCompositeOperation='lighter';
      glowDisc(c,bx,by,54*flk,'rgba(255,155,66,.22)','rgba(255,110,40,0)');
      c.restore();
    }
    for(let i=0;i<16;i+=2){
      const x=19+i*64;
      const sway=Math.sin(now*1.9+i)*.06+(fx.sway||0)*Math.sin(now*11+i)*.22;
      lantern(c,x+10,-37,.54,i%4?'#d75a45':'#ed9e4e',sway);
      lantern(c,x+22,590,.49,'#c8634a',-sway*.85);
      c.save();c.globalCompositeOperation='lighter';
      glowDisc(c,x+10,-35,24,'rgba(255,186,92,.22)','rgba(255,160,70,0)');
      c.restore();
    }
  } else if(mapId==='denlong'){
    for(let i=0;i<16;i+=2){
      const x=19+i*64;
      const sway=Math.sin(now*2.1+i)*.07+(state.wind||0)*.14;
      lantern(c,x+10,-37,.54,i%4?'#d85952':'#f0a656',sway);
      lantern(c,x+22,590,.49,i%4?'#73b2a5':'#dc7956',sway*.8);
      c.save();c.globalCompositeOperation='lighter';
      glowDisc(c,x+10,-35,26,'rgba(255,176,94,.24)','rgba(255,150,70,0)');
      c.restore();
    }
    windRibbons(c,state.wind||0,now);
  } else if(mapId==='tramsen'){
    // Swimming golden koi silhouettes beneath the translucent moonlit water
    for(let k=0;k<3;k++){
      const ang=now*(.42+k*.12)+k*2.1;
      const kx=500+Math.cos(ang)*(260-k*55), ky=280+Math.sin(ang*1.3)*(175-k*30);
      const dir=Math.atan2(Math.cos(ang*1.3)*1.3*(175-k*30),-Math.sin(ang)*(260-k*55));
      c.save();c.translate(kx,ky);c.rotate(dir);c.globalAlpha=.36;
      oval(c,0,0,14,5.5,k%2?'#ff9854':'#ffd275');
      poly(c,[[-12,0],[-21,-5+Math.sin(now*9+k)*3],[-21,5+Math.sin(now*9+k)*3]],'#ffb26b',null);
      c.restore();
    }
    // 2 Bouncing Lotus Pads (Lá Sen Đàn Hồi) with pink blossoms!
    for(let idx=0;idx<LOTUS_PADS.length;idx++){
      const pad=LOTUS_PADS[idx], pulse=idx===0?(fx.lotusTop||0):(fx.lotusBot||0);
      const sc=1+Math.sin(now*2.8+idx*2)*.035+pulse*.22;
      c.save();c.translate(pad.x,pad.y);c.scale(sc,sc);
      // Expanding water ripple rings
      const rip=(now*.7+idx*.5)%1;
      c.strokeStyle=`rgba(148,242,226,${((1-rip)*.42).toFixed(3)})`;c.lineWidth=1.8;
      c.beginPath();c.arc(0,0,pad.r+4+rip*22,0,TAU);c.stroke();
      if(pulse>.04){
        c.save();c.globalCompositeOperation='lighter';
        glowDisc(c,0,0,pad.r+28+pulse*26,`rgba(255,180,210,${(pulse*.65).toFixed(3)})`,'rgba(120,240,210,0)');
        c.restore();
      }
      // Notched emerald lotus pad
      c.fillStyle='#2f8c6e';c.strokeStyle='#153c34';c.lineWidth=2.2;
      c.beginPath();c.moveTo(0,0);c.arc(0,0,pad.r,0.22,TAU-0.22);c.closePath();c.fill();c.stroke();
      // Leaf veins
      c.strokeStyle='rgba(176,245,212,.45)';c.lineWidth=1.2;
      for(let v=1;v<=7;v++){const a=v*TAU/8;line(c,[[0,0],[Math.cos(a)*(pad.r-3),Math.sin(a)*(pad.r-3)]],'rgba(176,245,212,.45)',1.1);}
      // Glowing pink lotus flower crown in center
      for(let p=0;p<6;p++){
        c.save();c.rotate(p*TAU/6+now*.3);
        poly(c,[[0,-2],[4.5,-10],[0,-15],[-4.5,-10]],p%2?'#ff9cb4':'#ffc8d8','#7d2e42',1);
        c.restore();
      }
      oval(c,0,0,4.5,4.5,'#ffe87a','#8f5d24',1.2);
      c.restore();
    }
  } else if(mapId==='dinhmay'){
    // Twin Swirling Sky-Cyclone Vortices (Lốc Xoáy Tầng Mây)
    for(let idx=0;idx<CYCLONES.length;idx++){
      const cyc=CYCLONES[idx], spin=now*3.4*cyc.dir, pulse=fx.cyclonePulse||0;
      c.save();c.translate(cyc.x,cyc.y);
      c.save();c.globalCompositeOperation='lighter';
      glowDisc(c,0,0,cyc.r*.95,`rgba(126,232,224,${(.18+pulse*.24).toFixed(3)})`,'rgba(255,218,128,0)');
      c.restore();
      // 3 swirling spiral wind ribbons
      for(let arm=0;arm<3;arm++){
        c.save();c.rotate(spin+arm*TAU/3);
        c.strokeStyle=arm%2?'rgba(255,244,196,.68)':'rgba(92,224,210,.72)';
        c.lineWidth=2.4;
        c.beginPath();
        for(let s=0;s<=18;s++){
          const t=s/18, a=t*2.4*cyc.dir, rad=10+t*(cyc.r-12);
          const px=Math.cos(a)*rad, py=Math.sin(a)*rad;
          s?c.lineTo(px,py):c.moveTo(px,py);
        }
        c.stroke();c.restore();
      }
      // Outer dotted range boundary
      c.strokeStyle='rgba(255,232,164,.36)';c.lineWidth=1.6;c.setLineDash([5,6]);
      c.beginPath();c.arc(0,0,cyc.r,0,TAU);c.stroke();c.setLineDash([]);
      // Luminous vortex eye
      oval(c,0,0,10,10,'#fff5cc','#2a7b78',2);
      oval(c,0,0,4,4,'#4fe6d2');
      c.restore();
    }
  } else if(mapId==='phaohoa'){
    // Hội Pháo Hoa: Gliding Vòng Lửa Pháo Hoa (Firework Ring) + 2 Carved Stone Lantern Pillars!
    const ry=state.ringY??H/2;
    const rf=fx.ringFlash||0;
    c.save();
    c.globalCompositeOperation='lighter';
    glowDisc(c,W/2,ry,RING_HALF+26+rf*32,`rgba(255,186,78,${(.28+rf*.42).toFixed(3)})`,'rgba(255,110,45,0)');
    // Blazing elliptical Firework Ring seen in perspective along midline
    c.strokeStyle=rf>.1?'#fff7cc':'#ffc957';
    c.lineWidth=4.5+rf*3;
    c.beginPath();c.ellipse(W/2,ry,13,RING_HALF,0,0,TAU);c.stroke();
    c.strokeStyle='#ff6b42';c.lineWidth=2;
    c.beginPath();c.ellipse(W/2,ry,17,RING_HALF+3,0,0,TAU);c.stroke();
    // Orbiting fire sparks around the ring
    for(let k=0;k<8;k++){
      const a=now*3.6+k*TAU/8;
      oval(c,W/2+Math.cos(a)*14,ry+Math.sin(a)*RING_HALF,2.6,2.6,k%2?'#fff6cc':'#ff8a4c');
    }
    c.restore();

    // Two sculpted Stone Lantern Pillars (Trụ Đèn Đá)
    for(let idx=0;idx<PILLARS.length;idx++){
      const pil=PILLARS[idx], pulse=idx===0?(fx.pillarTop||0):(fx.pillarBot||0);
      c.save();c.translate(pil.x,pil.y);
      oval(c,2,6,pil.r+4,pil.r*.6,'rgba(8,12,24,.45)');
      c.globalCompositeOperation='lighter';
      glowDisc(c,0,0,34+pulse*34,`rgba(255,204,102,${(.30+pulse*.45).toFixed(3)})`,'rgba(255,140,60,0)');
      c.globalCompositeOperation='source-over';
      // Octagonal carved granite pedestal + glowing paper window core
      oval(c,0,0,pil.r+pulse*3,pil.r+pulse*3,'#5c697f','#1f2738',2.2);
      oval(c,0,0,pil.r*.62,pil.r*.62,pulse>.1?'#fff6cc':'#ffcb68','#7d4f2e',1.6);
      oval(c,-2,-2,3.5,3.5,'#fffbe6');
      c.restore();
    }
  } else if(mapId==='nuilua'){
    // Rhythmic Volcanic Lava Geysers (Mạch Dung Nham)
    const ph=state.lavaPhase||0, hot=ph>0.62;
    const lp=fx.lavaPulse||0;
    for(const vent of LAVA_VENTS){
      c.save();c.translate(vent.x,vent.y);
      // Outer volcanic crater rim
      oval(c,0,0,vent.r+5,vent.r+5,'#261312','#6e2c1c',2.4);
      const coreR=vent.r*(.52+ph*.44);
      c.save();c.globalCompositeOperation='lighter';
      glowDisc(c,0,0,vent.r*(hot?1.65:1.15)+lp*24,hot?`rgba(255,148,48,${(.48+lp*.35).toFixed(3)})`:`rgba(255,96,36,${(.14+ph*.22).toFixed(3)})`,'rgba(255,60,16,0)');
      c.restore();
      oval(c,0,0,coreR,coreR,hot?'#ffae38':'#9c2f18','#ffdf80',hot?2.5:1.2);
      if(hot){
        // Active roaring lava eruption rings & sparks
        const er=(now*2.6)%1;
        c.strokeStyle=`rgba(255,234,132,${((1-er)*.85).toFixed(3)})`;c.lineWidth=3.2;
        c.beginPath();c.arc(0,0,vent.r*.4+er*vent.r*.85,0,TAU);c.stroke();
        for(let k=0;k<6;k++){
          const a=now*4.2+k*TAU/6, rr=vent.r*(.45+.35*Math.sin(now*7+k));
          oval(c,Math.cos(a)*rr,Math.sin(a)*rr,3.4,3.4,'#fff4b8');
        }
      } else {
        // Charge progress ring so players can read exact eruption rhythm!
        c.strokeStyle='rgba(255,176,78,.58)';c.lineWidth=2.4;
        c.beginPath();c.arc(0,0,vent.r-2,-Math.PI/2,-Math.PI/2+TAU*(ph/0.62));c.stroke();
      }
      c.restore();
    }
  } else if(mapId==='bienngoc'){
    // Ocean Tide Ribbons + Twin Pearl Portals (Ngọc Trai Dịch Chuyển)
    const td=state.tide||0, mag=Math.min(1,Math.abs(td)), dir=td>=0?1:-1;
    c.save();
    for(let i=0;i<6;i++){
      const lx=120+i*152, oy=((now*(55+mag*90)*dir+i*95)%H+H)%H;
      c.strokeStyle=`rgba(146,248,242,${(.12+mag*.16).toFixed(3)})`;c.lineWidth=2;
      c.beginPath();c.moveTo(lx-12,oy-dir*14);c.quadraticCurveTo(lx,oy,lx+12,oy-dir*14);c.stroke();
    }
    c.restore();
    const pf=fx.portalFlash||0;
    for(let pi=0;pi<PEARL_PORTALS.length;pi++){
      const p=PEARL_PORTALS[pi], spin=now*(pi===0?2.6:-2.6);
      c.save();c.translate(p.x,p.y);
      c.save();c.globalCompositeOperation='lighter';
      glowDisc(c,0,0,p.r+24+pf*28,`rgba(116,248,238,${(.34+pf*.48).toFixed(3)})`,'rgba(40,180,220,0)');
      c.restore();
      oval(c,0,0,p.r,p.r,'rgba(14,72,94,.78)','#8ef7ef',2.4);
      c.strokeStyle='#fff5d6';c.lineWidth=2;
      c.beginPath();c.arc(0,0,p.r*.68,spin,spin+4.4);c.stroke();
      c.strokeStyle='#ff9ec4';c.lineWidth=1.8;
      c.beginPath();c.arc(0,0,p.r*.42,-spin*1.3,-spin*1.3+3.6);c.stroke();
      oval(c,0,0,6.5,6.5,'#fff9eb','#65d4dc',1.4);
      for(let k=0;k<4;k++){
        const a=spin+k*TAU/4;
        oval(c,Math.cos(a)*(p.r+3),Math.sin(a)*(p.r+3),3,3,'#e8ffff');
      }
      c.restore();
    }
  } else if(mapId==='rungtre'){
    // 2 Gliding Elastic Bamboo Pillars (Cọc Tre Đàn Hồi)
    const bys=state.bambooY||[175,H-175];
    for(let bi=0;bi<BAMBOO_X.length;bi++){
      const bx=BAMBOO_X[bi], by=bys[bi], bp=bi===0?(fx.bambooL||0):(fx.bambooR||0);
      c.save();c.translate(bx,by);
      oval(c,3,7,BAMBOO_R+4,BAMBOO_R*.65,'rgba(18,36,20,.32)');
      if(bp>.04){
        c.save();c.globalCompositeOperation='lighter';
        glowDisc(c,0,0,BAMBOO_R+28+bp*22,`rgba(176,248,136,${(bp*.62).toFixed(3)})`,'rgba(80,200,100,0)');
        c.restore();
      }
      const sc=1+bp*.22;c.scale(sc,sc);
      oval(c,0,0,BAMBOO_R,BAMBOO_R,'#498c44','#1b3b1c',2.4);
      oval(c,0,0,BAMBOO_R*.68,BAMBOO_R*.68,'#85c969','#2c5c2a',1.4);
      oval(c,-3,-3,4,4,'#e4ffbd');
      // 2 sprouting emerald bamboo leaves
      const sway=Math.sin(now*4+bi*2)*.2;
      for(const s of [-1,1]){
        c.save();c.rotate(s*.7+sway);
        poly(c,[[0,-BAMBOO_R+2],[s*6,-BAMBOO_R-11],[s*2,-BAMBOO_R-2]],'#66b856','#1b3b1c',1.1);
        c.restore();
      }
      c.restore();
    }
  } else if(mapId==='cungtrang'){
    // Full Moon Gravity Well + Shooting Star Orb (Sao Băng Nạp Khí)
    c.save();c.translate(MOON_WELL.x,MOON_WELL.y);
    c.save();c.globalCompositeOperation='lighter';
    glowDisc(c,0,0,MOON_WELL.r,'rgba(255,232,138,.18)','rgba(110,100,220,0)');
    c.restore();
    for(let r=0;r<3;r++){
      const ph=(now*.45+r/3)%1;
      const rad=MOON_WELL.r*(1-ph*.72);
      c.strokeStyle=`rgba(255,234,150,${((1-Math.abs(ph-.5)*2)*.42).toFixed(3)})`;c.lineWidth=1.8;
      c.beginPath();c.arc(0,0,rad,0,TAU);c.stroke();
    }
    c.strokeStyle='rgba(255,226,136,.36)';c.lineWidth=1.6;c.setLineDash([6,7]);
    c.beginPath();c.arc(0,0,MOON_WELL.r,0,TAU);c.stroke();c.setLineDash([]);
    // Central glowing crescent moon emblem
    oval(c,0,0,17,17,'rgba(255,240,168,.55)','#ffe482',1.6);
    oval(c,5,-2,13,13,'#323469');
    c.restore();
    if(state.starOrb){
      const so=state.starOrb, bob=Math.sin(now*5)*4;
      c.save();c.translate(so.x,so.y+bob);
      c.save();c.globalCompositeOperation='lighter';
      glowDisc(c,0,0,34,'rgba(255,235,126,.62)','rgba(255,180,80,0)');
      c.restore();
      star(c,0,0,15,6.5,5,now*2.6,'#fff4a6','#9c6614');
      oval(c,0,0,5,5,'#ffffff');
      c.restore();
    }
  } else if(mapId==='hoangthanh'){
    // Dual Imperial Dragon Speed Gates
    for(const gate of DRAGON_GATES){
      const pulse=.7+.3*Math.sin(now*5+gate.y);
      c.save();c.translate(gate.x,gate.y);
      c.save();c.globalCompositeOperation='lighter';
      glowDisc(c,0,0,gate.half+18,`rgba(255,212,92,${(.22*pulse).toFixed(3)})`,'rgba(255,160,40,0)');
      c.restore();
      c.strokeStyle='#ffe27a';c.lineWidth=4;
      c.beginPath();c.moveTo(0,-gate.half);c.lineTo(0,gate.half);c.stroke();
      for(const sy of [-gate.half,gate.half]){
        oval(c,0,sy,9,9,'#b82622','#ffe27a',2.2);
        star(c,0,sy,5,2,4,now*2,'#fff5c4',null);
      }
      c.restore();
    }
  } else if(mapId==='rungdao'){
    // Gentle drifting sakura breeze ribbons + blooming elastic Sakura Pads
    const breeze=Math.sin(now*1.7);
    c.save();
    for(let i=0;i<7;i++){
      const px=300+i*66, py=((now*55*(breeze>=0?1:-1)+i*83)%H+H)%H;
      c.save();c.translate(px,py);c.rotate(now*2.5+i);
      oval(c,0,0,5,2.6,'rgba(255,162,196,.72)');c.restore();
    }
    c.restore();
    for(const pad of SAKURA_PADS){
      c.save();c.translate(pad.x,pad.y);
      oval(c,2,5,pad.r+2,pad.r*.75,'rgba(60,24,38,.22)');
      for(let k=0;k<5;k++){
        c.save();c.rotate(now*.5+k*TAU/5);
        oval(c,0,-pad.r*.52,pad.r*.42,pad.r*.56,'#ff9ec4','#a8446b',1.6);
        c.restore();
      }
      oval(c,0,0,7.5,7.5,'#ffe885','#b06a14',1.5);
      c.restore();
    }
  } else if(mapId==='thapset'){
    // Crackling Electrified Tesla Pylons + periodic storm arcs
    for(let i=0;i<THUNDER_PYLONS.length;i++){
      const py=THUNDER_PYLONS[i], pulse=.65+.35*Math.sin(now*11+i*2);
      c.save();c.translate(py.x,py.y);
      c.save();c.globalCompositeOperation='lighter';
      glowDisc(c,0,0,py.r+28,`rgba(110,242,255,${(.32*pulse).toFixed(3)})`,'rgba(40,140,255,0)');
      c.restore();
      oval(c,0,0,py.r,py.r,'#233c5e','#7df2ff',2.4);
      oval(c,0,0,py.r*.55,py.r*.55,'#d6fcff','#38a8e8',1.6);
      for(let k=0;k<3;k++){
        const a=now*5.5+k*TAU/3;
        line(c,[[Math.cos(a)*8,Math.sin(a)*8],[Math.cos(a+.25)*(py.r+7),Math.sin(a+.25)*(py.r+7)]],'#a8f8ff',1.8);
      }
      c.restore();
    }
  } else if(mapId==='samac'){
    // Twin Shifting Golden Sand Whirls
    const flip=Math.sin((state.elapsed??now)*0.55)>=0?1:-1;
    for(const wh of SAND_WHIRLS){
      const dir=wh.dir*flip;
      c.save();c.translate(wh.x,wh.y);
      c.save();c.globalCompositeOperation='lighter';
      glowDisc(c,0,0,wh.r,'rgba(255,214,102,.18)','rgba(255,190,80,0)');
      c.restore();
      for(let r=0;r<3;r++){
        const rad=wh.r*(.35+r*.28), a=now*dir*(2.4+r*.6)+r*2;
        c.strokeStyle=r===2?'rgba(98,232,212,.52)':'rgba(255,222,126,.55)';c.lineWidth=2.2;
        c.beginPath();c.arc(0,0,rad,a,a+2.3);c.stroke();
      }
      oval(c,0,0,8,8,'#ffe382','#7a5216',1.5);
      c.restore();
    }
  } else if(mapId==='thienha'){
    // Twin Aurora Star Portals
    const pf=fx.portalFlash||0;
    for(let si=0;si<STAR_GATES.length;si++){
      const sg=STAR_GATES[si], spin=now*(si===0?2.8:-2.8);
      c.save();c.translate(sg.x,sg.y);
      c.save();c.globalCompositeOperation='lighter';
      glowDisc(c,0,0,sg.r+28+pf*28,`rgba(148,118,255,${(.38+pf*.45).toFixed(3)})`,'rgba(100,242,255,0)');
      c.restore();
      oval(c,0,0,sg.r,sg.r,'rgba(18,12,48,.84)','#8cf5ff',2.4);
      c.strokeStyle='#e08cff';c.lineWidth=2.2;
      c.beginPath();c.arc(0,0,sg.r*.7,spin,spin+4.5);c.stroke();
      star(c,0,0,10,4,4,-spin*1.4,'#fff4b8','#6ef2ff');
      c.restore();
    }
  }

  // Universal Goal Shields (Khiên Trấn Gôn)
  if(state.shields){
    for(let team=0;team<2;team++){
      if(!state.shields[team])continue;
      const gx=team===0?14:W-14;
      const pulse=.7+.3*Math.sin(now*6+team);
      c.save();
      c.globalCompositeOperation='lighter';
      c.strokeStyle=`rgba(100,245,168,${(.68*pulse).toFixed(3)})`;
      c.lineWidth=7;
      c.beginPath();c.moveTo(gx,H/2-GOAL_HALF+8);c.lineTo(gx,H/2+GOAL_HALF-8);c.stroke();
      c.strokeStyle='#e8fff2';c.lineWidth=2.5;
      c.beginPath();c.moveTo(gx,H/2-GOAL_HALF+10);c.lineTo(gx,H/2+GOAL_HALF-10);c.stroke();
      glowDisc(c,gx,H/2,58,'rgba(98,245,168,.26)','rgba(80,220,150,0)');
      c.restore();
    }
  }

  // Universal Arena Linh Phù Power-Up Orbs
  if(state.powerup){
    const pu=state.powerup;
    const def=POWERUPS.find(x=>x.id===pu.kind)||{color:'#ffe066',name:''};
    const bob=Math.sin(now*4.5)*4;
    c.save();c.translate(pu.x,pu.y+bob);
    c.save();c.globalCompositeOperation='lighter';
    glowDisc(c,0,0,34,def.color+'66','rgba(255,255,255,0)');
    c.restore();
    // Outer countdown ring
    const rem=Math.max(0,Math.min(1,(pu.ttl||0)/11));
    c.strokeStyle='rgba(20,24,32,.48)';c.lineWidth=4;
    c.beginPath();c.arc(0,0,22,0,TAU);c.stroke();
    c.strokeStyle=def.color;c.lineWidth=3.2;
    c.beginPath();c.arc(0,0,22,-Math.PI/2,-Math.PI/2+TAU*rem);c.stroke();
    // Core orb
    oval(c,0,0,16.5,16.5,'#1d2432',def.color,2.2);
    if(pu.kind==='speed'){
      // Lightning bolt
      poly(c,[[2,-10],[-6,1],[0,1],[-3,10],[6,-1],[0,-1]],def.color,'#ffffff',1);
    } else if(pu.kind==='giant'){
      // Golden Fan icon
      poly(c,[[-9,5],[0,-9],[9,5],[0,8]],def.color,'#ffffff',1);
    } else if(pu.kind==='shield'){
      // Hex Shield icon
      poly(c,[[0,-9],[8,-4],[6,6],[0,10],[-6,6],[-8,-4]],def.color,'#ffffff',1.1);
    } else {
      // Flame icon
      poly(c,[[0,-10],[6,-1],[4,8],[0,5],[-4,8],[-6,-1]],def.color,'#fff3a8',1.1);
    }
    c.restore();
  }
}

export function drawDiegeticHUD(c,state,now,localIndex,aim,showAim,chargeReadyAge=0) {
  const localPlayer=state.players[localIndex];
  const localTeam=localPlayer?.team??0;

  if(state.lastLight){
    const frac=Math.max(0,Math.min(1,(state.finalRemaining||0)/5));
    c.save();
    c.strokeStyle='rgba(26,20,28,.48)';c.lineWidth=8;
    c.beginPath();c.arc(500,280,79,0,TAU);c.stroke();
    c.globalCompositeOperation='lighter';
    c.strokeStyle=frac<.35?'#ff6b4a':'#ffd466';c.lineWidth=6;
    c.beginPath();c.arc(500,280,79,-Math.PI/2,-Math.PI/2+TAU*frac);c.stroke();
    glowDisc(c,500+Math.cos(-Math.PI/2+TAU*frac)*79,280+Math.sin(-Math.PI/2+TAU*frac)*79,18,'rgba(255,220,115,.85)','rgba(255,120,60,0)');
    c.restore();
  } else if(state.golden){
    c.save();c.globalCompositeOperation='lighter';
    const pulse=.55+.45*Math.sin(now*6);
    c.strokeStyle=`rgba(255,214,96,${(.35+pulse*.35).toFixed(3)})`;c.lineWidth=4+pulse*2;
    c.beginPath();c.arc(500,280,79+pulse*3,0,TAU);c.stroke();
    c.restore();
  }

  if(localPlayer){
    const p=localPlayer;
    const held=state.ball.heldBy===localIndex||(state.extraBalls||[]).some(b=>b.heldBy===localIndex);
    const dashMax=DASH_COOLDOWN*(p.buffs?.includes('fastDash')?.65:1);
    const dashFrac=1-Math.min(1,(p.dashCd||0)/dashMax);
    const ultReady=(p.spirit||0)>=100||p.ultArmed;

    c.save();
    arc(c,p.x,p.y+2,29,0,TAU,held?'#ffe766':ultReady?'#ffbe4f':'rgba(255,241,199,.62)',held||ultReady?3:2);
    if(dashFrac<1){
      arc(c,p.x,p.y+2,34,Math.PI*.15,Math.PI*.15+Math.PI*.7*dashFrac,'#7ce3d6',2.8);
    } else {
      arc(c,p.x,p.y+2,34,Math.PI*.15,Math.PI*.85,'rgba(124,227,214,.48)',2);
    }
    if(showAim){
      const ang=Math.atan2(aim.y,aim.x), ch=p.charge||0;
      const len=52+ch*58, spread=.24-ch*.11;
      const g=c.createRadialGradient(p.x,p.y,18,p.x,p.y,len+24);
      const hot=ch>=.92||p.ultArmed;
      g.addColorStop(0,p.ultArmed?'rgba(255,142,68,.50)':hot?'rgba(255,212,92,.44)':'rgba(255,243,205,.28)');
      g.addColorStop(1,'rgba(255,210,110,0)');
      c.fillStyle=g;c.beginPath();c.moveTo(p.x,p.y);
      c.arc(p.x,p.y,len+22,ang-spread,ang+spread);c.closePath();c.fill();
      c.strokeStyle=p.ultArmed?'#ff914d':hot?'#ffcf54':'rgba(255,242,204,.72)';
      c.lineWidth=hot?2.8:2;c.setLineDash([5,5]);
      c.beginPath();c.moveTo(p.x+Math.cos(ang)*30,p.y+Math.sin(ang)*30);
      c.lineTo(p.x+Math.cos(ang)*(len+16),p.y+Math.sin(ang)*(len+16));c.stroke();
      c.setLineDash([]);
    }
    if(chargeReadyAge>0&&chargeReadyAge<.35){
      const k=chargeReadyAge/.35;
      c.globalAlpha=1-k;
      arc(c,p.x,p.y-6,24+k*34,0,TAU,'#ffe27a',3.5*(1-k));
    }
    c.restore();
  }

  // Catch pocket radial timer around any held lantern
  const balls=state.extraBalls?.length?[state.ball,...state.extraBalls]:[state.ball];
  for(const b of balls){
    if(b.heldBy!==-1){
      const holder=state.players[b.heldBy];
      const rem=Math.max(0,1-(holder?.pocketTime||0)/0.52);
      c.save();
      c.strokeStyle='rgba(36,28,36,.55)';c.lineWidth=5;
      c.beginPath();c.arc(b.x,b.y,21,0,TAU);c.stroke();
      c.strokeStyle=rem<.32?'#ff5b42':'#ffe268';c.lineWidth=4;
      c.beginPath();c.arc(b.x,b.y,21,-Math.PI/2,-Math.PI/2+TAU*rem);c.stroke();
      c.restore();
    }
  }
}

export function drawLightingAndBloom(c,mapId,state,balls,now,goalFlash=0) {
  const heat=Math.min(1,(state.rally||0)/10);
  c.save();
  c.globalCompositeOperation='lighter';
  for(const ball of balls){
    const spd=Math.hypot(ball.vx||0,ball.vy||0);
    const r=76+spd*.09+heat*48+(ball.firework?36:0);
    const core=ball.firework?'rgba(255,148,68,.38)':heat>.55?'rgba(255,155,74,.28)':mapId==='noel'?'rgba(255,232,148,.24)':'rgba(255,198,108,.26)';
    glowDisc(c,ball.x,ball.y,r,core,'rgba(255,180,90,0)');
    for(const gx of [0,W]){
      const dist=Math.hypot(ball.x-gx,ball.y-H/2);
      if(dist<260){
        const danger=Math.pow(1-dist/260,2);
        glowDisc(c,gx,H/2,120+danger*65,`rgba(255,112,76,${(danger*.30).toFixed(3)})`,'rgba(255,100,60,0)');
      }
    }
  }
  if(goalFlash>0){
    const gx=state.lastScorer===0?W:0;
    glowDisc(c,gx,H/2,260+goalFlash*160,`rgba(255,226,132,${(goalFlash*.55).toFixed(3)})`,'rgba(255,160,70,0)');
  }
  c.restore();

  const drama=(state.lastLight||state.golden)?.36:mapId==='phaohoa'?.22:.14;
  c.save();
  const vig=c.createRadialGradient(W/2,H/2,W*.30,W/2,H/2,W*.66);
  vig.addColorStop(0,'rgba(0,0,0,0)');
  vig.addColorStop(1,`rgba(10,14,24,${drama.toFixed(2)})`);
  c.fillStyle=vig;c.fillRect(-66,-60,1132,680);
  c.restore();
}

const teamPalette = [
  {coat:'#e57147',shadow:'#a9483a',fur:'#ffda88',cloth:'#f6ba69',fringe:'#fdf1ba'},
  {coat:'#468c95',shadow:'#3e566f',fur:'#c0dfb4',cloth:'#84c5b4',fringe:'#fae5ae'}
];
const colorChoices=['#df7455','#639387','#9a718e','#3d8298','#c79855','#6976a0'];
function skinColor(value,fallback) {
  if(typeof value!=='string'||value==='default'||value==='base')return fallback;
  if(/^#[0-9a-f]{3,8}$/i.test(value))return value;
  let hash=0;for(const letter of value)hash=(hash*31+letter.charCodeAt(0))>>>0;
  return colorChoices[hash%colorChoices.length];
}
function skinSpec(value,fallbackColor,fallbackStyle='hoi',fallbackAccent='#f7d07a') {
  if(value&&typeof value==='object')return {color:skinColor(value.color,fallbackColor),style:value.style||fallbackStyle,accent:skinColor(value.accent,fallbackAccent)};
  return {color:skinColor(value,fallbackColor),style:fallbackStyle,accent:fallbackAccent};
}

export function drawFan(c,x,y,ang,op,k,fanSpec,charge=0,ultArmed=false,time=0) {
  const spec=skinSpec(fanSpec,'#ebc882','tre','#8c5a32');
  const fanColor=ultArmed?'#ffcb5e':spec.color, acc=spec.accent, st=spec.style;
  c.save();c.translate(x,y);c.rotate(ang);c.scale(k,k);
  const spread=.3+op*.69;const edge=[];
  for(let i=0;i<=8;i++){const a=-spread+spread*i/4,r=35+(i%2?-.8:1.3);edge.push([Math.cos(a)*r,Math.sin(a)*r]);}
  if(charge>.2||ultArmed){
    c.save();c.globalCompositeOperation='lighter';
    const r=ultArmed?46:26+charge*18;
    glowDisc(c,18,0,r,ultArmed?'rgba(255,156,64,.65)':`rgba(255,214,102,${(charge*.48).toFixed(3)})`,'rgba(255,168,68,0)');
    c.restore();
  }
  if(st==='sen'){
    // Quạt cánh sen: Sculpted multi-layered blooming lotus petals
    for(let i=-2;i<=2;i++){
      c.save();c.rotate(i*spread*.44);
      poly(c,[[0,0],[16,-7],[34,-4],[41,0],[34,4],[16,7]],i%2?acc:fanColor,INK,1.6);
      line(c,[[4,0],[33,0]],'#b04665',1);
      c.restore();
    }
    oval(c,6,0,5,5,'#ffe87a',INK,1.4);
  } else if(st==='bang'){
    // Quạt băng lam: Faceted crystalline snowflake frost shards
    for(let i=-2;i<=2;i++){
      c.save();c.rotate(i*spread*.45);
      const len=i===0?42:Math.abs(i)===1?37:31;
      poly(c,[[0,0],[14,-4.5],[len,0],[14,4.5]],i%2?acc:fanColor,'#1c3f57',1.6);
      line(c,[[5,0],[len-4,0]],'#ffffff',1.3);
      c.restore();
    }
    star(c,12,0,6.5,2.8,4,time*2,'#ffffff','#2a6a8a');
  } else if(st==='batieu'){
    // Quạt Ba Tiêu Lửa: Huge curved serrated tropical leaf burning with live flame tips
    poly(c,[[-4,0],[10,-16],[22,-20],[28,-12],[39,-16],[45,-5],[41,0],[45,5],[39,16],[28,12],[22,20],[10,16]],fanColor,INK,2);
    poly(c,[[6,0],[18,-10],[35,-8],[38,0],[35,8],[18,10]],acc,null);
    line(c,[[-6,0],[40,0]],'#fff3b8',2.4);
    for(let i=-1;i<=1;i++){
      const fl=4+Math.sin(time*14+i*2)*2.5;
      oval(c,43,i*11,fl,3.5,'rgba(255,232,110,.85)');
    }
  } else if(st==='nguyet'){
    // Trăng Khuyết Đao Quạt: Crescent moon silver-indigo blade with glowing starlight runes
    c.save();
    c.fillStyle=fanColor;c.strokeStyle=INK;c.lineWidth=2;
    c.beginPath();c.arc(10,0,28,-spread*1.05,spread*1.05);
    c.arc(18,0,18,spread*.9,-spread*.9,true);c.closePath();c.fill();c.stroke();
    // Silver razor crescent rim
    c.strokeStyle=acc;c.lineWidth=3;
    c.beginPath();c.arc(10,0,27,-spread*.98,spread*.98);c.stroke();
    // Glowing star rune at midpoint
    star(c,29,0,5.5,2.2,4,time*2.5,'#fff7cc',INK);
    line(c,[[-5,0],[24,0]],acc,2);
    c.restore();
  } else if(st==='trongdong'){
    // Quạt Trống Đồng: Ceremonial Đông Sơn bronze sun-disc with 12-ray Lạc Việt star
    oval(c,18,0,22,22,fanColor,INK,2.2);
    oval(c,18,0,17,17,null,acc,2);
    oval(c,18,0,12,12,'#8f6224',INK,1.3);
    star(c,18,0,11,4.5,8,time*.7,'#ffe48f',INK);
    oval(c,18,0,3.2,3.2,'#fff8d6');
  } else if(st==='phongthan'){
    // Quạt Phong Thần: Sweeping layered phoenix/peacock wind plumes with gold eye spots
    for(let i=-3;i<=3;i++){
      c.save();c.rotate(i*spread*.31);
      const len=41-Math.abs(i)*2.5;
      poly(c,[[0,0],[14,-4],[len-4,-5],[len,0],[len-4,5],[14,4]],i%2?'#299e8e':fanColor,INK,1.5);
      oval(c,len-9,0,4.5,2.6,acc,'#1e4c48',1);
      oval(c,len-8,0,1.8,1.3,'#243d52');
      c.restore();
    }
  } else if(st==='kim'){
    // Quạt Kim Ngân: Royal gold folding fan with crimson lacquer band & silk tassel
    poly(c,[[-4,0],...edge],fanColor,INK,1.9);
    const inner=edge.map(([ex,ey])=>[ex*.76,ey*.76]);
    poly(c,[[4,0],...inner],acc,null);
    for(let i=0;i<edge.length;i++)line(c,[[0,0],[edge[i][0]*.96,edge[i][1]*.96]],'#fff3be',1.3);
    line(c,[[-6,0],[-14,5+Math.sin(time*8)*2]],acc,2.4);
  } else if(st==='mythic_phoenixfan'){
    // Quạt Phụng Hoàng Lửa (Tuyệt Sắc): Blazing layered phoenix wing plumes + golden embers
    c.save();c.globalCompositeOperation='lighter';
    glowDisc(c,20,0,28,'rgba(255,148,54,.45)','rgba(255,90,30,0)');
    c.restore();
    for(let i=-3;i<=3;i++){
      c.save();c.rotate(i*spread*.31);
      const len=43-Math.abs(i)*2.6;
      poly(c,[[0,0],[14,-4.5],[len-4,-5],[len+2,0],[len-4,5],[14,4.5]],i%2?'#ff7c2b':fanColor,INK,1.5);
      poly(c,[[8,0],[len-6,-2.4],[len-1,0],[len-6,2.4]],acc,null);
      c.restore();
    }
    star(c,14,0,6.5,2.6,4,time*4,'#fff4b8','#a82610');
  } else if(st==='mythic_starfan'){
    // Quạt Tinh Hà Trăng Sao (Tuyệt Sắc): Celestial crystal folding fan with starlight crescent
    c.save();c.globalCompositeOperation='lighter';
    glowDisc(c,20,0,28,'rgba(125,242,255,.42)','rgba(110,80,255,0)');
    c.restore();
    poly(c,[[-4,0],...edge],fanColor,'#8cf5ff',2);
    const inner=edge.map(([ex,ey])=>[ex*.72,ey*.72]);
    poly(c,[[4,0],...inner],'#22246e',null);
    for(let i=0;i<edge.length;i++)line(c,[[0,0],[edge[i][0]*.96,edge[i][1]*.96]],acc,1.2);
    star(c,23,-4,5.5,2.1,4,time*3,'#fff7cc',null);
    star(c,26,7,3.8,1.5,4,-time*3.5,'#8cf5ff',null);
  } else if(st==='supreme_emperorfan'){
    // Thiên Đế Thái Cực Phiến (Chí Tôn): Radiant golden Bagua-Taiji imperial fan
    c.save();c.globalCompositeOperation='lighter';
    glowDisc(c,20,0,34,'rgba(255,222,102,.58)','rgba(66,245,212,0)');
    c.restore();
    poly(c,[[-4,0],...edge],'#1c1428','#ffe070',2.2);
    const mid=edge.map(([ex,ey])=>[ex*.85,ey*.85]);
    poly(c,[[2,0],...mid],fanColor,null);
    for(let i=0;i<edge.length;i++)line(c,[[0,0],[edge[i][0]*.96,edge[i][1]*.96]],i%2?'#fff6cc':acc,1.4);
    c.save();c.translate(21,0);c.rotate(time*2.6);
    oval(c,0,0,10.5,10.5,'#1c1428','#ffe885',1.8);
    c.fillStyle='#fff6cc';c.beginPath();c.arc(0,0,9.5,-Math.PI/2,Math.PI/2);c.fill();
    oval(c,0,-4.5,2.2,2.2,'#1c1428');oval(c,0,4.5,2.2,2.2,'#fff6cc');
    c.restore();
    star(c,34,0,6.5,2.4,4,time*5,acc,null);
  } else if(st==='supreme_voidfan'){
    // Hồng Mông Nhật Thực Phiến (Chí Tôn): Obsidian-gold eclipse blade fan with corona rays
    c.save();c.globalCompositeOperation='lighter';
    glowDisc(c,21,0,35,'rgba(255,204,88,.55)','rgba(130,66,255,0)');
    c.restore();
    poly(c,[[-4,0],...edge],'#120e1a','#ffcf5c',2.3);
    for(let i=0;i<edge.length;i++)line(c,[[0,0],[edge[i][0]*.98,edge[i][1]*.98]],i%2?'#ffcf5c':'#9c6eff',1.5);
    c.save();c.translate(22,0);
    oval(c,0,0,12,12,'#ffcf5c','#fff4c4',1.8);
    oval(c,1.8,0,9.5,9.5,'#0b0812',null);
    for(let k=0;k<4;k++){
      const a=time*4+k*TAU/4;
      star(c,Math.cos(a)*15,Math.sin(a)*15,4,1.5,4,time*6,'#fff5c4',null);
    }
    c.restore();
  } else if(st==='collab_heartfan'){
    // Quạt Tim Đôi Bubu Dudu (Hợp Tác): Pastel heart-shaped plush fan with floating mini hearts
    c.save();c.globalCompositeOperation='lighter';
    glowDisc(c,21,0,30,'rgba(255,162,196,.48)','rgba(255,225,130,0)');
    c.restore();
    poly(c,[[-4,0],...edge],'#fff4f8','#4a3228',2);
    const mid=edge.map(([ex,ey])=>[ex*.82,ey*.82]);
    poly(c,[[3,0],...mid],fanColor,null);
    for(let i=0;i<edge.length;i++)line(c,[[0,0],[edge[i][0]*.92,edge[i][1]*.92]],i%2?'#fff6e8':acc,1.2);
    drawHeart(c,22,0,9.5,'#ff6e9c','#4a3228',1.5);
    drawHeart(c,22,-1,4.8,'#ffe382',null);
    const hb=Math.sin(time*5)*2.5;
    drawHeart(c,34,-6+hb,3.6,'#ff9eb8',null);
    drawHeart(c,34,7-hb,3.2,'#ffe382',null);
  } else {
    // Quạt mo tre: Classic woven bamboo fan
    poly(c,[[-4,0],...edge],fanColor,INK,1.8);
    for(let i=0;i<edge.length;i++)line(c,[[0,0],[edge[i][0]*.96,edge[i][1]*.96]],i%2?acc:'#ffdf9b',1.2);
  }
  line(c,[[-7,0],[3,0]],'#6e4635',3.2);oval(c,-1,0,1.9,1.9,cream);c.restore();
}

function drawAura(c,spec,time){
  const st=spec.style, col=spec.color, acc=spec.accent;
  c.save();
  c.globalCompositeOperation='lighter';
  glowDisc(c,0,6,34,col+'44','rgba(0,0,0,0)');
  c.globalCompositeOperation='source-over';
  if(st==='hoa'){
    // Orbiting pink peach blossoms
    for(let i=0;i<6;i++){
      const a=time*2.2+i*TAU/6, px=Math.cos(a)*26, py=6+Math.sin(a)*10;
      c.save();c.translate(px,py);c.rotate(a*2);
      oval(c,0,0,4.5,2.6,i%2?col:acc,'#8a3852',.9);c.restore();
    }
  } else if(st==='tuyet'){
    // Spinning frost diamond crystals
    c.strokeStyle='rgba(168,242,255,.55)';c.lineWidth=1.5;
    c.beginPath();c.ellipse(0,7,26,9.5,0,0,TAU);c.stroke();
    for(let i=0;i<5;i++){
      const a=-time*2.4+i*TAU/5, px=Math.cos(a)*26, py=7+Math.sin(a)*9.5;
      star(c,px,py,5,2.2,4,time*3+i,i%2?acc:col,'#21607a');
    }
  } else if(st==='lua'){
    // Swirling phoenix fire embers
    c.strokeStyle='rgba(255,146,56,.62)';c.lineWidth=2.2;
    c.beginPath();c.ellipse(0,7,25,9,0,time*4,time*4+4.2);c.stroke();
    for(let i=0;i<7;i++){
      const a=time*3.5+i*TAU/7, px=Math.cos(a)*25, py=6+Math.sin(a)*9-Math.abs(Math.sin(time*5+i))*6;
      oval(c,px,py,3.2,3.2,i%2?acc:col);
    }
  } else if(st==='rong'){
    // Majestic golden dragon-cloud halo
    c.strokeStyle=col;c.lineWidth=2.4;
    c.beginPath();c.ellipse(0,7,28,10.5,0,time*2.5,time*2.5+4.6);c.stroke();
    c.strokeStyle=acc;c.lineWidth=1.8;
    c.beginPath();c.ellipse(0,7,23,8.5,0,-time*3,-time*3+3.8);c.stroke();
    for(let i=0;i<4;i++){
      const a=time*2.8+i*TAU/4, px=Math.cos(a)*28, py=7+Math.sin(a)*10.5;
      star(c,px,py,5.2,2.2,4,time*2,col,INK);
    }
  } else if(st==='gio'){
    // Làn Gió Đồng Quê (Cơ bản): Gentle mint breeze arcs
    c.strokeStyle='rgba(108,217,196,.62)';c.lineWidth=1.8;
    c.beginPath();c.ellipse(0,7,24,8.5,0,time*2.4,time*2.4+3.4);c.stroke();
    c.beginPath();c.ellipse(0,7,18,6.5,0,-time*2.8,-time*2.8+2.6);c.stroke();
  } else if(st==='mythic_nebula'){
    // Hào Quang Tinh Vân (Tuyệt Sắc): Counter-rotating galaxy rings + rising stardust
    c.save();c.globalCompositeOperation='lighter';
    glowDisc(c,0,7,38,'rgba(141,107,255,.42)','rgba(114,242,255,0)');
    c.strokeStyle=col;c.lineWidth=2.4;
    c.beginPath();c.ellipse(0,7,30,11,0,time*2.6,time*2.6+5.1);c.stroke();
    c.strokeStyle=acc;c.lineWidth=1.8;
    c.beginPath();c.ellipse(0,7,23,8.5,0,-time*3.4,-time*3.4+4.5);c.stroke();
    for(let i=0;i<6;i++){
      const ph=(time*.9+i/6)%1, a=time*2.2+i*TAU/6;
      star(c,Math.cos(a)*27,7+Math.sin(a)*10-ph*24,4.2*(1-ph*.5),1.6,4,time*4+i,i%2?acc:'#fff4cc',null);
    }
    c.restore();
  } else if(st==='mythic_phoenix_aura'){
    // Hào Quang Phượng Vũ (Tuyệt Sắc): Blazing twin fire rings + spiraling flame plumes
    c.save();c.globalCompositeOperation='lighter';
    glowDisc(c,0,6,40,'rgba(255,108,42,.48)','rgba(255,220,88,0)');
    c.strokeStyle='#ff5b2e';c.lineWidth=2.8;
    c.beginPath();c.ellipse(0,7,30,11,0,time*3.6,time*3.6+5.2);c.stroke();
    c.strokeStyle='#ffe570';c.lineWidth=2;
    c.beginPath();c.ellipse(0,7,24,8.8,0,-time*4.2,-time*4.2+4.2);c.stroke();
    for(let i=0;i<6;i++){
      const ph=(time*1.1+i/6)%1, a=time*3.4+i*TAU/6;
      oval(c,Math.cos(a)*26,7+Math.sin(a)*9.5-ph*26,3.8*(1-ph*.4),5.2*(1-ph*.4),i%2?'#ffe570':'#ff6629');
    }
    c.restore();
  } else if(st==='supreme_taiji'){
    // Pháp Trận Thái Cực Chí Tôn: Sacred rotating golden Bagua mandala + ascending light pillars
    c.save();c.globalCompositeOperation='lighter';
    glowDisc(c,0,7,46,'rgba(255,214,89,.52)','rgba(66,245,212,0)');
    c.strokeStyle='#ffd659';c.lineWidth=2.6;
    c.beginPath();c.ellipse(0,7,33,12.5,0,0,TAU);c.stroke();
    c.strokeStyle='#42f5d4';c.lineWidth=1.8;
    c.beginPath();c.ellipse(0,7,25,9.5,0,time*2,time*2+5.2);c.stroke();
    // 8 rotating golden trigram nodes + rising sacred beams
    for(let i=0;i<8;i++){
      const a=time*1.6+i*TAU/8, px=Math.cos(a)*31, py=7+Math.sin(a)*11.5;
      star(c,px,py,4.8,1.8,4,time*4+i,i%2?'#42f5d4':'#fff4b8',null);
      if(i%2===0){
        const bh=18+Math.sin(time*5+i)*8;
        line(c,[[px,py],[px,py-bh]],'rgba(255,236,148,.48)',2.2);
      }
    }
    c.restore();
  } else if(st==='supreme_cosmos_aura'){
    // Thiên Hà Hồng Mông Chí Tôn: Obsidian-gold eclipse mandala + orbiting cosmic orbs
    c.save();c.globalCompositeOperation='lighter';
    glowDisc(c,0,7,46,'rgba(125,92,255,.52)','rgba(255,207,92,0)');
    c.strokeStyle='#ffcf5c';c.lineWidth=2.8;
    c.beginPath();c.ellipse(0,7,33,12.5,0,time*2.2,time*2.2+5.4);c.stroke();
    c.strokeStyle='#b48aff';c.lineWidth=2;
    c.beginPath();c.ellipse(0,7,26,9.5,0,-time*2.9,-time*2.9+4.9);c.stroke();
    for(let i=0;i<6;i++){
      const a=time*2.4+i*TAU/6, px=Math.cos(a)*32, py=7+Math.sin(a)*12;
      const ph=(time*.85+i/6)%1;
      star(c,px,py-ph*22,5.4*(1-ph*.35),2,4,-time*5+i,i%2?'#ffcf5c':'#8cf5ff',null);
    }
    c.restore();
  } else if(st==='collab_heartaura'){
    // Hào Quang Bubu ♥ Dudu (Hợp Tác): Soft pastel aura ring + rising twin pink & peach hearts
    c.save();c.globalCompositeOperation='lighter';
    glowDisc(c,0,7,40,'rgba(255,168,196,.44)','rgba(247,197,116,0)');
    c.restore();
    c.strokeStyle='#ff9eb8';c.lineWidth=2.4;
    c.beginPath();c.ellipse(0,7,30,11,0,time*2,time*2+4.8);c.stroke();
    c.strokeStyle='#f7c574';c.lineWidth=1.9;
    c.beginPath();c.ellipse(0,7,23,8.5,0,-time*2.6,-time*2.6+4.2);c.stroke();
    for(let i=0;i<6;i++){
      const a=time*2.1+i*TAU/6, ph=(time*.75+i/6)%1;
      const px=Math.cos(a)*28, py=7+Math.sin(a)*10.5-ph*24;
      drawHeart(c,px,py,5.2*(1-ph*.32),i%2?'#ff82a9':'#f7b862','#4a3228',.9);
    }
  }
  c.restore();
}

function drawHat(c,spec,t,time){
  const st=spec.style, col=spec.color, acc=spec.accent;
  c.save();
  if(st==='nonla'){
    // Iconic Vietnamese Conical Nón Lá + fluttering crimson chin ribbon!
    const flutter=Math.sin(time*6)*2.5;
    line(c,[[-10,-31],[-16,-19+flutter],[-21,-13+flutter*1.4]],acc,2.4);
    line(c,[[8,-31],[12,-20-flutter*.5]],acc,2);
    poly(c,[[-26,-31],[0,-53],[26,-31],[12,-28],[-12,-28]],col,INK,1.9);
    line(c,[[-19,-36],[0,-44],[19,-36]],'#c4a562',1.2);
    line(c,[[-12,-42],[0,-48],[12,-42]],'#c4a562',1.1);
    oval(c,0,-52,2.5,2.5,acc,INK,1);
  } else if(st==='tuyet'){
    // Cozy winter fur ushanka snow hood with fluffy trim & pom-pom
    poly(c,[[-16,-33],[-14,-47],[0,-50],[14,-46],[15,-33]],col,INK,1.9);
    oval(c,-15,-30,5,7,acc,INK,1.4);oval(c,14,-30,5,7,acc,INK,1.4);
    poly(c,[[-17,-33],[17,-33],[16,-28],[-17,-28]],acc,INK,1.5);
    oval(c,0,-52+Math.sin(time*7)*1.2,5.5,5.5,'#ffffff',INK,1.5);
  } else if(st==='lan'){
    // Golden Lion Dance Crown with curved horns, mirror & bouncing pom-pom
    poly(c,[[-15,-33],[-18,-44],[-6,-47],[8,-47],[16,-40],[14,-32]],col,INK,1.9);
    // Curved twin horns
    poly(c,[[-12,-44],[-20,-54],[-8,-48]],acc,INK,1.6);
    poly(c,[[8,-45],[16,-54],[13,-42]],acc,INK,1.6);
    // Forehead gold mirror & fluffy trim
    oval(c,4,-39,4.5,4.5,'#fff4be',INK,1.4);
    line(c,[[-16,-33],[15,-33]],'#fff3d4',3.2);
    // Bouncing festival pom-pom on spring
    const by=-56+Math.sin(time*11)*2.5;
    line(c,[[0,-46],[0,by+4]],INK,1.5);
    oval(c,0,by,4.5,4.5,acc,INK,1.4);
  } else if(st==='ongdia'){
    // Ông Địa festive twin-topknot headband + golden bells
    poly(c,[[-16,-34],[16,-34],[15,-39],[-15,-39]],acc,INK,1.6);
    oval(c,-11,-43,5.5,5.5,'#2d242a',INK,1.6);oval(c,9,-43,5.5,5.5,'#2d242a',INK,1.6);
    oval(c,-11,-43,2.3,2.3,col);oval(c,9,-43,2.3,2.3,col);
    line(c,[[-15,-37],[-23,-30+Math.sin(time*7)*2]],acc,2.5);
    oval(c,2,-36.5,3.4,3.4,'#ffe47a',INK,1.2);
  } else if(st==='taicao'){
    // Animated twitching Spirit Fox Ears + shrine bell hairpin!
    const tw=Math.sin(time*5.5)*.08;
    c.save();c.translate(-9,-36);c.rotate(-.22+tw);
    poly(c,[[-6,2],[-2,-18],[7,0]],col,INK,1.8);
    poly(c,[[-3,-1],[-1,-12],[4,-1]],acc,null);
    c.restore();
    c.save();c.translate(7,-36);c.rotate(.18-tw);
    poly(c,[[-6,0],[2,-18],[6,2]],col,INK,1.8);
    poly(c,[[-3,-1],[1,-12],[3,-1]],acc,null);
    c.restore();
    // Shrine bell + red cord
    oval(c,-1,-37,3.8,3.8,'#ffd966',INK,1.3);
    line(c,[[-1,-34],[-14,-29]],acc,2);
  } else if(st==='nontre'){
    // Wide-brimmed Ronin woven bamboo hat + dramatic fluttering crimson scarf
    const fl=Math.sin(time*8)*3;
    line(c,[[-14,-31],[-28,-24+fl],[-35,-18+fl*1.2]],acc,3.4);
    poly(c,[[-31,-32],[0,-47],[31,-32],[16,-29],[-16,-29]],col,INK,2);
    line(c,[[-22,-35],[0,-41],[22,-35]],'#8c7a5c',1.4);
    line(c,[[-30,-32],[30,-32]],acc,2.2);
  } else if(st==='sungrong'){
    // Dragon King Crown with golden coral antlers & floating glowing pearl!
    poly(c,[[-15,-34],[15,-34],[13,-40],[-13,-40]],col,INK,1.8);
    // Sweeping branched dragon antlers
    line(c,[[-10,-39],[-18,-52],[-25,-56]],col,3.6);line(c,[[-16,-48],[-11,-56]],col,2.6);
    line(c,[[9,-39],[17,-52],[24,-56]],col,3.6);line(c,[[15,-48],[10,-56]],col,2.6);
    // Floating glowing jade-fire pearl between antlers
    const py=-53+Math.sin(time*5)*2.2;
    c.save();c.globalCompositeOperation='lighter';
    glowDisc(c,0,py,11,'rgba(92,245,220,.65)','rgba(255,220,100,0)');
    c.restore();
    oval(c,0,py,4.4,4.4,acc,INK,1.4);oval(c,-1,py-1,1.6,1.6,'#ffffff');
  } else if(st==='bangdo'){
    // Băng Đô Hội Làng (Cơ bản): Festival crimson headband + fluttering ribbons
    const fl=Math.sin(time*8)*2.5;
    line(c,[[-14,-34],[-25,-30+fl],[-32,-26+fl*1.2]],col,3.2);
    line(c,[[-14,-33],[-23,-25-fl*.7]],acc,2.2);
    poly(c,[[-16,-36],[16,-36],[15,-31],[-15,-31]],col,INK,1.6);
    oval(c,2,-33.5,3,3,acc,INK,1.1);
  } else if(st==='mythic_lotuscrown'){
    // Vương Miện Liên Hoa (Tuyệt Sắc): Glowing floating lotus tiara + orbiting mini petals
    c.save();c.globalCompositeOperation='lighter';
    glowDisc(c,0,-44,18,'rgba(255,156,196,.48)','rgba(255,232,133,0)');
    c.restore();
    const bob=Math.sin(time*4)*1.5;
    poly(c,[[-13,-37],[-15,-45+bob],[-6,-41],[0,-50+bob],[6,-41],[15,-45+bob],[13,-37]],col,INK,1.6);
    oval(c,0,-43+bob,3.6,4.2,acc,'#a83258',1.2);
    for(let k=-1;k<=1;k+=2){
      const px=k*19+Math.sin(time*3+k)*2, py=-44+Math.cos(time*3.5+k)*3;
      oval(c,px,py,3.5,2,col,'#a83258',.8);
    }
  } else if(st==='mythic_starhalo'){
    // Vòng Nguyệt Quế Tinh Tú (Tuyệt Sắc): Luminous celestial halo + twin floating stars
    const bob=Math.sin(time*4.2)*1.8;
    c.save();c.globalCompositeOperation='lighter';
    glowDisc(c,0,-48+bob,20,'rgba(125,242,255,.45)','rgba(255,226,122,0)');
    c.strokeStyle=col;c.lineWidth=2.6;
    c.beginPath();c.ellipse(0,-47+bob,18,5.2,0,0,TAU);c.stroke();
    c.restore();
    for(let k=0;k<2;k++){
      const a=time*3+k*Math.PI;
      star(c,Math.cos(a)*18,-47+bob+Math.sin(a)*5,5.2,2,4,time*4+k,k?acc:'#fff6cc',null);
    }
  } else if(st==='supreme_crown'){
    // Mũ Miện Thiên Đế (Chí Tôn): Imperial jade-gold crown with 5 swaying pearl curtains + solar halo
    c.save();c.globalCompositeOperation='lighter';
    glowDisc(c,0,-46,24,'rgba(255,214,89,.52)','rgba(66,245,212,0)');
    c.strokeStyle='#ffe27a';c.lineWidth=2.2;
    c.beginPath();c.arc(0,-45,19,time*1.5,time*1.5+4.6);c.stroke();
    c.restore();
    poly(c,[[-14,-36],[14,-36],[12,-42],[-12,-42]],col,INK,1.7);
    poly(c,[[-22,-42],[22,-42],[19,-46],[-19,-46]],'#b82422','#ffe680',1.8);
    const sway=Math.sin(time*5.5)*2;
    for(let b=-2;b<=2;b++){
      const bx=b*7;
      line(c,[[bx,-42],[bx+sway,-33]],'#ffe680',1.2);
      oval(c,bx+sway,-33,2,2,b%2?acc:'#fff7cc','#7a4b0b',.8);
    }
  } else if(st==='supreme_dragonhorns'){
    // Long Giác Chí Tôn: Radiant jade-gold branched antlers + crackling Dragon Pearl
    c.save();c.globalCompositeOperation='lighter';
    glowDisc(c,0,-52,22,'rgba(94,242,255,.55)','rgba(255,224,102,0)');
    c.restore();
    poly(c,[[-15,-35],[15,-35],[13,-41],[-13,-41]],col,INK,1.7);
    line(c,[[-10,-40],[-20,-54],[-28,-59]],col,4.2);line(c,[[-17,-49],[-11,-59]],acc,2.8);
    line(c,[[10,-40],[20,-54],[28,-59]],col,4.2);line(c,[[17,-49],[11,-59]],acc,2.8);
    const py=-55+Math.sin(time*5.5)*2.5;
    oval(c,0,py,5.4,5.4,acc,'#134e6b',1.5);oval(c,-1.2,py-1.2,2,2,'#ffffff');
    star(c,0,py,9,3,4,time*5,'rgba(255,244,180,.75)',null);
  } else {
    // Khăn đóng gấm đỏ: Ornate coiled Vietnamese festival turban + central jade-gold brooch
    poly(c,[[-15,-33],[-14,-44],[0,-48],[14,-44],[14,-33]],col,INK,1.9);
    line(c,[[-14,-38],[14,-41]],acc,1.8);line(c,[[-13,-42],[13,-37]],acc,1.6);
    line(c,[[-15,-34],[15,-34]],acc,2.8);
    oval(c,2,-40,4,4.6,'#ffe27a',INK,1.4);oval(c,2,-40,2,2.4,'#2aa38f');
  }
  c.restore();
}

// Cute expressive chibi face helper (sparkly eyes with twin highlights + blush + smile)
function chibiEyes(c, x1, x2, y, eyeCol='#221b28', r=3.1, blush='#ff98ad', style='cute') {
  if(blush){
    oval(c, x1-3.5, y+3.5, 3.3, 1.8, blush);
    oval(c, x2+3.5, y+3.5, 3.3, 1.8, blush);
  }
  if(style==='zen'){
    // Serene calm capybara eyes
    line(c, [[x1-3, y], [x1+2.5, y]], INK, 2);
    line(c, [[x2-2.5, y], [x2+3, y]], INK, 2);
    return;
  }
  if(style==='fierce'){
    oval(c, x1, y, r, r*1.12, eyeCol); oval(c, x2, y, r, r*1.12, eyeCol);
    oval(c, x1+1, y-1.3, 1.2, 1.2, '#ffffff'); oval(c, x2+1, y-1.3, 1.2, 1.2, '#ffffff');
    line(c, [[x1-3, y-4.2], [x1+3, y-2.4]], INK, 1.8);
    line(c, [[x2+3, y-4.2], [x2-3, y-2.4]], INK, 1.8);
    return;
  }
  if(style==='glow'){
    c.save(); c.globalCompositeOperation='lighter';
    glowDisc(c, x1, y, 7, eyeCol+'aa', 'rgba(0,0,0,0)');
    glowDisc(c, x2, y, 7, eyeCol+'aa', 'rgba(0,0,0,0)');
    c.restore();
    oval(c, x1, y, r, r*1.1, eyeCol); oval(c, x2, y, r, r*1.1, eyeCol);
    oval(c, x1+.8, y-1.2, 1.2, 1.2, '#ffffff'); oval(c, x2+.8, y-1.2, 1.2, 1.2, '#ffffff');
    return;
  }
  oval(c, x1, y, r, r*1.18, eyeCol); oval(c, x2, y, r, r*1.18, eyeCol);
  oval(c, x1+.9, y-1.4, 1.25, 1.25, '#ffffff'); oval(c, x2+.9, y-1.4, 1.25, 1.25, '#ffffff');
  oval(c, x1-.9, y+1.2, .75, .75, 'rgba(255,255,255,.78)'); oval(c, x2-.9, y+1.2, .75, .75, 'rgba(255,255,255,.78)');
}

function drawMythicBaseAura(c, st, col, acc, time) {
  const prism = `hsl(${Math.round((time*90)%360)},88%,72%)`;
  const ringCol = st==='mythic_qilin' ? prism : acc;
  c.save();
  c.globalCompositeOperation='lighter';
  glowDisc(c, 0, -14, 42 + Math.sin(time*5)*5, (st==='mythic_shadow'?'#9b38ff':col)+'44', 'rgba(0,0,0,0)');
  c.strokeStyle = ringCol; c.lineWidth = 2.1; c.globalAlpha = .72;
  c.beginPath(); c.ellipse(0, 7, 29, 10, 0, time*2.2, time*2.2 + 4.4); c.stroke();
  c.strokeStyle = st==='mythic_qilin' ? '#ffffff' : col; c.lineWidth = 1.6; c.globalAlpha = .58;
  c.beginPath(); c.ellipse(0, 7, 23, 7.8, 0, -time*2.8, -time*2.8 + 3.8); c.stroke();
  c.restore();
}

function drawCustomCharacter(c, st, col, acc, time, beat, pace) {
  const isMythic = st.startsWith('mythic_');
  const wave = Math.sin(time * 6) * 3.2;
  const flap = Math.sin(time * 9.5) * 6;
  const prism = `hsl(${Math.round((time * 95) % 360)}, 86%, 72%)`;
  const prism2 = `hsl(${Math.round((time * 95 + 120) % 360)}, 86%, 72%)`;

  // Supreme Tuyệt Sắc animated back aura + energy ring
  if (isMythic) drawMythicBaseAura(c, st, col, acc, time);

  // Cute little feet / paws
  const pawCol = st==='chibi_penguin'||st==='mythic_phoenix' ? '#ff9d3b'
    : st==='chibi_panda'||st==='chibi_bee' ? '#242830'
    : st==='chibi_frog' ? '#43a854'
    : st==='hero_mecha' ? '#586978'
    : st==='mythic_shadow' ? '#3d2459' : '#4a3d48';
  const foot=(x,y)=>{ oval(c,x,y,5.6,3.4,pawCol,INK,1.4); };
  foot(-7.5, 7 + Math.sin(beat)*pace*2.8);
  foot(7.5, 7 - Math.sin(beat)*pace*2.8);

  // 1) BACK LAYER: Wings, tails, capes, halos, moons, jetpacks
  if (st==='mythic_phoenix') {
    // Blazing multi-layered flapping phoenix wings + fire tail plumes
    c.save(); c.globalCompositeOperation='lighter';
    glowDisc(c, -12, -16, 26, 'rgba(255,148,46,.52)', 'rgba(255,70,20,0)');
    c.restore();
    poly(c, [[-8,-14],[-30,-30+flap],[-38,-18+flap*.8],[-28,-12+flap*.5],[-34,-4+flap*.4],[-14,-2]], '#ff5428', INK, 1.6);
    poly(c, [[-10,-13],[-25,-24+flap],[-30,-14+flap*.7],[-22,-8+flap*.4],[-13,-5]], '#ffbe3d', null);
    poly(c, [[-11,-12],[-20,-18+flap],[-22,-11+flap*.6],[-13,-8]], '#fff3a8', null);
    // Flowing golden tail feathers
    line(c, [[-10,-2],[-24,4+wave],[-34,1-wave]], '#ff6e2b', 3.4);
    line(c, [[-10,1],[-22,9-wave],[-31,8+wave]], '#ffe066', 2.4);
  } else if (st==='mythic_tiger') {
    // Crackling cyan thunder cape + striped white tiger tail
    poly(c, [[-10,-15],[-28,-12+wave],[-32,2+wave],[-16,4],[-9,-2]], '#263f66', INK, 1.6);
    line(c, [[-26,-6+wave],[-18,-10],[-21,-2+wave],[-13,-4]], '#72e8ff', 2.2);
    // Curled tiger tail
    line(c, [[-11,0],[-24,-3+wave],[-28,-12+wave]], '#f2f7ff', 4.5);
    line(c, [[-11,0],[-24,-3+wave],[-28,-12+wave]], '#48d5ff', 1.6);
  } else if (st==='mythic_dragon') {
    // Flowing celestial cloud silk ribbon + emerald dragon tail
    c.save(); c.globalCompositeOperation='lighter';
    line(c, [[-12,-24],[-30,-32+wave],[-36,-16-wave],[-24,-4+wave]], '#ffe47a', 4.5);
    c.restore();
    line(c, [[-12,-24],[-30,-32+wave],[-36,-16-wave],[-24,-4+wave]], '#7cf7e4', 2.4);
    poly(c, [[-11,-2],[-26,2+wave],[-34,-6+wave],[-28,-12+wave],[-15,-4]], '#189182', INK, 1.6);
    poly(c, [[-31,-8+wave],[-37,-12+wave],[-33,-3+wave]], '#ffe275', INK, 1.2);
  } else if (st==='mythic_moonrabbit') {
    // Glowing golden crescent moon floating behind + pastel fairy silk ribbon
    c.save(); c.translate(-14, -28 + Math.sin(time*3)*2.5);
    c.save(); c.globalCompositeOperation='lighter';
    glowDisc(c, 0, 0, 22, 'rgba(255,226,118,.55)', 'rgba(255,190,90,0)');
    c.restore();
    oval(c, 0, 0, 14, 14, '#ffe173', '#9c6818', 1.5);
    oval(c, 5, -2, 11.5, 11.5, '#3b2e5e');
    c.restore();
    line(c, [[-10,-12],[-28,-18+wave],[-36,-6-wave],[-24,4+wave]], '#ffbdd6', 3.4);
    line(c, [[-10,-12],[-28,-18+wave],[-36,-6-wave],[-24,4+wave]], '#fff3b8', 1.4);
    oval(c, -13, 1, 5.5, 5.5, '#ffffff', INK, 1.4);
  } else if (st==='mythic_luckycat') {
    // Glowing red lucky cape + curled golden cat tail
    poly(c, [[-10,-14],[-26,-10+wave],[-29,3+wave],[-14,4]], '#d93829', INK, 1.6);
    line(c, [[-10,1],[-23,-2+wave],[-25,-14+wave]], '#f4b83a', 5);
    line(c, [[-10,1],[-23,-2+wave],[-25,-14+wave]], INK, 1.2);
  } else if (st==='mythic_qilin') {
    // Rainbow shimmering celestial mane ribbons & cloud tail
    line(c, [[-12,-14],[-28,-22+wave],[-36,-10-wave]], prism, 4.4);
    line(c, [[-10,-8],[-26,-6-wave],[-33,5+wave]], prism2, 3.6);
    oval(c, -17, -2+wave*.5, 8, 6.5, prism, INK, 1.4);
  } else if (st==='mythic_ninefox') {
    // 5 lush animated fanning cherry-blossom tails!
    for (let ti=-2; ti<=2; ti++) {
      const tw = Math.sin(time*4.8 + ti*1.1)*3.6;
      const ang = -0.35 + ti*0.34;
      c.save(); c.translate(-10, -3); c.rotate(ang);
      poly(c, [[0,0],[-14,-6+tw*.4],[-28,-3+tw],[-24,5+tw],[-10,4]], '#fff5f8', INK, 1.4);
      poly(c, [[-19,-4+tw*.7],[-28,-3+tw],[-24,5+tw],[-17,3+tw*.5]], ti%2?'#ff6e9c':'#ffa3c2', null);
      c.restore();
    }
  } else if (st==='mythic_galaxy') {
    // Translucent starry nebula cape + tilted Saturn orbit back half
    poly(c, [[-8,-16],[-31,-14+wave],[-36,2+wave],[-18,6],[-8,0]], '#231f54', '#8ae8ff', 1.5);
    star(c, -22, -6+wave*.6, 3.5, 1.4, 4, time*3, '#fff6b8', null);
    star(c, -16, 1+wave*.4, 2.5, 1, 4, -time*2, '#8ae8ff', null);
    c.save(); c.translate(0, -22); c.rotate(-.32);
    c.strokeStyle='rgba(154,234,255,.72)'; c.lineWidth=2.6;
    c.beginPath(); c.ellipse(0, 0, 29, 8.5, 0, Math.PI, TAU); c.stroke();
    c.restore();
  } else if (st==='mythic_shadow') {
    // Flapping crimson-obsidian shadow demon/emperor wings!
    poly(c, [[-9,-15],[-28,-32+flap],[-39,-20+flap*.9],[-30,-12+flap*.5],[-34,-3+flap*.4],[-14,-2]], '#1e132e', '#ff4268', 1.7);
    poly(c, [[-11,-14],[-24,-24+flap],[-30,-15+flap*.7],[-16,-7]], 'rgba(255,66,104,.48)', null);
  } else if (st==='mythic_lotusgod') {
    // Translucent pastel fairy wings + blooming lotus petal back halo
    const wf = Math.sin(time*11)*3.5;
    poly(c, [[-9,-15],[-29,-28+wf],[-33,-14+wf],[-15,-7]], 'rgba(176,252,235,.72)', '#42b89e', 1.4);
    poly(c, [[-9,-8],[-26,-10-wf],[-24,2-wf],[-11,-2]], 'rgba(255,186,214,.72)', '#c95c82', 1.3);
  } else if (st==='chibi_shiba') {
    // Curled wagging Shiba tail + fluttering red bandana tails
    const wag = Math.sin(time*10)*3;
    oval(c, -16, -2+wag*.4, 7.5, 6, '#e89c46', INK, 1.6);
    oval(c, -15, -3+wag*.4, 3.5, 3, '#fff4dc');
    line(c, [[-14,-26],[-26,-22+wave],[-31,-16-wave]], '#d93829', 3.2);
  } else if (st==='chibi_panda') {
    oval(c, -13, 0, 5, 5, '#242830', INK, 1.5);
  } else if (st==='chibi_calico') {
    // Fluttering ninja scarf + curled cat tail
    line(c, [[-12,-14],[-28,-16+wave],[-34,-8-wave]], '#d93829', 3.8);
    line(c, [[-11,0],[-23,-3+wave],[-25,-13+wave]], '#e06d38', 4.2);
  } else if (st==='chibi_bunny') {
    oval(c, -14, 1, 6, 6, '#ffffff', INK, 1.5);
  } else if (st==='chibi_bee') {
    // Fast-buzzing translucent bee wings!
    const bz = Math.sin(time*28)*5;
    oval(c, -14, -18+bz*.4, 11, 6, 'rgba(210,248,255,.78)', '#4fa8c9', 1.4);
    oval(c, -10, -10-bz*.3, 8.5, 5, 'rgba(210,248,255,.68)', '#4fa8c9', 1.3);
    poly(c, [[-12,1],[-19,4],[-13,5]], '#2e241b', INK, 1.1);
  } else if (st==='chibi_dolphin') {
    // Dorsal fin + tail fluke
    poly(c, [[-10,-15],[-22,-22],[-15,-8]], '#3899cc', INK, 1.5);
    poly(c, [[-11,0],[-23,-4+wave*.6],[-27,-9+wave*.6],[-22,1],[-26,7+wave*.6],[-14,3]], '#4cb5e6', INK, 1.5);
  } else if (st==='chibi_squirrel') {
    // HUGE fluffy curled chestnut squirrel tail!
    const sw = Math.sin(time*7)*2.5;
    c.save(); c.translate(-14, -6+sw);
    oval(c, -4, -4, 13, 15, '#c96c38', INK, 1.8);
    oval(c, -3, -6, 8, 9.5, '#ffe4b5');
    c.restore();
  } else if (st==='hero_sontinh'||st==='hero_thuytinh'||st==='hero_thanhgiong'||st==='hero_cuoi') {
    const capeCol = st==='hero_sontinh'?'#275940':st==='hero_thuytinh'?'#1b6285':st==='hero_thanhgiong'?'#c93326':'#2d4275';
    poly(c, [[-10,-15],[-28,-11+wave],[-32,3+wave],[-15,5],[-9,-2]], capeCol, INK, 1.7);
    if(st==='hero_cuoi'){
      // Bobbing warm paper moon-lantern hanging at hip
      const ly = -2 + Math.sin(time*4)*2.5;
      line(c, [[-14,-10],[-22,ly-6]], '#ffe17d', 1.6);
      oval(c, -22, ly, 6, 7, '#ffbd4a', INK, 1.4);
      oval(c, -22, ly, 3, 3.5, '#fff6c4');
    }
  } else if (st==='hero_mecha') {
    // Twin thruster jetpack with glowing cyan plasma flame!
    poly(c, [[-12,-14],[-21,-12],[-21,-1],[-12,0]], '#5c6b7a', INK, 1.6);
    const fl = 6 + Math.sin(time*24)*3.5;
    poly(c, [[-20,-1],[-14,-1],[-17,fl+5]], '#4ff0e8', null);
    poly(c, [[-19,-1],[-15,-1],[-17,fl+1]], '#ffffff', null);
  }

  // 2) CHIBI TORSO (compact, adorable rounded silhouette)
  if (st==='chibi_bee') {
    oval(c, 0, -5, 13.5, 11.5, '#f7c531', INK, 1.9);
    line(c, [[-11,-7],[11,-7]], '#2e241b', 3.4);
    line(c, [[-12,-1],[12,-1]], '#2e241b', 3.4);
  } else if (st==='chibi_penguin') {
    oval(c, 0, -6, 14, 13, '#2e4663', INK, 1.9);
    oval(c, 2, -5, 9.5, 10, '#f7fbff');
    // Golden cozy scarf + flapping wing
    line(c, [[-11,-14],[11,-14]], '#ffae3b', 4.5);
    line(c, [[-10,-14],[-18,-7+wave*.6]], '#ffae3b', 3.6);
    oval(c, -11, -5+Math.sin(time*11)*2, 4.5, 8, '#2e4663', INK, 1.5);
  } else if (st==='chibi_panda') {
    oval(c, 0, -5, 14, 12, '#f7f7f2', INK, 1.9);
    oval(c, 1, -4, 9, 8, '#ffffff');
    // Black shoulder stripe + green kungfu bamboo belt
    line(c, [[-11,-12],[11,-12]], '#242830', 4.5);
    line(c, [[-12,-1],[12,-1]], '#3fa358', 3.4);
    oval(c, 3, -1, 2.8, 2.8, '#ffe26a', INK, 1);
  } else if (st==='mythic_lotusgod') {
    // Blooming multi-petal pink lotus skirt/collar!
    oval(c, 0, -6, 13, 11, '#ff8ab4', INK, 1.8);
    for (let lp=-2; lp<=2; lp++) {
      poly(c, [[lp*5-4,-11],[lp*5,-2],[lp*5+4,-11]], lp%2?'#ffd4e6':'#ff9cc2', '#8f3055', 1.1);
    }
    oval(c, 0, -10, 4, 3, '#7df5d4', INK, 1);
  } else if (st==='hero_mecha') {
    // Gold-plated bamboo cyber chest plate + glowing cyan reactor core
    poly(c, [[-13,-14],[13,-14],[11,4],[-11,4]], '#c99c42', INK, 1.9);
    poly(c, [[-15,-14],[-7,-16],[-8,-7],[-14,-8]], '#526273', INK, 1.4);
    poly(c, [[15,-14],[7,-16],[8,-7],[14,-8]], '#526273', INK, 1.4);
    oval(c, 1, -6, 4.5, 4.5, '#4ff0e8', '#154e57', 1.4);
    oval(c, 1, -6, 2, 2, '#ffffff');
  } else {
    // Cute plump chibi tunic / belly
    poly(c, [[-12,-14],[-15,-4],[-10,5],[0,6],[10,4],[13,-7],[8,-15]], col, INK, 1.9);
    if (st.startsWith('chibi_')) {
      oval(c, 2, -4, 7.5, 7, acc);
    } else {
      // Ornate sash / gold belt trim
      line(c, [[-12,-2],[11,-2]], acc, 3);
      oval(c, 1, -2, 3.2, 3.2, isMythic ? '#fff4b8' : acc, INK, 1.1);
    }
    if (st==='chibi_frog') {
      // Lotus leaf poncho collar
      poly(c, [[-13,-12],[0,-6],[13,-12],[8,-15],[-8,-15]], '#348c47', INK, 1.3);
    } else if (st==='chibi_bunny') {
      // Strawberry leaf collar
      poly(c, [[-10,-13],[-4,-8],[0,-12],[4,-8],[10,-13]], '#4db85c', INK, 1.2);
    }
  }

  // 3) ADORABLE CHIBI HEAD, EARS, CROWN, HORNS & EXPRESSIVE FACE!
  const headY = -24;
  if (st==='mythic_phoenix') {
    oval(c, 0, headY, 16, 14, '#fff2e6', INK, 1.8);
    // Fiery feathered crest crown!
    poly(c, [[-14,headY-4],[-10,headY-19],[-2,headY-12],[3,headY-23],[8,headY-13],[15,headY-16],[14,headY-3]], '#e84528', INK, 1.7);
    poly(c, [[-4,headY-12],[3,headY-20],[7,headY-11]], '#ffe169', null);
    oval(c, 2, headY-12, 3.2, 3.2, '#fff7bd', '#b84214', 1.1);
    chibiEyes(c, -2, 9, headY+1, '#c92e14', 3.1, '#ff9880', 'fierce');
    poly(c, [[3,headY+4],[7.5,headY+5.5],[3,headY+7.5]], '#ffb838', INK, 1.2);
  } else if (st==='mythic_tiger') {
    // White tiger chibi head + round ears + cyan thunder stripes
    oval(c, -11, headY-11, 5.5, 5.5, '#f2f7ff', INK, 1.6); oval(c, -11, headY-11, 2.5, 2.5, '#ffb5c8');
    oval(c, 10, headY-11, 5.5, 5.5, '#f2f7ff', INK, 1.6); oval(c, 10, headY-11, 2.5, 2.5, '#ffb5c8');
    oval(c, 0, headY, 16.5, 14, '#f2f7ff', INK, 1.9);
    // Iconic '王' thunder forehead stripes
    line(c, [[-3,headY-11],[5,headY-11]], '#2b9be8', 2); line(c, [[-1,headY-7.5],[4,headY-7.5]], '#2b9be8', 1.8);
    line(c, [[1,headY-12],[1,headY-6]], '#48d5ff', 1.8);
    line(c, [[-14,headY-1],[-9,headY-1]], '#2b9be8', 2); line(c, [[-14,headY+3],[-10,headY+3]], '#2b9be8', 1.8);
    chibiEyes(c, -2, 9, headY+1, '#1285cc', 3.2, '#ffb2c4', 'fierce');
    poly(c, [[2,headY+4.5],[5.5,headY+4.5],[3.8,headY+7]], '#ff7b9c', INK, 1);
  } else if (st==='mythic_dragon') {
    // Jade dragon chibi head + golden branched coral antlers + whiskers
    line(c, [[-8,headY-11],[-15,headY-24],[-21,headY-27]], '#ffe275', 3.5); line(c, [[-13,headY-20],[-9,headY-27]], '#ffe275', 2.4);
    line(c, [[8,headY-11],[15,headY-24],[21,headY-27]], '#ffe275', 3.5); line(c, [[13,headY-20],[9,headY-27]], '#ffe275', 2.4);
    oval(c, 0, headY, 16, 13.5, '#2bc4af', INK, 1.9);
    oval(c, 2, headY+4, 10, 7, '#d9fff6');
    chibiEyes(c, -2, 9, headY, '#143840', 3.1, '#ff9eb2', 'cute');
    // Flowing golden dragon whiskers
    line(c, [[10,headY+4],[20,headY+2+wave*.5],[24,headY+5]], '#ffe275', 2);
    line(c, [[-5,headY+5],[-14,headY+4-wave*.4]], '#ffe275', 1.8);
  } else if (st==='mythic_moonrabbit') {
    // Tall animated snow-white rabbit ears + celestial gold hairpin
    const tw = Math.sin(time*5)*.08;
    c.save(); c.translate(-7, headY-11); c.rotate(-.18+tw);
    oval(c, 0, -10, 5, 13, '#fff5fa', INK, 1.7); oval(c, 0, -9, 2.3, 8.5, '#ffabc6');
    c.restore();
    c.save(); c.translate(6, headY-11); c.rotate(.22-tw);
    oval(c, 0, -10, 5, 13, '#fff5fa', INK, 1.7); oval(c, 0, -9, 2.3, 8.5, '#ffabc6');
    c.restore();
    oval(c, 0, headY, 16, 13.5, '#fff5fa', INK, 1.8);
    // Golden crescent forehead tiara
    oval(c, 2, headY-9, 3.6, 3.6, '#ffca5c', '#8a5210', 1.1);
    chibiEyes(c, -2, 9, headY+1, '#b8386a', 3.2, '#ff9ec0', 'cute');
    oval(c, 3.5, headY+4.5, 1.8, 1.3, '#ff789e');
  } else if (st==='mythic_luckycat') {
    // Golden Lucky Cat pointed ears + red collar bell + forehead gold coin!
    poly(c, [[-12,headY-8],[-14,headY-21],[-3,headY-12]], '#f4b83a', INK, 1.7);
    poly(c, [[-11,headY-10],[-12,headY-17],[-6,headY-12]], '#d93829', null);
    poly(c, [[12,headY-8],[14,headY-21],[3,headY-12]], '#f4b83a', INK, 1.7);
    poly(c, [[11,headY-10],[12,headY-17],[6,headY-12]], '#d93829', null);
    oval(c, 0, headY, 16.5, 13.8, '#f7c548', INK, 1.9);
    oval(c, 2, headY-9, 4.2, 5.2, '#ffe87a', '#8c5310', 1.3);
    chibiEyes(c, -2, 9, headY+1.5, '#2b2024', 3.1, '#ff8e80', 'cute');
    line(c, [[1,headY+5],[3.5,headY+7],[6,headY+5]], INK, 1.4);
    // Red luck collar & bell
    line(c, [[-11,headY+12],[11,headY+12]], '#d93829', 3.6);
    oval(c, 3, headY+13.5, 3.4, 3.4, '#ffe266', INK, 1.2);
  } else if (st==='mythic_qilin') {
    // Pastel Violet-Cyan Qilin with glowing crystal horn & rainbow cloud mane!
    poly(c, [[0,headY-11],[4,headY-28],[8,headY-11]], prism, INK, 1.5);
    oval(c, -11, headY-9, 5, 4.5, '#63f5dc', INK, 1.5);
    oval(c, 0, headY, 16, 13.5, '#f2ecff', INK, 1.8);
    // Fluffy rainbow bangs
    oval(c, -7, headY-10, 6.5, 4.5, prism, INK, 1.3);
    oval(c, 1, headY-12, 6, 4.5, prism2, INK, 1.3);
    chibiEyes(c, -2, 9, headY+1, '#5838a8', 3.2, '#ffa8d8', 'cute');
  } else if (st==='mythic_ninefox') {
    // Porcelain Nine-Tail Fox chibi with tall twitching ears + shrine forehead mark
    const tw = Math.sin(time*5.5)*.08;
    c.save(); c.translate(-9, headY-10); c.rotate(-.2+tw);
    poly(c, [[-5,2],[-1,-16],[6,1]], '#fff2f6', INK, 1.7); poly(c, [[-2,-1],[0,-11],[3,-1]], '#ff6e9c', null);
    c.restore();
    c.save(); c.translate(8, headY-10); c.rotate(.2-tw);
    poly(c, [[-6,1],[1,-16],[5,2]], '#fff2f6', INK, 1.7); poly(c, [[-3,-1],[0,-11],[2,-1]], '#ff6e9c', null);
    c.restore();
    oval(c, 0, headY, 16, 13.5, '#fff5f8', INK, 1.8);
    poly(c, [[2,headY-11],[5,headY-8],[2,headY-5],[-1,headY-8]], '#ff4a7e', null);
    chibiEyes(c, -2, 9, headY+1, '#a82252', 3.1, '#ff9cb8', 'cute');
    oval(c, 3.5, headY+4.5, 1.7, 1.2, '#ff6896');
  } else if (st==='mythic_galaxy') {
    // Cosmic Star Sprite with deep-space starry head & glowing cyan starlight eyes!
    oval(c, 0, headY, 16, 14, '#24225e', '#8ae8ff', 1.9);
    // Nebula hair locks
    poly(c, [[-16,headY-2],[-14,headY-15],[0,headY-17],[14,headY-14],[15,headY-3],[6,headY-9],[-6,headY-8]], '#4d3ca8', '#8ae8ff', 1.4);
    star(c, 3, headY-12, 4.5, 1.8, 4, time*2.5, '#fff6a6', null);
    chibiEyes(c, -2, 9, headY+1.5, '#7af5ff', 3.3, '#c48aff', 'glow');
  } else if (st==='mythic_shadow') {
    // Shadow Sovereign with levitating neon crown & glowing crimson eyes!
    const lev = Math.sin(time*4.5)*2.2;
    poly(c, [[-11,headY-16+lev],[-13,headY-26+lev],[-5,headY-21+lev],[0,headY-29+lev],[5,headY-21+lev],[13,headY-26+lev],[11,headY-16+lev]], '#a84cff', '#ff4268', 1.6);
    oval(c, 0, headY, 16, 13.8, '#261c38', '#9855ff', 1.9);
    chibiEyes(c, -2, 9, headY+1, '#ff3864', 3.3, null, 'glow');
  } else if (st==='mythic_lotusgod') {
    // Lotus Goddess chibi with hair buns + lotus flower hairpin!
    oval(c, -13, headY-9, 6, 6, '#362638', INK, 1.5);
    oval(c, 12, headY-9, 6, 6, '#362638', INK, 1.5);
    oval(c, 0, headY, 15.5, 13.5, '#fff0e8', INK, 1.8);
    // Dark silky hair bangs + pink lotus crown
    poly(c, [[-15,headY-2],[-14,headY-14],[0,headY-16],[14,headY-14],[15,headY-2],[7,headY-8],[0,headY-5],[-8,headY-8]], '#362638', INK, 1.5);
    poly(c, [[-6,headY-13],[0,headY-23],[6,headY-13]], '#ff8ab4', '#7d2648', 1.2);
    poly(c, [[-11,headY-11],[-5,headY-19],[0,headY-12]], '#ffc4db', '#7d2648', 1.1);
    poly(c, [[11,headY-11],[5,headY-19],[0,headY-12]], '#ffc4db', '#7d2648', 1.1);
    chibiEyes(c, -2, 9, headY+1.5, '#2b2030', 3.1, '#ff9cb8', 'cute');
  } else if (st==='chibi_shiba') {
    // Shiba Inu triangular ears + cream cheeks + martial red headband!
    poly(c, [[-12,headY-8],[-14,headY-21],[-3,headY-12]], '#e89c46', INK, 1.7);
    poly(c, [[11,headY-8],[13,headY-21],[2,headY-12]], '#e89c46', INK, 1.7);
    oval(c, 0, headY, 16.5, 13.8, '#e89c46', INK, 1.9);
    oval(c, 3, headY+4, 12.5, 8.5, '#fff4dc');
    line(c, [[-15,headY-7],[15,headY-7]], '#d93829', 3.8);
    oval(c, 3, headY-7, 3, 3, '#ffe680');
    chibiEyes(c, -2, 9, headY+1, '#261e1c', 3, '#ff9c88', 'cute');
    oval(c, 4, headY+4, 2.3, 1.7, '#261e1c');
    line(c, [[2,headY+7],[4,headY+8.5],[6.5,headY+7]], INK, 1.3);
  } else if (st==='chibi_panda') {
    // Adorable Kungfu Panda with round black ears & eye patches!
    oval(c, -12, headY-12, 6, 6, '#242830', INK, 1.6);
    oval(c, 11, headY-12, 6, 6, '#242830', INK, 1.6);
    oval(c, 0, headY, 16.5, 14, '#f7f7f2', INK, 1.9);
    oval(c, -2, headY+1, 5.2, 4.4, '#242830'); oval(c, 9, headY+1, 5.2, 4.4, '#242830');
    oval(c, -1.2, headY+.5, 1.7, 1.7, '#ffffff'); oval(c, 9.8, headY+.5, 1.7, 1.7, '#ffffff');
    oval(c, 3.8, headY+4.5, 2.4, 1.7, '#242830');
    oval(c, -6, headY+5, 3, 1.7, '#ffa0b4'); oval(c, 13, headY+5, 3, 1.7, '#ffa0b4');
  } else if (st==='chibi_capybara') {
    // Zen Capybara with blocky adorable snout + BRIGHT TANGERINE on head!
    oval(c, -11, headY-10, 4.2, 4.5, '#8a5d3b', INK, 1.5);
    oval(c, 8, headY-11, 4.2, 4.5, '#8a5d3b', INK, 1.5);
    oval(c, 1, headY, 17.5, 13, '#b07b4f', INK, 1.9);
    oval(c, 10, headY+2.5, 8.5, 6.8, '#94623c', INK, 1.4);
    chibiEyes(c, -3, 7, headY-1, INK, 2.5, '#ff9c88', 'zen');
    line(c, [[9,headY+4],[13,headY+4]], '#3d2518', 1.6);
    // Iconic glossy orange tangerine + green leaf balanced on head!
    const tb = Math.sin(time*4)*1;
    oval(c, 0, headY-17+tb, 6.5, 5.5, '#ff9422', INK, 1.5);
    oval(c, -2, headY-18.5+tb, 2, 1.5, '#ffd485');
    poly(c, [[0,headY-22+tb],[6,headY-26+tb],[5,headY-21+tb]], '#48b552', INK, 1.1);
  } else if (st==='chibi_frog') {
    // Chibi Green Frog with big protruding eyes + Lotus Leaf Umbrella Hat + dewdrop!
    oval(c, 0, headY+1, 16, 12.5, '#5cc969', INK, 1.9);
    oval(c, -5, headY-10, 6.2, 6.2, '#5cc969', INK, 1.7);
    oval(c, 8, headY-10, 6.2, 6.2, '#5cc969', INK, 1.7);
    chibiEyes(c, -5, 8, headY-10, '#1c2920', 3.4, null, 'cute');
    oval(c, -8, headY+3, 3.2, 1.8, '#ff9eb2'); oval(c, 12, headY+3, 3.2, 1.8, '#ff9eb2');
    line(c, [[-1,headY+4],[4,headY+6.5],[9,headY+4]], INK, 1.7);
    // Lotus leaf umbrella hat with sparkling dewdrop
    poly(c, [[-20,headY-13],[0,headY-23],[20,headY-13],[8,headY-11],[-8,headY-11]], '#2d8f4e', INK, 1.6);
    oval(c, 7, headY-18, 2.5, 2.5, '#c4f8ff', '#2c8ca8', .9);
  } else if (st==='chibi_penguin') {
    oval(c, 0, headY, 15.8, 13.5, '#2e4663', INK, 1.9);
    oval(c, 3, headY+2, 12, 10, '#f7fbff');
    oval(c, -7, headY+1, 4.5, 3, '#ffd257'); oval(c, 11, headY+1, 4.5, 3, '#ffd257');
    chibiEyes(c, -2, 8.5, headY-1, '#1a2433', 3, null, 'cute');
    poly(c, [[1,headY+2],[8,headY+4.5],[1,headY+6.5]], '#ff9e2b', INK, 1.4);
  } else if (st==='chibi_calico') {
    // Calico Ninja Cat with orange & charcoal fur patches + red headband
    poly(c, [[-12,headY-8],[-14,headY-21],[-3,headY-12]], '#e06d38', INK, 1.7);
    poly(c, [[11,headY-8],[13,headY-21],[2,headY-12]], '#2c2c34', INK, 1.7);
    oval(c, 0, headY, 16, 13.5, '#fff4e6', INK, 1.9);
    oval(c, -8, headY-6, 7, 5.5, '#e06d38');
    oval(c, 9, headY-7, 6, 5, '#2c2c34');
    chibiEyes(c, -2, 9, headY+1, '#2a2228', 3.1, '#ff98a4', 'cute');
    line(c, [[12,headY+2],[18,headY+1]], INK, 1.1); line(c, [[12,headY+5],[18,headY+6]], INK, 1.1);
  } else if (st==='chibi_bunny') {
    // Strawberry Pink Bunny with long swinging ears!
    const tw = Math.sin(time*5.5)*.1;
    c.save(); c.translate(-6, headY-11); c.rotate(-.16+tw);
    oval(c, 0, -10, 4.8, 12.5, '#ff9eb8', INK, 1.7); oval(c, 0, -9, 2.2, 8, '#fff0f5');
    c.restore();
    c.save(); c.translate(6, headY-11); c.rotate(.24-tw);
    oval(c, 0, -10, 4.8, 12.5, '#ff9eb8', INK, 1.7); oval(c, 0, -9, 2.2, 8, '#fff0f5');
    c.restore();
    oval(c, 0, headY, 16, 13.5, '#ff9eb8', INK, 1.8);
    oval(c, 3, headY+4, 9, 6, '#fff4f8');
    chibiEyes(c, -2, 9, headY+1, '#3b1e2c', 3.2, '#ff6e96', 'cute');
    oval(c, 3.5, headY+4, 1.8, 1.3, '#ff4d7e');
  } else if (st==='chibi_bee') {
    // Bouncy golden antennae + cute fuzzy bee face
    const bo = Math.sin(time*12)*1.5;
    line(c, [[-5,headY-11],[-10,headY-22+bo]], '#2e241b', 2); oval(c, -10, headY-23+bo, 3, 3, '#f7c531', INK, 1.2);
    line(c, [[6,headY-11],[11,headY-22-bo]], '#2e241b', 2); oval(c, 11, headY-23-bo, 3, 3, '#f7c531', INK, 1.2);
    oval(c, 0, headY, 15.8, 13.5, '#f7c531', INK, 1.9);
    chibiEyes(c, -2, 9, headY+1, '#241c18', 3.2, '#ff8e7a', 'cute');
    line(c, [[2,headY+5],[4.5,headY+6.8],[7,headY+5]], INK, 1.4);
  } else if (st==='chibi_dolphin') {
    // Ocean Dolphin chibi with floating water-bubble crown!
    oval(c, 0, headY, 16.5, 13.5, '#4cb5e6', INK, 1.9);
    oval(c, 4, headY+4, 12.5, 7.5, '#e8fbff');
    oval(c, 14, headY+2, 6, 3.8, '#4cb5e6', INK, 1.5);
    chibiEyes(c, -2, 8.5, headY, '#13324a', 3.1, '#ff9eb6', 'cute');
    // Shimmering floating bubble crown
    const bb = Math.sin(time*4.5)*1.5;
    oval(c, 0, headY-17+bb, 5.5, 5.5, 'rgba(186,248,255,.55)', '#ffffff', 1.4);
    oval(c, -8, headY-14-bb*.6, 3.4, 3.4, 'rgba(186,248,255,.55)', '#ffffff', 1.2);
    oval(c, 8, headY-14-bb*.6, 3.4, 3.4, 'rgba(186,248,255,.55)', '#ffffff', 1.2);
  } else if (st==='chibi_squirrel') {
    // Chestnut Flying Squirrel with tufted ears & rosy acorn cheeks
    poly(c, [[-11,headY-9],[-14,headY-20],[-4,headY-12]], '#c96c38', INK, 1.6);
    poly(c, [[10,headY-9],[13,headY-20],[3,headY-12]], '#c96c38', INK, 1.6);
    oval(c, 0, headY, 16, 13.5, '#c96c38', INK, 1.9);
    oval(c, 3, headY+4, 12, 7.5, '#ffe4b5');
    chibiEyes(c, -2, 9, headY, '#261812', 3.3, '#ff8e7a', 'cute');
    oval(c, 4, headY+3.5, 2, 1.5, '#3b2016');
  } else if (st==='hero_sontinh') {
    // Sơn Tinh chibi hero: golden mountain headband + emerald jade gem
    oval(c, 0, headY, 15.5, 13.5, '#ffe8d2', INK, 1.8);
    poly(c, [[-15,headY-3],[-15,headY-14],[0,headY-18],[15,headY-14],[15,headY-3],[6,headY-9],[-6,headY-9]], '#2a332e', INK, 1.5);
    line(c, [[-15,headY-9],[15,headY-9]], '#e8b954', 4);
    poly(c, [[-4,headY-10],[1,headY-19],[6,headY-10]], '#3ec98e', INK, 1.4);
    chibiEyes(c, -2, 9, headY+1, '#1e382a', 3, '#ff988c', 'fierce');
  } else if (st==='hero_thuytinh') {
    // Thủy Tinh chibi sea lord: golden trident tiara + wavy aqua hair
    oval(c, 0, headY, 15.5, 13.5, '#e8f4fa', INK, 1.8);
    poly(c, [[-15,headY-2],[-15,headY-14],[0,headY-17],[15,headY-14],[15,headY-2],[5,headY-8],[-6,headY-8]], '#1d6c8f', INK, 1.5);
    // Golden 3-prong trident crown
    poly(c, [[-9,headY-11],[-11,headY-22],[-5,headY-15],[0,headY-25],[5,headY-15],[11,headY-22],[9,headY-11]], '#ffd25a', INK, 1.5);
    chibiEyes(c, -2, 9, headY+1, '#145a7d', 3.1, '#84e8f5', 'fierce');
  } else if (st==='hero_thanhgiong') {
    // Thánh Gióng iron helmet + flowing crimson war plume!
    oval(c, 0, headY, 15.5, 13.5, '#ffe5cf', INK, 1.8);
    // Crimson fluttering plume
    poly(c, [[-2,headY-18],[-18,headY-28+wave],[-25,headY-18+wave],[-10,headY-16]], '#d93b2b', INK, 1.5);
    // Gleaming steel dome helmet + gold brim
    poly(c, [[-16,headY-5],[-14,headY-18],[0,headY-21],[14,headY-18],[16,headY-5]], '#6b7e91', INK, 1.8);
    line(c, [[-16,headY-5],[16,headY-5]], '#ffd25c', 3);
    chibiEyes(c, -2, 9, headY+2, '#22202b', 3.1, '#ff9484', 'fierce');
  } else if (st==='hero_cuoi') {
    // Chú Cuội with cute hair topknot + leaf hairclip
    oval(c, 0, headY, 15.5, 13.5, '#ffead4', INK, 1.8);
    oval(c, -2, headY-17, 5.5, 5.5, '#2b2530', INK, 1.6);
    poly(c, [[-15,headY-3],[-13,headY-14],[0,headY-16],[14,headY-13],[15,headY-3],[6,headY-9],[-6,headY-8]], '#2b2530', INK, 1.5);
    poly(c, [[2,headY-15],[11,headY-20],[8,headY-12]], '#5dc968', INK, 1.2);
    chibiEyes(c, -2, 9, headY+1.5, '#28222e', 3.1, '#ff9898', 'cute');
  } else if (st==='hero_mecha') {
    // Golden Bamboo Mecha Robot head + glowing cyan LED visor eyes + antennae!
    line(c, [[-8,headY-12],[-12,headY-23]], '#c99c42', 2.4); oval(c, -12, headY-24, 2.5, 2.5, '#4ff0e8');
    line(c, [[8,headY-12],[12,headY-23]], '#c99c42', 2.4); oval(c, 12, headY-24, 2.5, 2.5, '#4ff0e8');
    poly(c, [[-15,headY-9],[-12,headY-14],[12,headY-14],[15,headY-9],[15,headY+7],[10,headY+12],[-10,headY+12],[-15,headY+7]], '#d6aa4b', INK, 2);
    // Dark cyber visor glass + neon cyan glowing eyes
    poly(c, [[-9,headY-5],[13,headY-5],[13,headY+5],[-9,headY+5]], '#162430', '#4ff0e8', 1.4);
    c.save(); c.globalCompositeOperation='lighter';
    oval(c, -2, headY, 3.2, 3.6, '#4ff0e8'); oval(c, 8.5, headY, 3.2, 3.6, '#4ff0e8');
    oval(c, -2, headY, 1.5, 1.8, '#ffffff'); oval(c, 8.5, headY, 1.5, 1.8, '#ffffff');
    c.restore();
  }

  // 4) FRONT LAYER: Supreme Tuyệt Sắc Orbiting Particles & Satellites!
  if (isMythic) {
    if (st==='mythic_phoenix') {
      for (let k=0; k<4; k++) {
        const a = time*3.6 + k*TAU/4;
        oval(c, Math.cos(a)*26, -14 + Math.sin(a)*14, 3.2, 3.2, k%2?'#ffe87a':'#ff5a2b');
      }
    } else if (st==='mythic_tiger') {
      for (let k=0; k<2; k++) {
        const a = time*4.2 + k*Math.PI, ox = Math.cos(a)*27, oy = -14 + Math.sin(a)*12;
        c.save(); c.globalCompositeOperation='lighter';
        glowDisc(c, ox, oy, 11, 'rgba(72,213,255,.78)', 'rgba(72,213,255,0)');
        c.restore();
        oval(c, ox, oy, 4.2, 4.2, '#e8fbff', '#26a5e8', 1.2);
      }
    } else if (st==='mythic_dragon') {
      // Orbiting Golden Dragon Pearl (Minh Châu)
      const a = time*2.8, ox = Math.cos(a)*27, oy = -18 + Math.sin(a)*12;
      c.save(); c.globalCompositeOperation='lighter';
      glowDisc(c, ox, oy, 13, 'rgba(255,226,117,.85)', 'rgba(255,180,60,0)');
      c.restore();
      oval(c, ox, oy, 5, 5, '#ffe87a', '#9c6212', 1.3); oval(c, ox-1.5, oy-1.5, 1.8, 1.8, '#ffffff');
    } else if (st==='mythic_luckycat') {
      // 3 Spinning Golden Coins (Kim Nguyên Bảo)
      for (let k=0; k<3; k++) {
        const a = time*3 + k*TAU/3, ox = Math.cos(a)*26, oy = -12 + Math.sin(a)*11;
        oval(c, ox, oy, 4.8*Math.abs(Math.cos(time*5+k))+.8, 4.8, '#ffd94a', '#8c540c', 1.2);
      }
    } else if (st==='mythic_qilin') {
      for (let k=0; k<4; k++) {
        const a = time*3.2 + k*TAU/4;
        star(c, Math.cos(a)*27, -15 + Math.sin(a)*13, 5, 2, 4, time*4+k, `hsl(${Math.round((time*110+k*90)%360)},90%,74%)`, INK);
      }
    } else if (st==='mythic_ninefox') {
      // 3 Floating Foxfire Spirit Lanterns
      for (let k=0; k<3; k++) {
        const a = time*2.5 + k*TAU/3, ox = Math.cos(a)*27, oy = -16 + Math.sin(a)*12;
        c.save(); c.globalCompositeOperation='lighter';
        glowDisc(c, ox, oy, 10, 'rgba(255,110,168,.75)', 'rgba(255,110,168,0)');
        c.restore();
        oval(c, ox, oy, 3.6, 4.4, '#fff2f8', '#ff5e8c', 1.2);
      }
    } else if (st==='mythic_galaxy') {
      // Tilted Saturn ring front arc + orbiting miniature glowing planet!
      c.save(); c.translate(0, -22); c.rotate(-.32);
      c.strokeStyle='rgba(154,234,255,.88)'; c.lineWidth=2.6;
      c.beginPath(); c.ellipse(0, 0, 29, 8.5, 0, 0, Math.PI); c.stroke();
      const pa = time*2.6;
      oval(c, Math.cos(pa)*29, Math.sin(pa)*8.5, 4.2, 4.2, '#ffe88a', '#4f46a8', 1.2);
      c.restore();
    } else if (st==='mythic_shadow') {
      for (let k=0; k<4; k++) {
        const a = -time*3.8 + k*TAU/4;
        star(c, Math.cos(a)*26, -14 + Math.sin(a)*12, 4.6, 1.8, 4, -time*5, k%2?'#ff4268':'#b366ff', null);
      }
    } else if (st==='mythic_lotusgod') {
      // 5 Emerald-Gold Glowing Fireflies
      for (let k=0; k<5; k++) {
        const a = time*2.7 + k*TAU/5, ox = Math.cos(a)*26, oy = -14 + Math.sin(a*1.3)*14;
        c.save(); c.globalCompositeOperation='lighter';
        glowDisc(c, ox, oy, 8, 'rgba(125,245,212,.8)', 'rgba(125,245,212,0)');
        c.restore();
        oval(c, ox, oy, 2.5, 2.5, '#fff8c4');
      }
    } else if (st==='mythic_moonrabbit') {
      for (let k=0; k<4; k++) {
        const a = time*2.9 + k*TAU/4;
        star(c, Math.cos(a)*26, -15 + Math.sin(a)*12, 4.5, 1.7, 4, time*3, '#fff0a6', null);
      }
    }
  }
}

// ============================================================================
// 5 CHÍ TÔN (SUPREME) SKINS — Bespoke Sacred Halos, Divine Regalia & Combat FX
// ============================================================================
const SUPREME_FX = {
  supreme_emperor:  { slash1: '#fff5b8', slash2: '#f5c242', slash3: '#42f5d4', ghost: '#ffd966', glow: 'rgba(255,216,92,.58)' },
  supreme_laclong:  { slash1: '#e0fcff', slash2: '#2ac4f0', slash3: '#ffe066', ghost: '#4cd8ff', glow: 'rgba(42,196,240,.58)' },
  supreme_auco:     { slash1: '#fff7fb', slash2: '#ff9ec4', slash3: '#ffd566', ghost: '#ffb8d6', glow: 'rgba(255,168,210,.58)' },
  supreme_cosmos:   { slash1: '#ffffff', slash2: '#6ef2ff', slash3: '#9e66ff', ghost: '#7c8cff', glow: 'rgba(110,242,255,.58)' },
  supreme_voidgold: { slash1: '#fff4c4', slash2: '#ffcf5c', slash3: '#2c2238', ghost: '#ffcf5c', glow: 'rgba(255,207,92,.58)' },
};

function drawSupremeBackAura(c, st, col, acc, time) {
  const fx = SUPREME_FX[st] || SUPREME_FX.supreme_emperor;
  const pulse = .5 + .5 * Math.sin(time * 4.2);
  c.save();
  // Divine golden-elemental ground magic circle (triple concentric rotating rings)
  c.save();
  c.globalCompositeOperation = 'lighter';
  glowDisc(c, 0, -16, 52 + pulse * 8, fx.glow, 'rgba(0,0,0,0)');
  c.strokeStyle = fx.slash2; c.lineWidth = 2.6; c.globalAlpha = .85;
  c.beginPath(); c.ellipse(0, 7, 34, 12, 0, time * 2.2, time * 2.2 + 5.1); c.stroke();
  c.strokeStyle = fx.slash3; c.lineWidth = 2.0; c.globalAlpha = .72;
  c.beginPath(); c.ellipse(0, 7, 27, 9.5, 0, -time * 3.1, -time * 3.1 + 4.4); c.stroke();
  c.strokeStyle = fx.slash1; c.lineWidth = 1.3; c.globalAlpha = .58;
  c.setLineDash([4, 5]);
  c.beginPath(); c.ellipse(0, 7, 38, 13.5, 0, 0, TAU); c.stroke();
  c.setLineDash([]);
  c.restore();

  // Signature floating Sacred Mandala behind the head & shoulders
  c.save();
  c.translate(-2, -24);
  if (st === 'supreme_emperor') {
    // Rotating Imperial Bagua Sun-Wheel Halo
    c.rotate(time * .85);
    c.save(); c.globalCompositeOperation = 'lighter';
    c.strokeStyle = 'rgba(255,222,110,.88)'; c.lineWidth = 2.4;
    c.beginPath(); c.arc(0, 0, 31, 0, TAU); c.stroke();
    c.strokeStyle = 'rgba(66,245,212,.75)'; c.lineWidth = 1.6;
    c.beginPath(); c.arc(0, 0, 24, 0, TAU); c.stroke();
    for (let i = 0; i < 8; i++) {
      const a = i * TAU / 8;
      c.save(); c.rotate(a);
      poly(c, [[24, -2.5], [37, 0], [24, 2.5]], i % 2 ? '#ffe98a' : '#42f5d4', null);
      line(c, [[16, -4], [16, 4]], '#fff4b8', 1.6);
      line(c, [[19, -3.5], [19, 3.5]], '#f5c242', 1.4);
      c.restore();
    }
    c.restore();
  } else if (st === 'supreme_laclong') {
    // Spinning Đông Sơn Bronze Sun-Mandala + Coiling Azure Sea-Dragon!
    c.save(); c.rotate(time * .7);
    c.globalCompositeOperation = 'lighter';
    c.strokeStyle = 'rgba(255,224,102,.85)'; c.lineWidth = 2.3;
    c.beginPath(); c.arc(0, 0, 30, 0, TAU); c.stroke();
    for (let i = 0; i < 12; i++) {
      const a = i * TAU / 12;
      poly(c, [[Math.cos(a)*20, Math.sin(a)*20], [Math.cos(a)*34, Math.sin(a)*34], [Math.cos(a+.12)*22, Math.sin(a+.12)*22]], i % 2 ? '#ffe066' : '#52e5ff', null);
    }
    c.restore();
    const dPts = [];
    for (let i = 0; i <= 8; i++) {
      const t = i / 8;
      const dx = -34 + t * 62;
      const dy = -12 + Math.sin(t * 4.5 - time * 5.2) * 14;
      dPts.push([dx, dy]);
    }
    line(c, dPts, '#0f5c82', 9);
    line(c, dPts, '#3cd4ff', 5.2);
    line(c, dPts, '#ffe680', 1.8);
    const [hx, hy] = dPts[0];
    poly(c, [[hx-7, hy-3], [hx+3, hy-6], [hx+6, hy+1], [hx-2, hy+5]], '#3cd4ff', INK, 1.5);
    oval(c, hx-2, hy-1, 1.8, 1.8, '#ffe066');
  } else if (st === 'supreme_auco') {
    // Giant Blooming Iridescent Lotus-Mandala + Colossal Celestial Crane-Phoenix Wings!
    const flap = Math.sin(time * 7.2) * 7;
    c.save(); c.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 10; i++) {
      const a = time * .65 + i * TAU / 10;
      c.save(); c.rotate(a);
      poly(c, [[16, 0], [25, -4.5], [35, 0], [25, 4.5]], i % 2 ? 'rgba(255,180,214,.72)' : 'rgba(255,222,120,.72)', null);
      c.restore();
    }
    c.restore();
    for (const sgn of [-1, 1]) {
      c.save(); c.scale(sgn, 1);
      poly(c, [[8, 2], [28, -22 + flap], [46, -12 + flap * .9], [36, -2 + flap * .6], [42, 8 + flap * .4], [24, 12 + flap * .2], [10, 8]], '#fff4fa', INK, 1.6);
      poly(c, [[12, 2], [27, -15 + flap * .85], [38, -7 + flap * .75], [29, 2 + flap * .45], [14, 6]], '#ffbad6', null);
      poly(c, [[15, 2], [24, -8 + flap * .7], [30, -2 + flap * .5], [17, 4]], '#ffe07a', null);
      c.restore();
    }
  } else if (st === 'supreme_cosmos') {
    // Intersecting Twin Tilted Cosmic Orbit Rings + Deep-Space Nebula Vortex
    c.save(); c.globalCompositeOperation = 'lighter';
    glowDisc(c, 0, 0, 36, 'rgba(130,88,255,.55)', 'rgba(30,20,80,0)');
    for (const [tilt, spd, rCol] of [[.42, 1.8, '#6ef2ff'], [-.48, -2.1, '#c485ff']]) {
      c.save(); c.rotate(tilt);
      c.strokeStyle = rCol; c.lineWidth = 2.2; c.globalAlpha = .85;
      c.beginPath(); c.ellipse(0, 0, 38, 12, 0, 0, TAU); c.stroke();
      const a = time * spd;
      star(c, Math.cos(a) * 38, Math.sin(a) * 12, 5.5, 2.2, 4, time * 5, '#ffffff', rCol);
      c.restore();
    }
    c.restore();
  } else if (st === 'supreme_voidgold') {
    // Colossal Rotating Hắc Kim Thái Cực (Obsidian-Gold Taijitu Yin-Yang Halo)
    c.rotate(time * 1.15);
    c.save();
    oval(c, 0, 0, 31, 31, '#181420', '#ffcf5c', 2.4);
    c.fillStyle = '#fff3cf';
    c.beginPath(); c.arc(0, 0, 29.5, -Math.PI / 2, Math.PI / 2);
    c.arc(0, 14.75, 14.75, Math.PI / 2, -Math.PI / 2, true);
    c.arc(0, -14.75, 14.75, Math.PI / 2, -Math.PI / 2, false);
    c.closePath(); c.fill();
    oval(c, 0, -14.75, 4.8, 4.8, '#181420', '#ffcf5c', 1.2);
    oval(c, 0, 14.75, 4.8, 4.8, '#ffcf5c', '#181420', 1.2);
    c.globalCompositeOperation = 'lighter';
    c.strokeStyle = 'rgba(255,212,102,.85)'; c.lineWidth = 1.6;
    c.setLineDash([7, 6]);
    c.beginPath(); c.arc(0, 0, 36, 0, TAU); c.stroke();
    c.setLineDash([]);
    c.restore();
  }
  c.restore();
  c.restore();
}

function drawSupremeCharacter(c, st, col, acc, time, beat, pace) {
  const wave = Math.sin(time * 5.8) * 3.4;
  const hover = Math.sin(time * 4.2) * 2.2;
  drawSupremeBackAura(c, st, col, acc, time);

  c.save();
  c.translate(0, hover * .6);

  const bootCol = st === 'supreme_emperor' ? '#9e2620'
    : st === 'supreme_laclong' ? '#13577a'
    : st === 'supreme_auco' ? '#ff99be'
    : st === 'supreme_cosmos' ? '#2c2266' : '#181420';
  const foot = (x, y) => {
    oval(c, x, y, 6, 3.5, bootCol, INK, 1.4);
    line(c, [[x - 3, y - 1], [x + 3, y - 1]], '#ffe07a', 1.4);
  };
  foot(-7.5, 6.5 + Math.sin(beat) * pace * 2.5);
  foot(7.5, 6.5 - Math.sin(beat) * pace * 2.5);

  // 1) SWEEPING IMPERIAL CAPE / DIVINE RIBBONS
  if (st === 'supreme_emperor') {
    poly(c, [[-11, -17], [-34, -12 + wave], [-40, 5 + wave], [-22, 8], [-10, 0]], '#a81e22', INK, 1.8);
    line(c, [[-37, 2 + wave], [-20, 6]], '#ffd966', 2.8);
    line(c, [[-13, -15], [-31, -9 + wave]], '#42f5d4', 2);
  } else if (st === 'supreme_laclong') {
    poly(c, [[-11, -16], [-33, -10 + wave], [-38, 6 + wave], [-20, 7], [-10, 0]], '#0e496b', INK, 1.8);
    line(c, [[-35, 4 + wave], [-18, 5]], '#78f0ff', 2.6);
    line(c, [[-12, -14], [-30, -18 - wave]], '#ffe066', 2.8);
  } else if (st === 'supreme_auco') {
    line(c, [[-12, -16], [-32, -26 + wave], [-40, -6 - wave], [-26, 7 + wave]], '#ffbdd6', 4.4);
    line(c, [[-12, -16], [-32, -26 + wave], [-40, -6 - wave], [-26, 7 + wave]], '#fff5c4', 1.8);
    line(c, [[10, -14], [24, -20 - wave], [30, -2 + wave]], '#ffd97a', 2.6);
  } else if (st === 'supreme_cosmos') {
    poly(c, [[-11, -17], [-34, -14 + wave], [-40, 4 + wave], [-21, 7], [-10, 0]], '#161038', '#6ef2ff', 1.8);
    oval(c, -26, -6 + wave * .7, 1.8, 1.8, '#ffffff');
    oval(c, -31, 0 + wave * .8, 1.4, 1.4, '#6ef2ff');
    oval(c, -20, 1 + wave * .5, 1.6, 1.6, '#ffe680');
  } else if (st === 'supreme_voidgold') {
    poly(c, [[-11, -17], [-35, -13 + wave], [-41, 5 + wave], [-21, 8], [-10, 0]], '#14101c', '#ffcf5c', 1.9);
    line(c, [[-14, -14], [-34, -6 + wave]], '#ffcf5c', 2.6);
    line(c, [[-12, -6], [-36, 3 + wave]], '#fff3c4', 1.6);
  }

  // 2) ORNATE CHÍ TÔN ROBE / ARMOR TORSO
  poly(c, [[-14, -15], [-17, 1], [-10, 6.5], [10, 6.5], [16, 1], [14, -15], [0, -18]], col, INK, 1.9);
  if (st === 'supreme_emperor') {
    poly(c, [[-18, -14], [-9, -19], [-2, -11], [-14, -8]], '#ffe27a', INK, 1.6);
    poly(c, [[2, -11], [9, -19], [18, -14], [14, -8]], '#ffe27a', INK, 1.6);
    line(c, [[-14, -2], [14, -2]], '#b82422', 3.8);
    oval(c, 0, -2, 4.4, 4.4, '#42f5d4', '#8c5a12', 1.6);
    line(c, [[-7, -14], [0, -6], [7, -14]], '#fff4bf', 2.2);
  } else if (st === 'supreme_laclong') {
    poly(c, [[-18, -14], [-9, -18], [-3, -10], [-14, -7]], '#2ec4e8', INK, 1.6);
    poly(c, [[3, -10], [9, -18], [18, -14], [14, -7]], '#2ec4e8', INK, 1.6);
    line(c, [[-14, -1], [14, -1]], '#ffe066', 3.4);
    star(c, 0, -7, 6.2, 2.8, 8, time * .8, '#ffe066', '#6b4210');
  } else if (st === 'supreme_auco') {
    poly(c, [[-12, -14], [12, -14], [16, 5], [-16, 5]], '#fff5fa', INK, 1.6);
    line(c, [[-11, -13], [0, -4], [11, -13]], '#ff8cb8', 2.8);
    line(c, [[-13, -1], [13, -1]], '#ffd566', 3.2);
    oval(c, 0, -1, 4.2, 4.2, '#ff7aa8', '#ffe680', 1.6);
  } else if (st === 'supreme_cosmos') {
    poly(c, [[-17, -14], [-8, -18], [-2, -10], [-14, -8]], '#382a82', '#6ef2ff', 1.5);
    poly(c, [[2, -10], [8, -18], [17, -14], [14, -8]], '#382a82', '#6ef2ff', 1.5);
    line(c, [[-13, -2], [13, -2]], '#6ef2ff', 2.6);
    star(c, 0, -8, 6.5, 2.6, 4, time * 2, '#ffffff', '#6ef2ff');
  } else if (st === 'supreme_voidgold') {
    poly(c, [[-17, -16], [-11, -22], [-5, -13], [-14, -9]], '#ffcf5c', INK, 1.5);
    poly(c, [[5, -13], [11, -22], [17, -16], [14, -9]], '#ffcf5c', INK, 1.5);
    line(c, [[-10, -14], [0, -3], [10, -14]], '#ffcf5c', 2.8);
    oval(c, 0, -7, 4.8, 4.8, '#fff4cc', '#ffcf5c', 1.6);
    oval(c, 0, -7, 2.2, 2.2, '#181420');
  }

  // 3) NOBLE CHIBI HEAD, ROYAL HAIR & BESPOKE CHÍ TÔN CROWN
  const skinTone = st === 'supreme_cosmos' ? '#eef6ff' : st === 'supreme_voidgold' ? '#fff4e6' : '#ffe4cc';
  const hairCol = st === 'supreme_emperor' ? '#241c28'
    : st === 'supreme_laclong' ? '#dff7ff'
    : st === 'supreme_auco' ? '#2c1f36'
    : st === 'supreme_cosmos' ? '#1c1854' : '#f2effa';
  poly(c, [[-17, -26], [-21, -13 + wave * .4], [-13, -11], [13, -11], [19, -15 - wave * .3], [17, -26]], hairCol, INK, 1.6);
  oval(c, 1, -26, 16, 14.5, skinTone, INK, 1.8);
  poly(c, [[-15, -28], [-11, -39], [1, -41], [13, -38], [16, -27], [11, -32], [5, -29], [0, -33], [-7, -29], [-12, -32]], hairCol, INK, 1.6);

  if (st === 'supreme_emperor') {
    chibiEyes(c, -4, 7.5, -24.5, '#d9880b', 3.2, 'rgba(255,152,130,.45)', 'glow');
    poly(c, [[1.8, -32], [3.5, -29], [1.8, -27.5], [0.1, -29]], '#e02f28', '#ffe47a', 1);
    line(c, [[-1, -19.5], [2, -18.5], [5, -19.5]], '#8a4636', 1.6);
    poly(c, [[-13, -37], [14, -37], [12, -43], [-11, -43]], '#f5c242', INK, 1.7);
    poly(c, [[-21, -43], [22, -43], [19, -47], [-18, -47]], '#b82422', '#ffe680', 1.8);
    const sway = Math.sin(time * 5.5) * 1.8;
    for (let b = -2; b <= 2; b++) {
      const bx = b * 6.5 + 1;
      line(c, [[bx, -43], [bx + sway, -34]], '#ffe680', 1.2);
      oval(c, bx + sway, -34, 1.9, 1.9, b % 2 ? '#42f5d4' : '#fff7cc', '#8c5a10', .8);
    }
  } else if (st === 'supreme_laclong') {
    chibiEyes(c, -4, 7.5, -24.5, '#19a8d9', 3.2, 'rgba(120,220,255,.35)', 'glow');
    poly(c, [[1.8, -32.5], [4.2, -29.5], [1.8, -27.5], [-0.6, -29.5]], '#ffe066', '#1b89b8', 1.1);
    line(c, [[-1.5, -19.5], [2, -18.5], [5.5, -19.8]], '#5c3c36', 1.7);
    poly(c, [[-14, -37], [14, -37], [11, -42], [-11, -42]], '#ffe066', INK, 1.7);
    line(c, [[-9, -41], [-18, -53], [-26, -57]], '#ffe066', 4);
    line(c, [[-15, -49], [-10, -57]], '#ffe066', 2.8);
    line(c, [[10, -41], [19, -53], [27, -57]], '#ffe066', 4);
    line(c, [[16, -49], [11, -57]], '#ffe066', 2.8);
    const py = -54 + Math.sin(time * 5.2) * 2.2;
    c.save(); c.globalCompositeOperation = 'lighter';
    glowDisc(c, 1, py, 13, 'rgba(92,245,255,.82)', 'rgba(92,245,255,0)');
    c.restore();
    oval(c, 1, py, 4.8, 4.8, '#8ef8ff', '#13577a', 1.4);
    oval(c, 0, py - 1.2, 1.8, 1.8, '#ffffff');
  } else if (st === 'supreme_auco') {
    chibiEyes(c, -4, 7.5, -24.5, '#7c388c', 3.3, 'rgba(255,148,190,.55)', 'cute');
    oval(c, 1.8, -30, 2.2, 2.8, '#ff6ea8', '#ffe47a', 1);
    arc(c, 1.8, -20.5, 3.2, .15, Math.PI - .15, '#9e4466', 1.6);
    poly(c, [[-13, -38], [-5, -49], [1, -44], [7, -50], [14, -38]], '#ffd566', INK, 1.6);
    poly(c, [[-15, -39], [-25, -46 + wave * .4], [-17, -34]], '#ff99be', INK, 1.3);
    poly(c, [[15, -39], [25, -46 - wave * .4], [17, -34]], '#ff99be', INK, 1.3);
    oval(c, 1, -43, 3.8, 3.8, '#ff78ad', '#fff4cc', 1.3);
  } else if (st === 'supreme_cosmos') {
    chibiEyes(c, -4, 7.5, -24.5, '#6ef2ff', 3.3, 'rgba(138,110,255,.4)', 'glow');
    line(c, [[-1, -19.5], [4.5, -19.5]], '#8aa4ff', 1.6);
    const cy = -50 + Math.sin(time * 4.5) * 2.5;
    c.save(); c.translate(1, cy);
    c.save(); c.globalCompositeOperation = 'lighter';
    glowDisc(c, 0, 0, 17, 'rgba(110,242,255,.78)', 'rgba(158,102,255,0)');
    c.strokeStyle = '#6ef2ff'; c.lineWidth = 2.4;
    c.beginPath(); c.ellipse(0, 0, 16, 4.8, -.2, 0, TAU); c.stroke();
    c.restore();
    oval(c, 0, 0, 6.2, 6.2, '#080614', '#ffe680', 1.8);
    c.restore();
  } else if (st === 'supreme_voidgold') {
    c.save(); c.globalCompositeOperation = 'lighter';
    glowDisc(c, -4, -24.5, 7, 'rgba(255,207,92,.85)', 'rgba(0,0,0,0)');
    glowDisc(c, 7.5, -24.5, 7, 'rgba(255,255,255,.8)', 'rgba(0,0,0,0)');
    c.restore();
    oval(c, -4, -24.5, 3.2, 3.5, '#ffcf5c'); oval(c, -3.2, -25.8, 1.2, 1.2, '#ffffff');
    oval(c, 7.5, -24.5, 3.2, 3.5, '#e8f4ff'); oval(c, 8.3, -25.8, 1.2, 1.2, '#ffffff');
    line(c, [[-1, -19.5], [4.8, -19.8]], '#4a3d48', 1.6);
    const cy = -47 + Math.sin(time * 5) * 2.2;
    poly(c, [[-14, cy + 5], [-16, cy - 5], [-6, cy + 1], [1, cy - 9], [8, cy + 1], [17, cy - 5], [15, cy + 5]], '#181420', '#ffcf5c', 1.9);
    star(c, 1, cy - 2, 4.5, 1.8, 4, time * 3, '#fff4bf', null);
  }

  // 4) FOREGROUND SIGNATURE FLOATING RELICS & ORBITING EFFECTS
  if (st === 'supreme_emperor') {
    for (let k = 0; k < 3; k++) {
      const a = time * 2.8 + k * TAU / 3, ox = Math.cos(a) * 30, oy = -18 + Math.sin(a) * 12;
      c.save(); c.globalCompositeOperation = 'lighter';
      glowDisc(c, ox, oy, 9, k % 2 ? 'rgba(66,245,212,.7)' : 'rgba(255,218,92,.75)', 'rgba(0,0,0,0)');
      c.restore();
      star(c, ox, oy, 5.2, 2.2, 4, time * 4 + k, k % 2 ? '#42f5d4' : '#ffe87a', INK);
    }
  } else if (st === 'supreme_laclong') {
    for (let k = 0; k < 3; k++) {
      const a = -time * 2.9 + k * TAU / 3, ox = Math.cos(a) * 29, oy = -15 + Math.sin(a) * 11;
      c.save(); c.globalCompositeOperation = 'lighter';
      glowDisc(c, ox, oy, 9, 'rgba(92,235,255,.72)', 'rgba(0,0,0,0)');
      c.restore();
      oval(c, ox, oy, 4, 4, '#d9fcff', '#1b89b8', 1.3);
    }
  } else if (st === 'supreme_auco') {
    for (let k = 0; k < 5; k++) {
      const a = time * 2.4 + k * TAU / 5, ox = Math.cos(a) * 31, oy = -18 + Math.sin(a * 1.4) * 14;
      star(c, ox, oy, 4.8, 1.9, 4, time * 3.5 + k, k % 2 ? '#ffe47a' : '#ff9ec4', null);
    }
  } else if (st === 'supreme_cosmos') {
    const a1 = time * 2.6, a2 = time * 2.6 + Math.PI;
    const p1x = Math.cos(a1) * 31, p1y = -18 + Math.sin(a1) * 11;
    const p2x = Math.cos(a2) * 28, p2y = -14 + Math.sin(a2) * 10;
    oval(c, p1x, p1y, 4.6, 4.6, '#ffe47a', '#5942a8', 1.2);
    c.strokeStyle = '#ffffff'; c.lineWidth = 1.2;
    c.beginPath(); c.ellipse(p1x, p1y, 8, 2.5, -.3, 0, TAU); c.stroke();
    oval(c, p2x, p2y, 3.8, 3.8, '#6ef2ff', '#2a2270', 1.2);
  } else if (st === 'supreme_voidgold') {
    for (let s = 0; s < 2; s++) {
      const a = time * 3.1 + s * Math.PI;
      const sx = Math.cos(a) * 31, sy = -18 + Math.sin(a) * 12;
      c.save(); c.translate(sx, sy); c.rotate(a + Math.PI / 2);
      const bladeCol = s === 0 ? '#ffcf5c' : '#fff6d8';
      poly(c, [[0, -11], [2.4, -3], [1.6, 7], [-1.6, 7], [-2.4, -3]], bladeCol, '#181420', 1.1);
      line(c, [[-4.5, 4], [4.5, 4]], '#ffcf5c', 2.1);
      c.restore();
    }
  }
  c.restore();
}

function drawCollabCharacter(c, st, time, beat, pace) {
  // Bubu & Dudu Official-Style Collab Bears — extra chubby, plump squishy mochi silhouette matching reference!
  const BINK = '#4a3228';
  const isBubu = st === 'collab_bubu';
  const fur = isBubu ? '#ffffff' : '#c99370';
  const shade = isBubu ? '#f3ece7' : '#b8805d';
  const blush = isBubu ? '#ffb5c4' : '#f7b862';
  const stride = Math.sin(beat) * pace * 2.6;
  c.save();

  // Soft pastel collab aura behind bear
  c.save();
  c.globalCompositeOperation = 'lighter';
  glowDisc(c, 0, -16, 40, isBubu ? 'rgba(255,180,202,.30)' : 'rgba(247,184,98,.30)', 'rgba(0,0,0,0)');
  c.restore();

  // Plump stubby feet (Bubu has dark brown paws, Dudu has matching caramel-brown paws)
  const pawCol = isBubu ? BINK : fur;
  oval(c, -10.0, 6.8 + stride, 6.5, 4.3, pawCol, BINK, 2.0);
  oval(c, 10.0, 6.8 - stride, 6.5, 4.3, pawCol, BINK, 2.0);

  // Extra-chubby round mochi belly (wide, plush & huggable!)
  c.fillStyle = fur;
  c.strokeStyle = BINK;
  c.lineWidth = 2.2;
  c.beginPath();
  c.ellipse(0, -4.5, 20.6, 14.4, 0, 0, TAU);
  c.fill();
  c.stroke();
  // Soft round lower belly shading
  oval(c, 0, 2.5, 15.5, 5.8, shade, null);

  // Chunky stubby nub arms tucked at the plump sides
  const wave = Math.sin(time * 5.2) * 1.4;
  oval(c, -20.2, -5.5 + wave * 0.4, 5.4, 3.9, fur, BINK, 2.0);
  oval(c, 20.2, -5.5 - wave * 0.4, 5.4, 3.9, fur, BINK, 2.0);

  // Cute custom outfit wrapping the plump belly!
  if (isBubu) {
    // Bubu custom: Wide sky-blue sailor collar + dark brown neck bow + butter-yellow crossbody bag!
    poly(c, [[-16.2, -11.5], [16.2, -11.5], [12.8, -5.0], [0, -7.2], [-12.8, -5.0]], '#bfe4ff', BINK, 1.6);
    // Crossbody strap sweeping across chubby belly
    line(c, [[-12.8, -10.5], [11.2, 1.8]], '#f5cf58', 3.8);
    line(c, [[-12.8, -10.5], [11.2, 1.8]], BINK, 1.1);
    // Dark brown ribbon bow under chin (like ref!)
    oval(c, -3.0, -9.8, 4.0, 2.5, BINK);
    oval(c, 3.6, -9.8, 4.0, 2.5, BINK);
    oval(c, 0.3, -10.2, 2.2, 2.2, '#6e4a3b');
    // Butter-yellow crossbody pouch (like ref!)
    c.save(); c.translate(11.6, 1.2); c.rotate(-0.16);
    oval(c, 0, 0, 7.0, 5.2, '#ffe26a', BINK, 1.8);
    c.strokeStyle = BINK; c.lineWidth = 1.3;
    c.beginPath(); c.arc(0, -2.0, 4.8, 0.2, Math.PI - 0.2); c.stroke();
    c.restore();
  } else {
    // Dudu custom: Cozy wide cream cardigan vest + red festival bowtie + golden buttons!
    poly(c, [[-16.8, -11.8], [-18.5, 2.8], [-2.2, 5.8], [-2.2, -11.2]], '#fff6e4', BINK, 1.7);
    poly(c, [[16.8, -11.8], [18.5, 2.8], [2.2, 5.8], [2.2, -11.2]], '#fff6e4', BINK, 1.7);
    oval(c, -5.6, -4.2, 1.6, 1.6, '#e6aa3e', BINK, 0.9);
    oval(c, -5.6, 0.8, 1.6, 1.6, '#e6aa3e', BINK, 0.9);
    // Cute crimson bowtie under chin
    poly(c, [[-6.0, -11.6], [0, -9.3], [-6.0, -7.0]], '#e3495a', BINK, 1.4);
    poly(c, [[6.0, -11.6], [0, -9.3], [6.0, -7.0]], '#e3495a', BINK, 1.4);
    oval(c, 0, -9.3, 2.2, 2.2, '#ff8aa0', BINK, 1.1);
  }

  // Round Bear Ears positioned nicely on wide chubby head
  if (isBubu) {
    oval(c, -17.4, -35.8, 5.9, 5.4, BINK, BINK, 1.7);
    oval(c, 17.4, -35.8, 5.9, 5.4, BINK, BINK, 1.7);
  } else {
    oval(c, -17.4, -35.8, 6.0, 5.5, fur, BINK, 2.1);
    oval(c, -17.2, -35.4, 3.1, 2.8, '#5c3926');
    oval(c, 17.4, -35.8, 6.0, 5.5, fur, BINK, 2.1);
    oval(c, 17.2, -35.4, 3.1, 2.8, '#5c3926');
  }

  // Big Puffy-Cheek Squished Mochi Head (signature Bubu & Dudu dumpling cheeks!)
  c.fillStyle = fur;
  c.strokeStyle = BINK;
  c.lineWidth = 2.2;
  c.beginPath();
  c.moveTo(0, -39.6);
  c.bezierCurveTo(14.5, -39.6, 22.8, -32.2, 23.4, -21.2);
  c.bezierCurveTo(24.0, -13.2, 17.5, -10.0, 0, -10.0);
  c.bezierCurveTo(-17.5, -10.0, -24.0, -13.2, -23.4, -21.2);
  c.bezierCurveTo(-22.8, -32.2, -14.5, -39.6, 0, -39.6);
  c.closePath();
  c.fill();
  c.stroke();

  // Seamless wide neck fill so chubby head flows plushly into belly!
  oval(c, 0, -10.8, 15.0, 4.2, fur, null);

  // Iconic Bubu & Dudu Face: big plump oval blush cheeks, wide dot eyes, tiny 'ω' mouth!
  oval(c, -14.4, -18.8, 5.7, 3.8, blush);
  oval(c, 15.6, -18.8, 5.7, 3.8, blush);
  // Tiny dark dot eyes spaced wide apart on chubby face
  oval(c, -6.8, -22.6, 2.4, 2.5, '#3b251c');
  oval(c, 8.4, -22.6, 2.4, 2.5, '#3b251c');
  oval(c, -6.1, -23.3, 0.75, 0.75, '#ffffff');
  oval(c, 9.1, -23.3, 0.75, 0.75, '#ffffff');
  // Tiny 'ω' mouth right between the eyes
  c.strokeStyle = '#3b251c';
  c.lineWidth = 1.7;
  c.beginPath();
  c.arc(-1.1, -21.8, 2.0, 0.12, Math.PI - 0.08);
  c.stroke();
  c.beginPath();
  c.arc(2.9, -21.8, 2.0, 0.08, Math.PI - 0.12);
  c.stroke();

  // Dudu's adorable little seagull friend perched on top of head (from the reference photo!)
  if (!isBubu) {
    const sb = Math.sin(time * 4.2) * 1.1;
    c.save();
    c.translate(1, -42.5 + sb);
    // Little orange legs
    line(c, [[-1.5, 3], [-1.5, 0]], '#e8932c', 1.4);
    line(c, [[1.8, 3], [1.8, 0]], '#e8932c', 1.4);
    // Plump white body & head
    oval(c, 0, -2.5, 6.2, 4.0, '#ffffff', BINK, 1.4);
    oval(c, -4.6, -6.5, 3.4, 3.2, '#ffffff', BINK, 1.4);
    // Slate-grey folded wing + tail tip
    poly(c, [[-1.2, -4.2], [6.5, -3.5], [10.2, -1.8], [3.5, -0.4], [-1.2, -1.6]], '#6e757d', BINK, 1.2);
    // Tiny orange beak & dot eye
    poly(c, [[-7.6, -7.2], [-10.6, -6.1], [-7.5, -5.0]], '#f5a13b', BINK, 1.1);
    oval(c, -5.6, -7.0, 0.9, 0.9, '#2b1e1a');
    c.restore();
  }

  // Floating pastel hearts orbiting gently around Bubu & Dudu!
  for (let k = 0; k < 2; k++) {
    const a = time * 2.2 + k * Math.PI;
    const hx = Math.cos(a) * 30, hy = -20 + Math.sin(a * 1.3) * 10;
    drawHeart(c, hx, hy, 4.2, k === 0 ? (isBubu ? '#ff8fb3' : '#f7b862') : '#ffe37a', BINK, 0.8);
  }
  c.restore();
}

export function getOutfitFxProfile(outfit = {}) {
  const coatSt = outfit?.coat?.style || '';
  const fanSt = outfit?.fan?.style || '';
  const auraSt = outfit?.aura?.style || '';
  const hatSt = outfit?.hat?.style || '';
  const all = [coatSt, fanSt, auraSt, hatSt];
  const hasSup = all.some(s => s.startsWith('supreme_'));
  const hasCol = all.some(s => s.startsWith('collab_'));
  const hasMyth = all.some(s => s.startsWith('mythic_'));
  if (!hasSup && !hasCol && !hasMyth) return null;

  const primary = coatSt.startsWith('supreme_') || coatSt.startsWith('collab_') || coatSt.startsWith('mythic_')
    ? coatSt
    : (fanSt.startsWith('supreme_') || fanSt.startsWith('collab_') || fanSt.startsWith('mythic_') ? fanSt
      : (auraSt.startsWith('supreme_') || auraSt.startsWith('collab_') || auraSt.startsWith('mythic_') ? auraSt : hatSt));

  const tier = (hasSup || hasCol) ? 2 : 1;
  const palettes = {
    supreme_emperor: { colors: ['#fff8cc', '#ffd659', '#42f5d4', '#ffae38'], ring: '#ffd659', trail: 'rgba(255,214,89,.72)', shape: 'star', ultLabel: 'THIÊN ĐẾ GIÁNG LÂM!' },
    supreme_emperorfan: { colors: ['#fff8cc', '#ffd659', '#42f5d4'], ring: '#ffd659', trail: 'rgba(255,214,89,.68)', shape: 'star' },
    supreme_taiji: { colors: ['#fff8cc', '#ffd659', '#42f5d4'], ring: '#42f5d4', trail: 'rgba(66,245,212,.68)', shape: 'star' },
    supreme_laclong: { colors: ['#e0feff', '#38d0ff', '#ffe066', '#1888c4'], ring: '#38d0ff', trail: 'rgba(56,208,255,.72)', shape: 'star', ultLabel: 'LONG VƯƠNG HẢI TRIỀU!' },
    supreme_auco: { colors: ['#fff2f8', '#ff9ec4', '#ffd966', '#8cf5e8'], ring: '#ff9ec4', trail: 'rgba(255,158,196,.72)', shape: 'lotus', ultLabel: 'TIÊN MẪU TÁI THẾ!' },
    supreme_cosmos: { colors: ['#ffffff', '#7df2ff', '#a26eff', '#ffe680'], ring: '#7df2ff', trail: 'rgba(125,242,255,.72)', shape: 'star', ultLabel: 'TINH HÀ SỤP ĐỔ!' },
    supreme_cosmos_aura: { colors: ['#ffffff', '#7df2ff', '#a26eff', '#ffcf5c'], ring: '#a26eff', trail: 'rgba(162,110,255,.68)', shape: 'star' },
    supreme_voidgold: { colors: ['#fff6cc', '#ffcf5c', '#a26eff', '#ff9a38'], ring: '#ffcf5c', trail: 'rgba(255,207,92,.72)', shape: 'star', ultLabel: 'HỒNG MÔNG KHAI THIÊN!' },
    supreme_voidfan: { colors: ['#fff6cc', '#ffcf5c', '#a26eff'], ring: '#ffcf5c', trail: 'rgba(162,110,255,.68)', shape: 'star' },
    collab_bubu: { colors: ['#ff85ad', '#ffb8cf', '#ffe37a', '#ffffff'], ring: '#ff8fb3', trail: 'rgba(255,143,179,.75)', shape: 'heart', ultLabel: 'BUBU YÊU THƯƠNG ♥' },
    collab_dudu: { colors: ['#f7b862', '#ff9b82', '#fff3c4', '#ffb5c4'], ring: '#f7b862', trail: 'rgba(247,184,98,.75)', shape: 'heart', ultLabel: 'DUDU ÔM CHẶT ♥' },
    collab_heartfan: { colors: ['#ff85ad', '#ffe37a', '#ffb8cf', '#ffffff'], ring: '#ff8fb3', trail: 'rgba(255,158,184,.72)', shape: 'heart' },
    collab_heartaura: { colors: ['#ff85ad', '#f7b862', '#ffe37a'], ring: '#ff9eb8', trail: 'rgba(255,158,184,.70)', shape: 'heart' },
    mythic_phoenix: { colors: ['#fff6c4', '#ffae38', '#ff4b22'], ring: '#ff6b2b', trail: 'rgba(255,107,43,.68)', shape: 'flame' },
    mythic_phoenixfan: { colors: ['#fff6c4', '#ffae38', '#ff4b22'], ring: '#ff6b2b', trail: 'rgba(255,107,43,.65)', shape: 'flame' },
    mythic_phoenix_aura: { colors: ['#fff6c4', '#ffae38', '#ff4b22'], ring: '#ff6b2b', trail: 'rgba(255,107,43,.65)', shape: 'flame' },
    mythic_tiger: { colors: ['#ffffff', '#66f0ff', '#3da8ff'], ring: '#66f0ff', trail: 'rgba(102,240,255,.68)', shape: 'bolt' },
    mythic_dragon: { colors: ['#d9fff5', '#35e0b8', '#ffe275'], ring: '#35e0b8', trail: 'rgba(53,224,184,.68)', shape: 'star' },
    mythic_moonrabbit: { colors: ['#fff5fa', '#ffca5c', '#ffb3d0'], ring: '#ffca5c', trail: 'rgba(255,202,92,.65)', shape: 'lotus' },
    mythic_luckycat: { colors: ['#fff6b8', '#f5c242', '#ff5745'], ring: '#f5c242', trail: 'rgba(245,194,66,.68)', shape: 'star' },
    mythic_qilin: { colors: ['#9680ff', '#63f5dc', '#ffe066', '#ff94c2'], ring: '#63f5dc', trail: 'rgba(125,108,255,.68)', shape: 'star' },
    mythic_ninefox: { colors: ['#fff2f6', '#ff5e8c', '#ffe285'], ring: '#ff5e8c', trail: 'rgba(255,94,140,.66)', shape: 'lotus' },
    mythic_galaxy: { colors: ['#ffffff', '#8ae8ff', '#9c6eff'], ring: '#8ae8ff', trail: 'rgba(138,232,255,.68)', shape: 'star' },
    mythic_starfan: { colors: ['#ffffff', '#8ae8ff', '#9c6eff'], ring: '#8ae8ff', trail: 'rgba(138,232,255,.65)', shape: 'star' },
    mythic_nebula: { colors: ['#ffffff', '#72f2ff', '#8d6bff'], ring: '#8d6bff', trail: 'rgba(141,107,255,.65)', shape: 'star' },
    mythic_shadow: { colors: ['#ff4268', '#9c4dff', '#ffd6e2'], ring: '#ff4268', trail: 'rgba(255,66,104,.66)', shape: 'star' },
    mythic_lotusgod: { colors: ['#fff4f9', '#ff8ab4', '#7df5d4'], ring: '#ff8ab4', trail: 'rgba(255,138,180,.66)', shape: 'lotus' },
  };
  const base = palettes[primary] || { colors: ['#fff4c4', '#ffd566', '#7df2ff'], ring: '#ffd566', trail: 'rgba(255,213,102,.65)', shape: 'star' };
  return { tier, primary, ...base };
}

export function drawPlayer(c,p,look,time,team,outfit={},feel=0,ghosts=[],lightPos=null) {
  const t=teamPalette[team%2];
  const coatSpec=skinSpec(typeof outfit==='string'?outfit:(outfit?.coat||outfit?.color||outfit?.body),t.coat,'hoi',t.fringe);
  const coat=coatSpec.color, coatSt=coatSpec.style, coatAcc=coatSpec.accent;
  const fanSpecObj=skinSpec(outfit?.fan,'#ebc882','tre','#8c5a32');
  const auraSpecObj=outfit?.aura&&outfit.aura!=='default'?skinSpec(outfit.aura,'#ffd55a','rong','#52f0d8'):null;
  const fanSt=fanSpecObj.style, auraSt=auraSpecObj?.style||'';
  const isSupreme=coatSt.startsWith('supreme_');
  const isCollab=coatSt.startsWith('collab_');
  const isSupFan=fanSt.startsWith('supreme_'), isMythFan=fanSt.startsWith('mythic_'), isColFan=fanSt.startsWith('collab_');
  const isSupAura=auraSt.startsWith('supreme_'), isMythAura=auraSt.startsWith('mythic_'), isColAura=auraSt.startsWith('collab_');
  const supFx=isSupreme?(SUPREME_FX[coatSt]||SUPREME_FX.supreme_emperor):null;
  const colFx=isCollab?(coatSt==='collab_bubu'?{s1:'#ffffff',s2:'#ff8fb3',s3:'#ffe37a',ghost:'rgba(255,158,188,.54)'}:{s1:'#fff4cc',s2:'#f7b862',s3:'#ff9eb8',ghost:'rgba(247,184,98,.54)'}):null;
  const fanSlashFx=fanSt==='supreme_emperorfan'?{s1:'#fff4b8',s2:'#f5c242',s3:'#42f5d4',tier:2}
    :fanSt==='supreme_voidfan'?{s1:'#fff0b5',s2:'#ffcf5c',s3:'#9c6eff',tier:2}
    :fanSt==='collab_heartfan'?{s1:'#ffffff',s2:'#ff85ad',s3:'#ffe37a',tier:2,heart:true}
    :fanSt==='mythic_phoenixfan'?{s1:'#fff4b8',s2:'#ff6b2b',s3:'#ffd24c',tier:1}
    :fanSt==='mythic_starfan'?{s1:'#ffffff',s2:'#7df2ff',s3:'#8c6eff',tier:1}
    :null;
  const auraGhostFx=auraSt==='supreme_taiji'?{ghost:'rgba(255,214,89,.58)',star:'#42f5d4'}
    :auraSt==='supreme_cosmos_aura'?{ghost:'rgba(125,92,255,.58)',star:'#ffcf5c'}
    :auraSt==='collab_heartaura'?{ghost:'rgba(255,158,184,.54)',star:'#ffe37a',heart:true}
    :auraSt==='mythic_nebula'?{ghost:'rgba(114,242,255,.46)',star:'#b48aff'}
    :auraSt==='mythic_phoenix_aura'?{ghost:'rgba(255,102,41,.48)',star:'#ffe570'}
    :null;
  const dx=look.dx||0,dy=look.dy||0,speed=Math.hypot(dx,dy),pace=Math.min(1,speed/190);
  const beat=time*11+team*2+(p.index||0),bob=Math.sin(beat)*pace*1.8+.85*Math.sin(time*3.2+team+(p.index||0));
  const dir=team===0?1:-1;
  const swing=Math.max(feel,p.swing||0), charge=p.charge||0, dashing=(p.dash||0)>0;
  const ultReady=(p.spirit||0)>=100||p.ultArmed;

  if(ghosts.length){
    c.save();
    const fancyGhost=isSupreme||isCollab||isSupAura||isMythAura||isColAura||coatSt.startsWith('mythic_');
    if(fancyGhost)c.globalCompositeOperation='lighter';
    for(const g of ghosts){
      if(fancyGhost){
        const fxP=getOutfitFxProfile(outfit);
        const gCol=auraGhostFx?auraGhostFx.ghost:colFx?colFx.ghost:supFx?supFx.ghost:(fxP?.trail||'rgba(255,215,110,.45)');
        const sCol=auraGhostFx?auraGhostFx.star:colFx?colFx.s2:supFx?supFx.slash1:(fxP?.ring||'#ffe885');
        c.globalAlpha=g.alpha*.48;
        oval(c,g.x,g.y-14,22,26,gCol,sCol,1.6);
        if(isCollab||isColAura||auraGhostFx?.heart){
          drawHeart(c,g.x,g.y-16,8*g.alpha,sCol,null);
        } else {
          star(c,g.x,g.y-16,10*g.alpha,3.5*g.alpha,4,time*5,sCol,null);
        }
      } else {
        c.globalAlpha=g.alpha*.34;
        oval(c,g.x,g.y-12,18,22,coat);
      }
    }
    c.restore();
  }

  const sx=dashing?1.16:1+swing*.11-charge*.06;
  const sy=dashing?.86:1-swing*.08+charge*.06;

  c.save();c.translate(p.x,p.y);

  // High-tier movement acceleration speed-lines behind the player!
  if(speed>135){
    const fxP=getOutfitFxProfile(outfit);
    if(fxP){
      const moveAng=Math.atan2(dy,dx);
      const boost=Math.min(1,(speed-135)/220)+(dashing?.5:0);
      c.save();
      c.globalCompositeOperation='lighter';
      c.rotate(moveAng+Math.PI);
      const lineCnt=fxP.tier>=2?4:3;
      for(let li=0;li<lineCnt;li++){
        const ly=(li-(lineCnt-1)/2)*10;
        const len=(16+boost*26)*(0.75+0.25*Math.sin(time*18+li*2.1));
        c.globalAlpha=Math.min(.75,boost*.55);
        line(c,[[14,ly-10],[14+len,ly-10]],fxP.colors[li%fxP.colors.length],fxP.tier>=2?2.4:1.8);
      }
      c.restore();
    }
  }

  // Realistic directional ground shadow cast away from the glowing lantern!
  if(lightPos){
    const lx=p.x-lightPos.x, ly=p.y-lightPos.y, ld=Math.hypot(lx,ly)||1;
    const offX=Math.max(-14,Math.min(14,(lx/ld)*9));
    const offY=Math.max(-6,Math.min(10,(ly/ld)*5));
    oval(c,offX,11+offY*.4,25*sx,8,'rgba(20,16,28,.24)');
  }
  oval(c,1,10,22*sx,6.5,'rgba(32,22,30,.22)');

  // Optional equipped Aura underfoot!
  if(outfit?.aura&&outfit.aura!=='default'){
    drawAura(c,skinSpec(outfit.aura,'#ffd55a','rong','#52f0d8'),time);
  }

  // Swirling Spirit Ready / Ultimate Armed aura
  if(ultReady){
    c.save();c.globalCompositeOperation='lighter';
    const pulse=.55+.45*Math.sin(time*8);
    glowDisc(c,0,-10,36+pulse*10,p.ultArmed?'rgba(255,148,64,.42)':'rgba(255,212,92,.30)','rgba(255,160,60,0)');
    c.strokeStyle=p.ultArmed?'#ff9848':'#ffd966';c.lineWidth=2.2;c.globalAlpha=.65;
    c.beginPath();c.arc(0,-10,27+pulse*4,time*3,time*3+2.2);c.stroke();
    c.beginPath();c.arc(0,-10,27+pulse*4,time*3+Math.PI,time*3+Math.PI+2.2);c.stroke();
    c.restore();
  }

  c.save();c.scale(dir*sx,sy);c.translate(0,bob);c.rotate(Math.max(-.12,Math.min(.12,dy*.00045))*dir);
  const isCustom=coatSt.startsWith('mythic_')||coatSt.startsWith('chibi_')||coatSt.startsWith('hero_');
  if(isSupreme){
    drawSupremeCharacter(c,coatSt,coat,coatAcc,time,beat,pace);
  } else if(isCollab){
    drawCollabCharacter(c,coatSt,time,beat,pace);
  } else if(isCustom){
    drawCustomCharacter(c,coatSt,coat,coatAcc,time,beat,pace);
  } else {
    const shoe=(x,y)=>{oval(c,x,y,6.5,3.5,'#44404a',INK,1.5);line(c,[[x-3,y-1],[x+2,y-1]],cream,1.3)};
    shoe(-9,7+Math.sin(beat)*pace*3);shoe(9,7-Math.sin(beat)*pace*3);

    // Back silhouette layer per coat style (fox tails, war cape, swordsman cloak, flowing ribbons!)
    const wave=Math.sin(time*6+(p.index||0))*3;
    if(coatSt==='holy'){
      // 3 fluffy animated swaying Spirit Fox Tails!
      for(let ti=-1;ti<=1;ti++){
        const tw=Math.sin(time*5+ti*1.4)*4;
        poly(c,[[-12,-6],[-26,-15+ti*9+tw],[-36,-11+ti*11+tw],[-32,-4+ti*10+tw],[-16,0]],'#fff8f0',INK,1.6);
        poly(c,[[-29,-13+ti*10+tw],[-36,-11+ti*11+tw],[-32,-6+ti*10+tw]],coatAcc,null);
      }
    } else if(coatSt==='rong'){
      // Billowing crimson General War Cape
      poly(c,[[-12,-16],[-30,-10+wave],[-34,4+wave],[-18,6],[-10,-2]],coatAcc,INK,1.8);
      line(c,[[-28,2+wave],[-16,4]],'#ffd966',2.2);
    } else if(coatSt==='kiem'){
      // Windswept Wandering Swordsman Cloak + floating scarf
      poly(c,[[-10,-16],[-31,-14+wave],[-36,-2+wave*1.2],[-22,5],[-10,0]],'#1d2a3d',INK,1.8);
      line(c,[[-14,-13],[-32,-17-wave]],coatAcc,3);
    } else if(coatSt==='dao'||coatSt==='may'){
      // Twin silk floating festival ribbons
      line(c,[[-12,-12],[-26,-16+wave],[-34,-9-wave]],coatAcc,3.2);
      line(c,[[-10,-6],[-24,-4-wave],[-31,3+wave]],coat,2.6);
    } else {
      poly(c,[[-15,-11],[-27,-13],[-25,-9],[-30,-6],[-19,-4],[-22,0],[-10,-3]],t.cloth,INK,1.6);
    }

    // Main torso tunic / armor / robe with rich detailing
    poly(c,[[-14,-15],[-18,-6],[-12,4],[0,6],[12,3],[15,-10],[8,-18]],coat,INK,1.9);
    if(coatSt==='rong'){
      // Layered gold scale plates + crimson belt + brass chest emblem
      poly(c,[[-17,-14],[-8,-18],[0,-11],[-13,-8]],'#f5cc64',INK,1.5);
      poly(c,[[4,-17],[16,-13],[14,-7],[4,-10]],'#f5cc64',INK,1.5);
      line(c,[[-14,-2],[13,-2]],coatAcc,3.2);
      oval(c,1,-6,4.2,4.2,'#ffe480',INK,1.3);
    } else if(coatSt==='holy'){
      // Shrine kimono V-collar + sacred red cord bow
      line(c,[[-7,-15],[2,-4],[9,-14]],coatAcc,2.6);
      line(c,[[-13,0],[12,-1]],coatAcc,3.2);
      oval(c,2,-1,3.2,3.2,'#ffd86b',INK,1.1);
    } else if(coatSt==='kiem'){
      // Diagonal woven sash + sword hilt peeking behind shoulder
      line(c,[[-12,-14],[11,2]],coatAcc,3);
      line(c,[[-16,-17],[-23,-25]],'#d6aa54',3.2);
    } else if(coatSt==='phaohoa'){
      // Gold firework starbursts embroidered on midnight jacket
      line(c,[[-13,-1],[-4,2],[10,1]],coatAcc,2.4);
      star(c,-3,-6,5,1.8,4,time,coatAcc,null);star(c,7,-10,3.5,1.3,4,-time,'#fff5c4',null);
    } else if(coatSt==='ngoc'){
      // Imperial teal diagonal lapel + pearl frog buttons
      line(c,[[-6,-16],[7,-9],[6,3]],coatAcc,2.4);
      oval(c,4,-10,1.7,1.7,'#fff9e6');oval(c,5,-5,1.7,1.7,'#fff9e6');
    } else {
      line(c,[[-13,-1],[-4,2],[8,1]],coatAcc,2.4);line(c,[[1,-12],[2,2]],t.shadow,1.8);
    }
    poly(c,[[-16,-34],[-21,-29],[-19,-23],[-23,-18],[-17,-15],[-20,-10],[-12,-10],[-10,-6],[-2,-8],[5,-5],[9,-9],[16,-8],[16,-16],[23,-18],[20,-28],[12,-32]],t.fringe,INK,2);
    oval(c,-2,-23,19,15,coat,INK,1.7);
    oval(c,-17,-30,7.5,7,t.cloth,INK,1.8);arc(c,-17,-30,3.7,0,Math.PI*1.55,t.shadow,1.5);
    poly(c,[[-11,-35],[-15,-42],[-8,-40],[-6,-45],[-1,-36]],t.cloth,INK,1.6);
    oval(c,9,-25,9.4,9.4,t.fringe,INK,1.8);oval(c,12,-24,4.5,5,INK);
    oval(c,13.3,-26,1.5,1.5,'#fff8df');line(c,[[1,-32],[5,-36],[12,-34],[16,-32]],t.shadow,2.4);
    oval(c,15,-15,8.8,4.9,t.cloth,INK,1.5);
    oval(c,19,-18.8,4.3,2.4,t.shadow,INK,1.2);
    line(c,[[5,-11],[13,-9.8],[18,-11]],INK,1.5);poly(c,[[7,-11],[9,-7],[11,-11]],cream,INK,.8);
    line(c,[[-9,-21],[-3,-24],[-4,-19],[0,-20]],cream,1.7);
  }
  if(outfit?.hat&&outfit.hat!=='default'&&outfit.hat!=='base'){
    c.save();
    if(isSupreme||isCustom||isCollab)c.translate(0,-4);
    drawHat(c,skinSpec(outfit.hat,t.shadow,'khandong',t.fringe),t,time);
    c.restore();
  }
  c.restore();

  // Status effect overlays: Frozen Ice Shell / Thần Tốc Speed Ring / Quạt Thần Gold Glow
  if((p.boostTimer||0)>0){
    c.save();c.globalCompositeOperation='lighter';
    c.strokeStyle='#5df5e2';c.lineWidth=2.5;
    c.beginPath();c.ellipse(0,7,26+Math.sin(time*14)*2,9,0,0,TAU);c.stroke();
    c.restore();
  }
  if((p.wideTimer||0)>0){
    c.save();c.globalCompositeOperation='lighter';
    c.strokeStyle='#ffd95e';c.lineWidth=2.4;
    c.beginPath();c.arc(0,-12,30+Math.sin(time*9)*2,0,TAU);c.stroke();
    c.restore();
  }
  if((p.frozen||0)>0){
    c.save();
    poly(c,[[-19,4],[-21,-18],[-10,-36],[10,-36],[21,-18],[19,4]],'rgba(120,225,255,.32)','#c8f6ff',2);
    star(c,-12,-28,5.5,2.2,4,time*2,'#ffffff','#4db8e8');
    star(c,13,-6,4.5,1.8,4,-time*2.5,'#e8fcff','#4db8e8');
    c.restore();
  }

  const ang=Math.atan2(p.aimY||0,p.aimX||dir);
  const fanAng=ang+dir*(charge*.68-Math.sin(swing*Math.PI*.83)*1.34);
  if(swing>.02){
    c.save();c.globalCompositeOperation='lighter';
    if(isSupreme||isCollab||isSupFan||isMythFan||isColFan||coatSt.startsWith('mythic_')){
      const fxP=getOutfitFxProfile(outfit);
      const s1=fanSlashFx?fanSlashFx.s1:colFx?colFx.s1:supFx?supFx.slash1:(fxP?.colors?.[0]||'#fff5cf');
      const s2=fanSlashFx?fanSlashFx.s2:colFx?colFx.s2:supFx?supFx.slash2:(fxP?.ring||'#ffd16b');
      const s3=fanSlashFx?fanSlashFx.s3:colFx?colFx.s3:supFx?supFx.slash3:(fxP?.colors?.[2]||'#ff983c');
      const isTier2=isSupreme||isCollab||isSupFan||isColFan;
      const heartSlash=isCollab||isColFan||fanSlashFx?.heart;
      c.globalAlpha=swing*.85;
      arc(c,0,-8,isTier2?50:46,ang-(isTier2?1.08:.98),ang+(isTier2?1.08:.98),s2,(isTier2?7:5.5)*swing+2);
      c.globalAlpha=swing*.75;
      arc(c,0,-8,42,ang-.95,ang+.95,s1,4.5*swing+1.4);
      c.globalAlpha=swing*.58;
      arc(c,0,-8,33,ang-.78,ang+.78,s3,3.2*swing+1);
      for(let s=-1;s<=1;s++){
        if(!isTier2&&s===0)continue;
        const sa=ang+s*.62;
        if(heartSlash){
          drawHeart(c,Math.cos(sa)*48,-8+Math.sin(sa)*48,(isTier2?8:6)*swing,s===0?s3:s2,null);
        } else {
          star(c,Math.cos(sa)*48,-8+Math.sin(sa)*48,(isTier2?9:6.5)*swing,3*swing,4,time*9+s,s1,null);
        }
      }
    } else {
      c.globalAlpha=swing*.64;
      arc(c,0,-8,42,ang-.92,ang+.92,p.ultArmed?'#ff9b4a':'#fff5cf',4.5*swing+1.5);
      c.globalAlpha=swing*.42;
      arc(c,0,-8,34,ang-.72,ang+.72,'#ffd16b',2.5);
    }
    c.restore();
  }
  const fanScale=(.82+.1*swing)*((p.wideTimer||0)>0?1.24:1);
  drawFan(c,dir*(12+4*swing),-7+bob,fanAng,.63+.34*charge+.12*swing,fanScale,outfit?.fan,charge,p.ultArmed,time);

  if(charge>.06){
    c.save();
    const ready=charge>=.94;
    c.beginPath();c.arc(0,14,24,0,Math.PI*charge);
    c.strokeStyle=ready?'#fff4a3':'#f6c754';c.lineWidth=ready?4.2:3.2;c.stroke();
    if(ready){
      c.globalCompositeOperation='lighter';
      glowDisc(c,0,-4,32,'rgba(255,222,110,.26)','rgba(255,180,70,0)');
    }
    c.restore();
  }
  c.restore();
}

export function drawBall(c,b,t,mapId,trail,heat=0,squash=0,scale=1,isDecoy=false) {
  const v=Math.hypot(b.vx,b.vy),a=v>10?Math.atan2(b.vy,b.vx):Math.PI*.65;
  const hot=Math.min(1,Math.max(heat,(v-480)/440,b.firework?1:0));
  if(trail.length>1){
    c.save();
    for(let i=1;i<trail.length;i++){
      const alpha=(i/trail.length)*(isDecoy?.55:1);
      c.globalAlpha=alpha*(.36+hot*.28);
      const col=b.ult==='thienloi'?'#66f0ff':b.ult==='bangphong'?'#88e4ff':b.feint?'#7be6d8':b.firework?'#ff6e3b':hot>.55?'#ff8d4a':mapId==='noel'||mapId==='bienngoc'?'#8edbe6':'#e5a44b';
      line(c,[[trail[i-1].x,trail[i-1].y],[trail[i].x,trail[i].y]],col,(2+alpha*(8+hot*4))*scale);
    }
    c.globalCompositeOperation='lighter';
    for(let i=Math.max(1,trail.length-5);i<trail.length;i++){
      const alpha=(i/trail.length)*(isDecoy?.45:1);
      c.globalAlpha=alpha*.45;
      line(c,[[trail[i-1].x,trail[i-1].y],[trail[i].x,trail[i].y]],'#fff6d6',(1.5+alpha*3.5)*scale);
    }
    c.restore();
  }
  if(b.ult==='thienloi'&&v>100){
    c.save();c.globalCompositeOperation='lighter';
    const jx=(Math.sin(t*60)*6), jy=(Math.cos(t*73)*6);
    line(c,[[b.x-Math.cos(a)*26,b.y-Math.sin(a)*26],[b.x-Math.cos(a)*13+jx,b.y-Math.sin(a)*13+jy],[b.x,b.y]],'#9ef7ff',2.6*scale);
    c.restore();
  }

  c.save();c.translate(b.x,b.y);
  if(isDecoy)c.globalAlpha=.74+.18*Math.sin(t*24);
  oval(c,1,8*scale,10.5*scale,3.8*scale,'rgba(40,26,28,.22)');

  c.save();c.globalCompositeOperation='lighter';
  const ballGlow=b.ult==='thienloi'?'rgba(102,240,255,.78)':b.ult==='bangphong'?'rgba(130,224,255,.72)':b.firework?'rgba(255,148,68,.68)':hot>.5?'rgba(255,186,88,.55)':'rgba(255,222,135,.42)';
  glowDisc(c,0,0,(22+hot*16)*scale,ballGlow,'rgba(255,170,70,0)');
  c.restore();

  if(Math.abs(b.spin||0)>.14&&v>80){
    const sdir=b.spin>0?1:-1;
    c.save();c.rotate(t*14*sdir);c.globalAlpha=Math.min(.85,Math.abs(b.spin));
    arc(c,0,0,16*scale,0,1.5,b.ult==='locxoay'?'#7df4e2':'#fff4cc',2);
    arc(c,0,0,16*scale,Math.PI,Math.PI+1.5,'#ffd16b',2);
    c.restore();
  }

  c.rotate(a);
  const stretch=1+Math.min(.22,v/3800)-squash*.18;
  const widthScale=1/stretch;
  c.scale(stretch*scale,widthScale*scale);
  line(c,[[-7,-2],[-14,Math.sin(t*19)*2.2],[-21,Math.sin(t*14)*3.2]],b.firework?'#ff4e2b':hot>.55?'#ff5b3b':'#c85240',2.2);
  if(mapId==='noel'){
    star(c,0,0,13,7.3,5,-Math.PI/2-t*.9,'#ffd369','#6d3b37');
    oval(c,-1,-1,3.5,3,'#fff9d6');
  } else if(b.ult==='bangphong'){
    star(c,0,0,13,6.5,6,t*3,'#b8f4ff','#1b6c94');
    oval(c,0,0,4,4,'#ffffff');
  } else {
    oval(c,0,0,11,9.3,b.ult==='thienloi'?'#66f0ff':b.firework?'#ff7b2e':hot>.6?'#ff983c':'#f7a548','#703b36',1.9);
    oval(c,0,0,5.5,9,null,'#d26f37',1.3);
    line(c,[[-6,-6],[0,-8]],cream,1.7);
    oval(c,-1.5,-1,2.6,2.2,'rgba(255,250,214,.85)');
  }
  c.restore();
}
