// Realistic handcrafted court art: snowdrifts, footprints, ice sheen, terracotta bricks,
// wet flagstone reflections, lakeside fireworks, reactive drums/pillars/ring, lighting & diegetic UI.
import { W, H, DRUM_LEFT, DRUM_RIGHT, WIND_HALF, DASH_COOLDOWN, RING_HALF, PILLARS } from '/shared/engine.mjs';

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
  } else {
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
  }
  c.restore();
}

export function boardArt(mapId) {
  const t=paperThemes[mapId]||paperThemes.noel;
  const image=document.createElement('canvas');image.width=1132;image.height=680;
  const c=image.getContext('2d');c.translate(66,60);c.lineJoin='round';c.lineCap='round';
  let r=499;const rand=()=>((r=(Math.imul(r,1664525)+1013904223)>>>0)/4294967296);

  // Outer frame (transparent water-edge margin for phaohoa, rich wood/snow frame for others)
  if(mapId==='phaohoa'){
    c.fillStyle='rgba(12,20,34,.82)';c.beginPath();c.roundRect(-24,-22,1048,604,16);c.fill();
    c.fillStyle='#3b4257';c.beginPath();c.roundRect(-16,-16,1032,592,11);c.fill();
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
  } else {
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

export function drawFan(c,x,y,ang,op,k,fanColor,charge=0,ultArmed=false) {
  c.save();c.translate(x,y);c.rotate(ang);c.scale(k,k);
  const spread=.3+op*.69;const edge=[];
  for(let i=0;i<=8;i++){const a=-spread+spread*i/4,r=35+(i%2?-.8:1.3);edge.push([Math.cos(a)*r,Math.sin(a)*r]);}
  if(charge>.2||ultArmed){
    c.save();c.globalCompositeOperation='lighter';
    const r=ultArmed?46:26+charge*18;
    glowDisc(c,18,0,r,ultArmed?'rgba(255,156,64,.65)':`rgba(255,214,102,${(charge*.48).toFixed(3)})`,'rgba(255,168,68,0)');
    c.restore();
  }
  poly(c,[[-4,0],...edge],ultArmed?'#ffcb5e':(fanColor||'#e8be73'),INK,1.8);
  for(let i=0;i<edge.length;i++)line(c,[[0,0],[edge[i][0]*.96,edge[i][1]*.96]],i%2?'#b28050':'#ffdf9b',1.1);
  line(c,[[-7,0],[3,0]],'#805444',3);oval(c,-1,0,1.7,1.7,cream);c.restore();
}

export function drawPlayer(c,p,look,time,team,outfit={},feel=0,ghosts=[],lightPos=null) {
  const t=teamPalette[team%2], coat=skinColor(typeof outfit==='string'?outfit:outfit?.color||outfit?.coat||outfit?.body,t.coat);
  const dx=look.dx||0,dy=look.dy||0,speed=Math.hypot(dx,dy),pace=Math.min(1,speed/190);
  const beat=time*11+team*2+(p.index||0),bob=Math.sin(beat)*pace*1.8+.85*Math.sin(time*3.2+team+(p.index||0));
  const dir=team===0?1:-1;
  const swing=Math.max(feel,p.swing||0), charge=p.charge||0, dashing=(p.dash||0)>0;
  const ultReady=(p.spirit||0)>=100||p.ultArmed;

  if(ghosts.length){
    c.save();
    for(const g of ghosts){
      c.globalAlpha=g.alpha*.34;
      oval(c,g.x,g.y-12,18,22,coat);
    }
    c.restore();
  }

  const sx=dashing?1.16:1+swing*.11-charge*.06;
  const sy=dashing?.86:1-swing*.08+charge*.06;

  c.save();c.translate(p.x,p.y);

  // Realistic directional ground shadow cast away from the glowing lantern!
  if(lightPos){
    const lx=p.x-lightPos.x, ly=p.y-lightPos.y, ld=Math.hypot(lx,ly)||1;
    const offX=Math.max(-14,Math.min(14,(lx/ld)*9));
    const offY=Math.max(-6,Math.min(10,(ly/ld)*5));
    oval(c,offX,11+offY*.4,25*sx,8,'rgba(20,16,28,.24)');
  }
  oval(c,1,10,22*sx,6.5,'rgba(32,22,30,.22)');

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
  const shoe=(x,y)=>{oval(c,x,y,6.5,3.5,'#44404a',INK,1.5);line(c,[[x-3,y-1],[x+2,y-1]],cream,1.3)};
  shoe(-9,7+Math.sin(beat)*pace*3);shoe(9,7-Math.sin(beat)*pace*3);
  poly(c,[[-14,-15],[-18,-6],[-12,4],[0,6],[12,3],[15,-10],[8,-18]],coat,INK,1.9);
  poly(c,[[-15,-11],[-27,-13],[-25,-9],[-30,-6],[-19,-4],[-22,0],[-10,-3]],t.cloth,INK,1.6);
  line(c,[[-13,-1],[-4,2],[8,1]],t.fringe,2.2);line(c,[[1,-12],[2,2]],t.shadow,1.8);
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
  if(outfit?.hat&&outfit.hat!=='default'&&outfit.hat!=='base'){
    poly(c,[[-14,-35],[-7,-45],[5,-47],[9,-36]],skinColor(outfit.hat,t.shadow),INK,1.8);line(c,[[-15,-35],[12,-36]],t.fringe,3)
  }
  c.restore();

  const ang=Math.atan2(p.aimY||0,p.aimX||dir);
  const fanAng=ang+dir*(charge*.68-Math.sin(swing*Math.PI*.83)*1.34);
  if(swing>.02){
    c.save();c.globalCompositeOperation='lighter';
    c.globalAlpha=swing*.64;
    arc(c,0,-8,42,ang-.92,ang+.92,p.ultArmed?'#ff9b4a':'#fff5cf',4.5*swing+1.5);
    c.globalAlpha=swing*.42;
    arc(c,0,-8,34,ang-.72,ang+.72,'#ffd16b',2.5);
    c.restore();
  }
  drawFan(c,dir*(12+4*swing),-7+bob,fanAng,.63+.34*charge+.12*swing,.82+.1*swing,skinColor(outfit?.fan,'#ebc882'),charge,p.ultArmed);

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
      const col=b.feint?'#7be6d8':b.firework?'#ff6e3b':hot>.55?'#ff8d4a':mapId==='noel'?'#8edbe6':'#e5a44b';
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

  c.save();c.translate(b.x,b.y);
  if(isDecoy)c.globalAlpha=.74+.18*Math.sin(t*24);
  oval(c,1,8*scale,10.5*scale,3.8*scale,'rgba(40,26,28,.22)');

  c.save();c.globalCompositeOperation='lighter';
  glowDisc(c,0,0,(22+hot*16)*scale,b.firework?'rgba(255,148,68,.68)':hot>.5?'rgba(255,186,88,.55)':'rgba(255,222,135,.42)','rgba(255,170,70,0)');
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
  } else {
    oval(c,0,0,11,9.3,b.firework?'#ff7b2e':hot>.6?'#ff983c':'#f7a548','#703b36',1.9);
    oval(c,0,0,5.5,9,null,'#d26f37',1.3);
    line(c,[[-6,-6],[0,-8]],cream,1.7);
    oval(c,-1.5,-1,2.6,2.2,'rgba(255,250,214,.85)');
  }
  c.restore();
}
