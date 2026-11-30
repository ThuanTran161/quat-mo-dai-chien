import { W,H,MAPS,ULTS,BUFF_CARDS,createGame,stepGame,botInput,PILLARS,GOAL_HALF,BALL_RADIUS,WIND_HALF } from '/shared/engine.mjs';
import {boardArt,drawParallaxBackdrop,drawSnowTracks,drawMapLive,drawDiegeticHUD,drawLightingAndBloom,drawBall,drawPlayer,drawHeart,getOutfitFxProfile} from './court-art.mjs';
import {makeAudio} from './court-sound.mjs';
import {Game, Scene, CANVAS, Scale} from '/vendor/phaser.mjs';

export const STICKERS=['Tao lạy m','Tha anh đi em','Đừng nhờn với bố','Tính hết rồi','Xin vía đôi tay'];
const stamps=['🙏','☃','♛','☞','✋'];
const svgBack='<svg class="qm-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>';
const svgMenu='<svg class="qm-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
const svgSmile='<svg class="qm-svg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8.5 14.5c1 1.5 2.2 2.2 3.5 2.2s2.5-.7 3.5-2.2"/><circle cx="9" cy="10" r="1" fill="currentColor"/><circle cx="15" cy="10" r="1" fill="currentColor"/></svg>';
const svgZoom='<svg class="qm-svg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8M11 8v6M8 11h6"/></svg>';
const svgFull='<svg class="qm-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';

const tau=Math.PI*2,clamp=(v,min,max)=>Math.min(max,Math.max(min,v));
const lerp=(a,b,t)=>a+(b-a)*t;

// Exact client-side prediction physics matching shared/engine.mjs movePlayer
function stepPredPlayer(p,input,dt,carrying,phase,side){
  let mx=clamp(input.mx||0,-1,1),my=clamp(input.my||0,-1,1);
  const mlen=Math.hypot(mx,my);if(mlen>1){mx/=mlen;my/=mlen;}
  p.dash=Math.max(0,(p.dash||0)-dt);
  p.dashCd=Math.max(0,(p.dashCd||0)-dt);
  p.frozen=Math.max(0,(p.frozen||0)-dt);
  p.boostTimer=Math.max(0,(p.boostTimer||0)-dt);
  p.wideTimer=Math.max(0,(p.wideTimer||0)-dt);
  p.swing=Math.max(0,(p.swing||0)-dt*4.4);
  const hasFast=Array.isArray(p.buffs)&&p.buffs.includes('fastDash');
  if(input.dash&&p.dashCd<=0&&!carrying&&phase==='play'){
    let dx=mx,dy=my;const dl=Math.hypot(dx,dy);
    if(dl>.1){dx/=dl;dy/=dl;}else{const vl=Math.hypot(p.vx,p.vy);if(vl>40){dx=p.vx/vl;dy=p.vy/vl;}else{dx=side?-1:1;dy=0;}}
    p.dash=.14;p.dashCd=1.35*(hasFast?.65:1);p.dashX=dx;p.dashY=dy;
  }
  if(p.dash>0){
    const fm=p.frozen>0?.65:1;
    p.vx=p.dashX*740*fm;p.vy=p.dashY*740*fm;
  }else{
    const bSpd=hasFast?1.14:1, bm=p.boostTimer>0?1.28:1, fm=p.frozen>0?.55:1;
    const spd=330*bSpd*bm*fm*(p.holding||carrying?.58:1);
    const sm=Math.min(1,dt*19);
    p.vx+=(mx*spd-p.vx)*sm;p.vy+=(my*spd-p.vy)*sm;
  }
  const minX=side?W/2+16:24,maxX=side?W-24:W/2-16;
  p.x=clamp(p.x+p.vx*dt,minX,maxX);
  p.y=clamp(p.y+p.vy*dt,24,H-24);
  if(Math.hypot(input.aimX||0,input.aimY||0)>.04){
    const fc=side?-1:1,ang=clamp(Math.atan2(input.aimY,input.aimX*fc),-1.32,1.32);
    p.aimX=Math.cos(ang)*fc;p.aimY=Math.sin(ang);
  }
}

// Smooth client-side ball visual integration (matches engine.mjs curves, wind, tide, feint & walls)
function stepBallVisual(b,dt,st){
  if((b.heldBy??-1)!==-1||dt<=0)return;
  const r=BALL_RADIUS*(st.modifiers?.ballScale||1);
  if(st.mapId==='denlong'&&Math.abs(b.x-W/2)<WIND_HALF&&Math.abs(b.vx)>0)b.vy+=(st.wind||0)*160*dt;
  if(st.mapId==='bienngoc'&&Math.hypot(b.vx,b.vy)>40)b.vy+=(st.tide||0)*95*dt;
  if(b.feint){
    const drag=Math.max(0,1-dt*1.15);b.vx*=drag;b.vy*=drag;
    if(Math.hypot(b.vx,b.vy)<165)b.feint=false;
  }
  const spd=Math.hypot(b.vx,b.vy);
  if(Math.abs(b.spin||0)>.001&&spd>40){
    const nx=-b.vy/spd,ny=b.vx/spd,curve=b.spin*155*dt;
    b.vx+=nx*curve;b.vy+=ny*curve;
    b.spin*=Math.max(0,1-dt*1.35);
    if(Math.abs(b.spin)<.01)b.spin=0;
  }
  b.x+=b.vx*dt;b.y+=b.vy*dt;
  if(b.y<r){b.y=r+(r-b.y);b.vy=Math.abs(b.vy);}
  else if(b.y>H-r){b.y=(H-r)-(b.y-(H-r));b.vy=-Math.abs(b.vy);}
  const inGoalMouth=Math.abs(b.y-H/2)<GOAL_HALF;
  if(!inGoalMouth){
    if(b.x<r){b.x=r+(r-b.x);b.vx=Math.abs(b.vx);}
    else if(b.x>W-r){b.x=(W-r)-(b.x-(W-r));b.vx=-Math.abs(b.vx);}
  }
  b.x=clamp(b.x,-r,W+r);b.y=clamp(b.y,r,H-r);
}

function stickerActor(c,index,age){
  c.save();c.translate(-70,0);c.scale(.85,.85);
  const wobble=Math.sin(age*10),bob=index===0?Math.abs(wobble)*6:wobble*1.4;
  const shape=(x,y,rx,ry,color)=>{c.fillStyle=color;c.strokeStyle='#342b29';c.lineWidth=1.8;c.beginPath();c.ellipse(x,y,rx,ry,0,0,tau);c.fill();c.stroke();};
  const stroke=(pts,col,w=2)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();};
  c.translate(0,bob);c.rotate(index===3?wobble*.13:0);
  const colors=['#e87846','#fff9df','#82a25e','#f2b665','#e39e57'];
  shape(0,1,15,13,colors[index]);shape(-7,-8,6,6,index===1?'#fff9df':'#ffeeaa');shape(7,-8,6,6,index===1?'#fff9df':'#ffeeaa');
  shape(-6,-8,1,2,'#352d29');shape(6,-8,1,2,'#352d29');
  if(index===2){const y=-20+Math.min(10,age*8);stroke([[-12,y+4],[-13,y-4],[-5,y],[0,y-7],[5,y],[13,y-4],[11,y+4],[-12,y+4]],'#a46526',3);shape(0,y,2,2,'#ed5b49');}
  if(index===1){stroke([[-10,-16],[11,-16],[4,-21],[-8,-21],[-10,-16]],'#495a68',3);let fall=Math.min(9,age*10);stroke([[0,fall],[10,fall+1]],'#ec8a31',4);}
  if(index===0||index===4){shape(-4,10+Math.sin(age*12)*2,4,7,'#f6c589');shape(4,10+Math.sin(age*12)*2,4,7,'#f6c589');}
  else{stroke([[-5,6],[0,8],[5,5]],'#78402e');}
  if(index===3){c.translate(9,8);c.rotate(-.35);c.fillStyle='#fff2c4';c.fillRect(0,0,11,13);stroke([[1,2],[8,3],[4,7],[8,11]],'#b44b3e',1.5);}
  c.restore();
}

const lessonTitles=['Di chuyển vào vòng vàng','Hất đèn qua vòng đích','Giương quạt, đổi góc rồi nhả','Đón đúng nhịp và hất trả'];
const mobileHints=['Kéo vùng bên trái để bước.','Vuốt ngắn sang phải rồi nhấc tay.','Giữ bên phải, kéo về phía đích rồi nhả.','Khi đèn vào vòng sáng, giữ bên phải rồi nhả ngay.'];
const desktopHints=['Dùng WASD hoặc phím mũi tên để bước (Shift lướt).','Nhấp chuột hướng về vòng đích hoặc gõ Space.','Giữ chuột, nhắm vào vòng đích rồi nhả (E bỏ nhỏ).','Khi đèn vào vòng sáng, giữ Space rồi nhả ngay (Q tuyệt chiêu).'];

function savedLevels(){
  try{return JSON.parse(localStorage.getItem('quatmo.court.audio')||'{}')||{}}catch{return {}}
}
function css(){
  if(!document.querySelector('[data-qm-court]')){
    const l=document.createElement('link');l.rel='stylesheet';l.href=new URL('./court.css',import.meta.url).href;l.dataset.qmCourt='1';document.head.append(l);
  }
}
function button(label,fn,kind='qm-btn'){
  const b=document.createElement('button');b.type='button';b.className=kind;b.textContent=label;b.addEventListener('click',fn);return b;
}
function pill(c,x,y,txt,fill='#2a373a',fg='#fff3cf',border='#e0b46b'){
  c.save();c.textAlign='center';c.font='700 13.5px Vietnam, "Segoe UI", system-ui, sans-serif';
  const w=c.measureText(txt).width+22;
  c.fillStyle=fill;c.strokeStyle=border;c.lineWidth=1.5;
  c.beginPath();c.roundRect(x-w/2,y-11,w,23,8);c.fill();c.stroke();
  c.fillStyle=fg;c.fillText(txt,x,y+5);c.restore();
}
function ring(c,x,y,r,color,opacity=1,w=2.4){
  c.save();c.globalAlpha=opacity;c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.arc(x,y,r,0,tau);c.stroke();c.restore();
}
function arrow(c,x,y,dx,dy,color){
  const len=Math.hypot(dx,dy);if(len<1)return;
  c.save();c.translate(x,y);c.rotate(Math.atan2(dy,dx));c.strokeStyle=c.fillStyle=color;c.lineWidth=3;
  c.setLineDash([6,5]);c.beginPath();c.moveTo(0,0);c.lineTo(len-3,0);c.stroke();c.setLineDash([]);
  c.beginPath();c.moveTo(len+2,0);c.lineTo(len-7,-5);c.lineTo(len-7,5);c.closePath();c.fill();c.restore();
}
function sticker(c,side,index,age){
  const x=side===0?165:835,y=50+Math.sin(age*5)*1.5;
  const scale=Math.min(1,age*8)+Math.sin(Math.min(age*10,Math.PI))*0.13;
  c.save();c.translate(x,y);c.scale(scale,scale);c.rotate(Math.sin(age*8)*.025);
  c.fillStyle='#fff3d4';c.strokeStyle='#392f34';c.lineWidth=2.6;
  c.beginPath();c.roundRect(-90,-22,180,44,10);c.fill();c.stroke();
  c.beginPath();c.moveTo(-45,21);c.lineTo(-40,30);c.lineTo(-32,21);c.fill();c.stroke();
  c.textAlign='left';stickerActor(c,index,age);
  c.fillStyle='#312833';c.font='700 13.5px Vietnam, "Segoe UI", system-ui, sans-serif';
  c.fillText(STICKERS[index],-46,5);c.restore();
}

const rectMarkup=`
  <div class="qm-stage">
    <canvas aria-label="Sân đấu quạt" tabindex="0"></canvas>
    <header class="qm-hud">
      <div class="qm-hud-group">
        <button type="button" class="qm-btn qm-icon-btn qm-back" aria-label="Về sảnh" title="Về sảnh">${svgBack}</button>
        <button type="button" class="qm-btn qm-icon-btn qm-settings" aria-label="Tùy chọn" title="Âm thanh & tùy chọn">${svgMenu}</button>
      </div>
      <div class="qm-versus">
        <span class="qm-side-name qm-left-name"></span>
        <strong class="qm-score"></strong>
        <span class="qm-side-name qm-right-name"></span>
        <span class="qm-hud-sep"></span>
        <span class="qm-clock">1:30</span>
        <span class="qm-ping" hidden></span>
      </div>
      <div class="qm-hud-group">
        <button type="button" class="qm-btn qm-zoom" title="Đổi mức zoom sân đấu">${svgZoom}<span class="qm-zoom-txt">Gần</span></button>
        <button type="button" class="qm-btn qm-icon-btn qm-full" aria-label="Toàn màn hình" title="Toàn màn hình">${svgFull}</button>
        <button type="button" class="qm-btn qm-icon-btn qm-emote-btn qm-stickers" aria-label="Biểu cảm (bấm hoặc giữ kéo chọn)" title="Biểu cảm (bấm hoặc giữ kéo chọn)">${svgSmile}</button>
        <div class="qm-emotes" hidden></div>
      </div>
    </header>
    <button type="button" class="qm-spirit-vert" title="Thanh Khí Thế (Q để tung tuyệt chiêu)">
      <div class="qm-spirit-track"><div class="qm-spirit-fill"></div></div>
      <span class="qm-spirit-label">KHÍ</span>
    </button>
    <div class="qm-map-intro" hidden></div>
    <div class="qm-banner" aria-live="polite"></div>
    <div class="qm-coach" hidden></div>
    <div class="qm-draft" hidden></div>
    <div class="qm-touch-pads">
      <div class="qm-pad-arc">
        <button type="button" class="qm-pad-btn qm-ult-btn">CHIÊU</button>
        <button type="button" class="qm-pad-btn qm-feint-btn">NHỎ</button>
        <button type="button" class="qm-pad-btn qm-dash-btn">LƯỚT</button>
      </div>
    </div>
    <div class="qm-rotate-tip" role="note"><span>Xoay ngang điện thoại để sân to hơn</span><button type="button" class="qm-rotate-close" aria-label="Ẩn">×</button></div>
  </div>
  <div class="qm-panel" hidden><div class="qm-card"></div></div>`;

export function mountCourt(container,options={}) {
  css();
  const mode=options.mode||'bot', online=mode==='online', tutorial=mode==='tutorial';
  const localSeat=online&&Number.isInteger(options.side)?options.side:0;
  const side=localSeat%2; // team 0 = left, team 1 = right
  const mapId=options.mapId||options.initialState?.mapId||'noel',map=MAPS.find(m=>m.id===mapId)||MAPS[0];
  const teamSize=options.initialState?.teamSize||(options.teamSize===2?2:1);
  const diff=options.difficulty||'normal';
  const defaultOpp=diff==='boss'?'Thần Gió':diff==='hard'?'Ông Địa':diff==='normal'?'Lân Hội':'Lân Con';
  const rawNames=options.names||(teamSize===2?['Đội Bạn','Đội Máy']:['Bạn',defaultOpp]);
  const root=document.createElement('section');root.className='qm-court';root.innerHTML=rectMarkup;container.append(root);
  const q=s=>root.querySelector(s), stage=q('.qm-stage'),canvas=q('canvas'),c=canvas.getContext('2d'),overlay=q('.qm-panel'),card=q('.qm-card');
  const touchPads=q('.qm-touch-pads'), dashBtn=q('.qm-dash-btn'), feintBtn=q('.qm-feint-btn'), ultBtn=q('.qm-ult-btn');
  const scoreEl=q('.qm-score'), clockEl=q('.qm-clock'), spiritWrap=q('.qm-spirit-vert'), spiritFill=q('.qm-spirit-fill'), spiritLbl=q('.qm-spirit-label'), draftEl=q('.qm-draft');
  const pingEl=q('.qm-ping');
  const zoomBtn=q('.qm-zoom'), zoomTxt=q('.qm-zoom-txt'), fullBtn=q('.qm-full'), rotateTip=q('.qm-rotate-tip'), mapIntroEl=q('.qm-map-intro');
  const coarse=window.matchMedia('(pointer:coarse)').matches;
  const board=boardArt(mapId),levels={effects:.72,music:.38,stickers:.65,...savedLevels(),...options.audio};
  const sound=makeAudio(mapId,levels);sound.setMuted(!!levels.muted);
  const saveAudio=()=>{try{localStorage.setItem('quatmo.court.audio',JSON.stringify(levels))}catch{/* private storage */}};
  const ctrl=new AbortController();
  const on=(obj,type,fn,opts={})=>obj.addEventListener(type,fn,{...opts,signal:ctrl.signal});
  const ults=options.ults||[options.ultType||'batieu',options.botUlt||'locxoay','phanthan','batieu'];
  let state=options.initialState||createGame({mapId,seed:Math.floor(Math.random()*1e7),teamSize,modifiers:options.modifiers||{},ults});
  let dead=false,ended=false,paused=false,netWait=online&&!options.initialState,netMessage='',lastId=state.eventId||0;
  let lastTime=performance.now()/1000,created=lastTime,phaser,acc=0,networkDue=0,wasTouch=false,sentHold=false;
  let displayDelta=0,displayTime=lastTime;
  let rad=1,ox=0,oy=0,stageWidth=1,stageHeight=1,dpr=1,padRightEdge=1,padBottomEdge=1;
  let lastState=null,arrival=0,snapInterval=1/60,unsubscribe,onlineRememberedEnd=null,pingPollAt=0;
  let sentMx=0,sentMy=0,sentAimX=side?-1:1,sentAimY=0,minSendDue=0;
  // Peak low-latency client prediction + reconciliation + smooth physics visual balls
  let predMe=online&&state.players[localSeat]?{...state.players[localSeat]}:null;
  let predErrX=0, predErrY=0, pendingInputs=[];
  let visBalls=online?[state.ball,...(state.extraBalls||[])].map(b=>({...b,errX:0,errY:0})):[];
  let opSmooth=new Map();
  let lastCountdownSec=99, urgentPlayed=false;
  let touchLeft=null,touchRight=null,feel=0,emoteDue=0,mutedStickers=false;
  let mousePos=null,mouseMovedAt=0,aimByKeys=true,keyAimY=0;
  let trauma=0,kickX=0,kickY=0,hitStop=0,camX=0,camY=0,camZoom=1;
  const ZOOM_MODES=['full','focus','close'];
  const ZOOM_LABELS={full:'Toàn sân',focus:'Gần',close:'Rất gần'};
  let zoomMode='full';
  try{const z=localStorage.getItem('quatmo.court.zoom.v2');if(ZOOM_MODES.includes(z))zoomMode=z;}catch{}
  const syncZoomUi=()=>{zoomTxt.textContent=ZOOM_LABELS[zoomMode];zoomBtn.title='Góc nhìn: '+ZOOM_LABELS[zoomMode]+' (bấm để đổi)';};
  syncZoomUi();
  if(!document.documentElement.requestFullscreen)fullBtn.hidden=true;
  let mapFx={drumTop:0,drumBottom:0,drumX:500,sway:0,goalFlash:0,ballSquash:0,ringFlash:0,pillarTop:0,pillarBot:0,lotusTop:0,lotusBot:0,cyclonePulse:0,lavaPulse:0,portalFlash:0,bambooL:0,bambooR:0,passFlash:0,passFrom:null,passTo:null};
  let wasChargeReady=false,chargeReadyAge=0,lastScoreText='',rallyPop=0,lastRally=0,lastDraftKey='';
  let toast='',toastUntil=0,lesson=0,lessonTime=0,advanceDue=0,tutorialCaught=false,peakCharge=0;
  let trails=[[],[]],particles=[],rings=[],popups=[],ghosts=[[],[],[],[]],ultBeams=[],ghostClock=[0,0,0,0],ballSkinFx={fx:null,ttl:0},snowTracks=[],lastTrackPos=[],recentSticker=[null,null],favorite=0;

  // Mid-layer arena ambient weather particles
  const ambient=Array.from({length:mapId==='noel'?58:mapId==='denlong'?36:30},(_,i)=>({
    x:Math.random()*1140-70, y:Math.random()*680-60,
    size:mapId==='noel'?1.6+Math.random()*2.8:mapId==='denlong'?3.2+Math.random()*2.8:1.8+Math.random()*2.5,
    phase:Math.random()*tau, speed:mapId==='noel'?34+Math.random()*46:18+Math.random()*26,
    hue:i%3, rot:Math.random()*tau
  }));
  // Foreground out-of-focus bokeh snowflakes for 3D depth on Đêm Noel!
  const fgSnow=mapId==='noel'?Array.from({length:22},()=>({
    x:Math.random(), y:Math.random(),
    r:4.5+Math.random()*7.5, speed:.09+Math.random()*.11, phase:Math.random()*tau
  })):[];

  try{favorite=Number(localStorage.getItem('qm.sticker'))||0;}catch{}
  if(!STICKERS[favorite])favorite=0;
  const keys=new Set(),pointers=new Set();
  const inp={mx:0,my:0,aimX:side?-1:1,aimY:0,hold:false,tap:false,dash:false,feint:false,ult:false,pick:undefined};
  const outfits=options.outfits||[{},{},{},{}];if(options.outfit)outfits[localSeat]=options.outfit;
  function teamLabel(t){
    if(rawNames.length===4)return rawNames.filter((_,i)=>i%2===t).join(' & ');
    return rawNames[t]||(t===side?'Bạn':'Đối thủ');
  }
  q('.qm-left-name').textContent=teamLabel(side);q('.qm-right-name').textContent=teamLabel(1-side);
  if(!tutorial){
    const introTitle=(options.stageLabel?options.stageLabel+' · ':'')+map.name+(teamSize===2?' · 2v2':'');
    const h=document.createElement('strong');h.textContent=introTitle;
    const sp=document.createElement('span');sp.textContent=map.description||'';
    mapIntroEl.replaceChildren(h,sp);
    mapIntroEl.hidden=false;
    setTimeout(()=>{if(!dead)mapIntroEl.hidden=true;},2900);
  }
  const say=(txt,seconds=1.4)=>{toast=txt;toastUntil=performance.now()/1000+seconds};

  function addTrauma(amount,dx=0,dy=0){
    trauma=Math.min(1,trauma+amount);
    const len=Math.hypot(dx,dy);
    if(len>1){kickX+=(dx/len)*amount*14;kickY+=(dy/len)*amount*14;}
  }
  function spawnRing(x,y,r0,r1,color,life=.32,w=3.5){
    rings.push({x,y,r0,r1,color,life,age:0,w});
    if(rings.length>28)rings.shift();
  }
  function spawnPopup(x,y,text,color='#fff3c4',size=20){
    popups.push({x:clamp(x,95,W-95),y:clamp(y,48,H-42),text,color,size,age:0,life:.88});
    if(popups.length>14)popups.shift();
  }
  function spawnSparks(x,y,count,baseSpeed,colors,kind='spark',life=.35,dirX=0,dirY=0){
    for(let i=0;i<count;i++){
      const a=dirX||dirY?Math.atan2(dirY,dirX)+(Math.random()-.5)*1.5:Math.random()*tau;
      const v=baseSpeed*(.35+Math.random()*.85);
      particles.push({
        x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,
        life:life*(.65+Math.random()*.6),age:0,
        color:colors[i%colors.length],
        size:kind==='heart'?5.4+Math.random()*2.4:kind==='star'?5+Math.random()*2.5:kind==='petal'?4.8+Math.random()*2:kind==='confetti'?4.5:kind==='dust'?6:2.6+Math.random()*2,
        kind
      });
    }
    if(particles.length>240)particles.splice(0,particles.length-240);
  }

  function resize(){
    const bounds=stage.getBoundingClientRect();stageWidth=Math.max(1,bounds.width);stageHeight=Math.max(1,bounds.height);
    dpr=Math.min(2,window.devicePixelRatio||1);canvas.width=Math.round(stageWidth*dpr);canvas.height=Math.round(stageHeight*dpr);
    if(phaser?.isBooted)phaser.scale.resize(canvas.width,canvas.height);
    canvas.style.width='100%';canvas.style.height='100%';
    rad=Math.min(stageWidth/1036,stageHeight/584);
    ox=(stageWidth-W*rad)/2;oy=(stageHeight-H*rad)/2;
    const padR=touchPads.getBoundingClientRect();
    padRightEdge=padR.width>0?padR.right-bounds.left:stageWidth-12;
    padBottomEdge=padR.height>0?padR.bottom-bounds.top:stageHeight-10;
  }
  const observer=new ResizeObserver(resize);observer.observe(stage);resize();
  on(window,'orientationchange',()=>setTimeout(resize,120));
  if(window.visualViewport)on(window.visualViewport,'resize',resize);
  function showPanel(title,description){
    overlay.hidden=false;card.replaceChildren();
    const h=document.createElement('h2');h.textContent=title;card.append(h);
    if(description){const p=document.createElement('p');p.textContent=description;card.append(p)}
    if(!online)paused=true;
    clearInput();q('.qm-emotes').hidden=true;
  }
  function hidePanel(){overlay.hidden=true;card.replaceChildren();paused=false;canvas.focus({preventScroll:true})}
  function clearInput(){keys.clear();touchLeft=touchRight=null;inp.hold=inp.tap=inp.dash=inp.feint=inp.ult=false;inp.mx=inp.my=0;pointers.clear();if(online)options.network?.sendInput?.({...inp})}
  function leave(){dispose();options.onExit?.()}
  function askLeave(){
    sound.fx('ui');
    if(ended){leave();return}
    showPanel('Rời sân?',online?'Nếu bạn rời trận online, đội đối thủ sẽ nhận kết quả theo luật của phòng.':'Bạn có thể đấu một ván mới từ sảnh.');
    card.append(button('Tiếp tục đấu',hidePanel),button('Rời sân',leave,'qm-btn qm-secondary'));
  }
  on(q('.qm-back'),'click',askLeave);
  on(zoomBtn,'click',()=>{
    sound.unlock();sound.fx('ui');
    zoomMode=ZOOM_MODES[(ZOOM_MODES.indexOf(zoomMode)+1)%ZOOM_MODES.length];
    try{localStorage.setItem('quatmo.court.zoom.v2',zoomMode);}catch{}
    syncZoomUi();say('Góc nhìn: '+ZOOM_LABELS[zoomMode],1.1);
  });
  on(fullBtn,'click',async()=>{
    sound.unlock();sound.fx('ui');
    try{
      if(document.fullscreenElement){await document.exitFullscreen();}
      else{await root.requestFullscreen();if(coarse)screen.orientation?.lock?.('landscape')?.catch?.(()=>{});}
    }catch{}
  });
  on(q('.qm-rotate-close'),'click',()=>{rotateTip.hidden=true;});
  on(q('.qm-settings'),'click',()=>{
    if(ended)return;
    sound.fx('ui');
    showPanel('Tùy chọn sân đấu',online?'Trận online vẫn tiếp tục khi bảng này đang mở.':'Đã tạm dừng trận.');
    for(const [key,label] of [['music','Nhạc nền'],['effects','Tiếng quạt & va chạm'],['stickers','Tiếng biểu cảm']]){
      const l=document.createElement('label');l.textContent=label;const el=document.createElement('input');el.type='range';el.min=0;el.max=100;el.value=Math.round(levels[key]*100);
      el.oninput=()=>{sound.unlock();levels[key]=Number(el.value)/100;sound.setLevels(levels);saveAudio()};l.append(el);card.append(l);
    }
    const mute=button(levels.muted?'Bật âm thanh':'Tắt âm thanh',()=>{levels.muted=!levels.muted;sound.setMuted(levels.muted);saveAudio();mute.textContent=levels.muted?'Bật âm thanh':'Tắt âm thanh'});
    const st=button(mutedStickers?'Bật sticker đối thủ':'Ẩn sticker đối thủ',()=>{mutedStickers=!mutedStickers;recentSticker[1-side]=null;st.textContent=mutedStickers?'Bật sticker đối thủ':'Ẩn sticker đối thủ'});
    card.append(mute,st,button('Trở lại sân',hidePanel));
  });
  const localSticker=i=>{
    if(ended||performance.now()<emoteDue)return;
    emoteDue=performance.now()+4000;displaySticker(side,i);options.network?.sendEmote?.(i);q('.qm-emotes').hidden=true;
    if(!online&&!tutorial&&Math.random()<.5)botStickerAt=performance.now()/1000+1.2;
  };
  let botStickerAt=Infinity;
  function displaySticker(s,i){
    if(!Number.isInteger(i)||i<0||i>=STICKERS.length||!(s===0||s===1)||s!==side&&mutedStickers)return;
    recentSticker[s]={index:i,at:performance.now()/1000};sound.fx('emote',i);
  }
  const emoteBtn=q('.qm-stickers'), emoteBox=q('.qm-emotes');
  emoteBtn.textContent=stamps[favorite];
  const pickSticker=i=>{
    favorite=i;try{localStorage.setItem('qm.sticker',String(i));}catch{}
    emoteBtn.textContent=stamps[i];
    localSticker(i);
  };
  STICKERS.forEach((txt,i)=>{
    const sb=button(stamps[i]+' '+txt,()=>pickSticker(i),'qm-sticker');
    sb.dataset.sticker=String(i);
    emoteBox.append(sb);
  });
  let emoteDragId=null, emoteDragged=false, emoteWasOpen=false;
  on(emoteBtn,'pointerdown',e=>{
    e.preventDefault();e.stopPropagation();sound.unlock();
    emoteWasOpen=!emoteBox.hidden;
    emoteBox.hidden=false;
    emoteDragId=e.pointerId;emoteDragged=false;
    emoteBox.querySelectorAll('.qm-sticker').forEach(el=>el.classList.remove('qm-hover'));
  });
  on(window,'pointermove',e=>{
    if(emoteDragId!==e.pointerId)return;
    const hit=document.elementFromPoint(e.clientX,e.clientY)?.closest?.('.qm-sticker');
    emoteBox.querySelectorAll('.qm-sticker').forEach(el=>el.classList.toggle('qm-hover',el===hit));
    if(hit)emoteDragged=true;
  });
  const endEmoteDrag=e=>{
    if(emoteDragId!==e.pointerId)return;
    const hit=document.elementFromPoint(e.clientX,e.clientY)?.closest?.('.qm-sticker');
    emoteDragId=null;
    emoteBox.querySelectorAll('.qm-sticker').forEach(el=>el.classList.remove('qm-hover'));
    if(hit){pickSticker(Number(hit.dataset.sticker));return;}
    if(emoteWasOpen&&!emoteDragged)emoteBox.hidden=true;
  };
  on(window,'pointerup',endEmoteDrag);
  on(window,'pointercancel',endEmoteDrag);
  on(spiritWrap,'pointerdown',e=>{e.preventDefault();e.stopPropagation();sound.unlock();if(!ended&&overlay.hidden)inp.ult=true;});

  // Mobile tactile combat buttons
  on(dashBtn,'pointerdown',e=>{e.preventDefault();e.stopPropagation();sound.unlock();if(!ended&&overlay.hidden)inp.dash=true;});
  on(feintBtn,'pointerdown',e=>{e.preventDefault();e.stopPropagation();sound.unlock();if(!ended&&overlay.hidden){inp.feint=true;feel=.7;}});
  on(ultBtn,'pointerdown',e=>{e.preventDefault();e.stopPropagation();sound.unlock();if(!ended&&overlay.hidden)inp.ult=true;});

  function screenToWorld(x,y){
    const cx=(x-(stageWidth/2-camX))/camZoom+stageWidth/2;
    const cy=(y-(stageHeight/2-camY))/camZoom+stageHeight/2;
    return {x,y,wx:side?W-(cx-ox)/rad:(cx-ox)/rad,wy:(cy-oy)/rad};
  }
  function worldPoint(e){
    const r=canvas.getBoundingClientRect();
    return screenToWorld(e.clientX-r.left,e.clientY-r.top);
  }
  function setAim(x,y){const d=Math.hypot(x,y);if(d>1){inp.aimX=x/d;inp.aimY=y/d}}
  on(canvas,'contextmenu',e=>e.preventDefault());
  function pointerDown(e){
    if(ended||!overlay.hidden)return;
    if(e.button===2){
      e.preventDefault();sound.unlock();
      const pt=worldPoint(e), me=online&&predMe?predMe:state.players[localSeat];
      mousePos={x:pt.x,y:pt.y};mouseMovedAt=performance.now();aimByKeys=false;
      if(me)setAim(pt.wx-me.x,pt.wy-me.y);
      inp.feint=true;inp.hold=false;feel=.75;return;
    }
    if(e.button>0)return;
    e.preventDefault();sound.unlock();canvas.focus({preventScroll:true});
    try{canvas.setPointerCapture(e.pointerId)}catch{}
    const pt=worldPoint(e);pointers.add(e.pointerId);wasTouch=e.pointerType!=='mouse';
    if(wasTouch&&pt.x<stageWidth*.44){
      if(!touchLeft)touchLeft={id:e.pointerId,...pt,sx:pt.x,sy:pt.y};return;
    }
    if(touchRight)return;
    touchRight={id:e.pointerId,...pt,sx:pt.x,sy:pt.y,at:performance.now()};inp.hold=true;
    const me=online&&predMe?predMe:state.players[localSeat];
    if(!wasTouch&&me){
      mousePos={x:pt.x,y:pt.y};mouseMovedAt=performance.now();aimByKeys=false;
      setAim(pt.wx-me.x,pt.wy-me.y);
    }
    if((me?.cooldown||0)<=0)sound.fx('charge');
    q('.qm-emotes').hidden=true;
  }
  function pointerMove(e){
    const pt=worldPoint(e), me=online&&predMe?predMe:state.players[localSeat];
    if(touchLeft?.id===e.pointerId){touchLeft.x=pt.x;touchLeft.y=pt.y}
    if(touchRight?.id===e.pointerId){
      touchRight.x=pt.x;touchRight.y=pt.y;
      if(e.pointerType==='mouse'&&me){
        mousePos={x:pt.x,y:pt.y};mouseMovedAt=performance.now();aimByKeys=false;
        setAim(pt.wx-me.x,pt.wy-me.y);
      }
      else if(Math.hypot(pt.x-touchRight.sx,pt.y-touchRight.sy)>5)setAim((pt.x-touchRight.sx)*(side?-1:1),pt.y-touchRight.sy);
    }else if(e.pointerType==='mouse'&&me){
      if(!mousePos||Math.hypot(pt.x-mousePos.x,pt.y-mousePos.y)>3){
        mousePos={x:pt.x,y:pt.y};mouseMovedAt=performance.now();aimByKeys=false;
        setAim(pt.wx-me.x,pt.wy-me.y);
      }
    }
  }
  function pointerUp(e){
    pointers.delete(e.pointerId);
    if(touchLeft?.id===e.pointerId)touchLeft=null;
    if(touchRight?.id===e.pointerId){
      const cancel=e.type==='pointercancel'||e.type==='lostpointercapture';touchRight=null;
      inp.hold=keys.has('Space');inp.tap=!cancel;feel=cancel?0:1;
    }
  }
  on(canvas,'pointerdown',pointerDown);on(canvas,'pointermove',pointerMove);
  for(const ev of ['pointerup','pointercancel','lostpointercapture'])on(canvas,ev,pointerUp);
  const gameKeys=new Set(['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space','ShiftLeft','ShiftRight','KeyQ','KeyE']);
  on(window,'keydown',e=>{
    if(!overlay.hidden||ended)return;
    if(e.code==='Escape'){askLeave();return}
    if(state.phase==='draft'&&state.draft?.team===side&&['Digit1','Digit2','Digit3'].includes(e.code)){
      inp.pick=Number(e.code.slice(5))-1;sound.fx('ui');return;
    }
    if(!e.repeat&&e.code.startsWith('Digit')&&state.phase!=='draft'){
      const idx=Number(e.code.slice(5))-1;
      if(idx>=0&&idx<STICKERS.length){sound.unlock();localSticker(idx);return}
    }
    if(!gameKeys.has(e.code))return;e.preventDefault();sound.unlock();keys.add(e.code);
    if(e.code==='Space'&&!e.repeat){
      if(performance.now()-mouseMovedAt>450)aimByKeys=true;
      inp.hold=true;if((state.players[localSeat]?.cooldown||0)<=0)sound.fx('charge');
    }
    if((e.code==='ShiftLeft'||e.code==='ShiftRight')&&!e.repeat)inp.dash=true;
    if(e.code==='KeyQ'&&!e.repeat)inp.ult=true;
    if(e.code==='KeyE'&&!e.repeat){
      if(performance.now()-mouseMovedAt>450)aimByKeys=true;
      inp.feint=true;inp.hold=false;feel=.75;
    }
  });
  on(window,'keyup',e=>{
    if(!gameKeys.has(e.code)||!keys.has(e.code))return;e.preventDefault();keys.delete(e.code);
    if(e.code==='Space'){inp.hold=!!touchRight;inp.tap=true;feel=1}
  });
  on(window,'blur',clearInput);on(document,'visibilitychange',()=>{if(document.hidden)clearInput();lastTime=performance.now()/1000;acc=0});
  on(root,'pointerdown',()=>sound.unlock(),{once:true});

  function updateInput(){
    const x=(keys.has('KeyD')||keys.has('ArrowRight')?1:0)-(keys.has('KeyA')||keys.has('ArrowLeft')?1:0);
    const y=(keys.has('KeyS')||keys.has('ArrowDown')?1:0)-(keys.has('KeyW')||keys.has('ArrowUp')?1:0);
    const jx=touchLeft?clamp((touchLeft.x-touchLeft.sx)/42,-1,1):0,jy=touchLeft?clamp((touchLeft.y-touchLeft.sy)/42,-1,1):0;
    inp.mx=clamp(x+jx,-1,1)*(side?-1:1);inp.my=clamp(y+jy,-1,1);
    const me=online&&predMe?predMe:state.players[localSeat];
    if(!wasTouch&&me){
      if(!aimByKeys&&mousePos){
        const pt=screenToWorld(mousePos.x,mousePos.y);
        setAim(pt.wx-me.x,pt.wy-me.y);
      }else{
        const dir=side?-1:1;
        keyAimY=y!==0?lerp(keyAimY,y*.78,.28):lerp(keyAimY,0,.16);
        setAim(dir,keyAimY);
      }
    }
  }
  function trainingReset(){
    state=createGame({mapId,seed:1});state.phase='play';state.phaseTime=0;state.remaining=90;
    const p=state.players[0];p.x=220;p.y=280;
    Object.assign(state.ball,{x:lesson===3?470:p.x+49,y:p.y,vx:lesson===3?-190:0,vy:0,spin:0});
    lessonTime=0;peakCharge=0;tutorialCaught=false;lastId=0;trails=[[],[]];advanceDue=0;clearInput();
    q('.qm-coach').hidden=false;q('.qm-coach').innerHTML='<strong>'+String(lesson+1)+'/4 · '+lessonTitles[lesson]+'</strong><br>'+(coarse?mobileHints:desktopHints)[lesson];
  }
  function trainingTick(){
    lessonTime+=1/60;const p=state.players[0];
    if(advanceDue){
      advanceDue-=1/60;if(advanceDue<=0){lesson++;if(lesson>=4){finish(true);return}trainingReset()}
      return;
    }
    peakCharge=Math.max(peakCharge,p.charge);
    stepGame(state,[inp,{}]);state.remaining=90;
    const hit=state.events.some(e=>e.type==='hit'&&e.side===0);
    tutorialCaught ||= state.events.some(e=>e.type==='catch'&&e.side===0);
    const reached=lesson===0?Math.hypot(p.x-300,p.y-220)<35:lesson===1?hit:lesson===2?hit&&peakCharge>=.35&&Math.abs(state.ball.vy)>70:hit&&tutorialCaught;
    if(reached){advanceDue=.85;sound.fx('goal');say(['Bước chuẩn!','Quạt gọn!','Góc đẹp!','Đón và trả chuẩn!'][lesson],.8)}
    else if(hit||state.phase!=='play'||lesson===3&&(lessonTime>3.4||state.ball.x<145)){
      if(lesson===2)say('Giữ lâu hơn và nhắm chéo lên.',1);
      trainingReset();
    }
  }
  if(tutorial)trainingReset();

  function finish(trained=false){
    if(ended||dead)return;ended=true;paused=true;q('.qm-coach').hidden=true;draftEl.hidden=true;
    const winner=state.winner, score=[...state.score], stats=state.stats||null;
    const result={score,winner,mapId,duration:Math.round(state.elapsed||performance.now()/1000-created),mode,teamSize,matchId:onlineRememberedEnd?.matchId,stats};
    if(!trained)options.onRecord?.(result);
    const title=trained?'Xuất sư!':winner===side?'Bạn thắng!':'Hẹn ván phục thù!';
    showPanel(title,trained?'Bạn đã bước, hất, nhả góc và đón đèn đúng nhịp.':teamLabel(side)+'   '+score[side]+' – '+score[1-side]+'   '+teamLabel(1-side));
    if(!trained&&stats){
      const row=document.createElement('div');row.className='qm-stats';
      const chips=[
        ['Chuỗi dài nhất',`${stats.maxRally||0} chạm`],
        ['Đón gọn',`${stats.catches?.[side]||0}`],
        ['Quạt mạnh',`${stats.powerHits?.[side]||0}`],
        ['Tuyệt chiêu',`${stats.ults?.[side]||0}`],
      ];
      if(stats.maxSpeed)chips.push(['Tốc độ đỉnh',`${stats.maxSpeed}`]);
      for(const [k,v] of chips){
        const s=document.createElement('span');s.className='qm-stat';s.textContent=`${k}: ${v}`;row.append(s);
      }
      card.append(row);
    }
    card.append(button(trained?'Về sảnh':options.nextLabel||'Xem kết quả',()=>{dispose();if(trained) options.onExit?.();else if(options.onFinish) options.onFinish(result);else options.onExit?.()}));
  }

  function reconcileOnline(next){
    // 1. Reconcile local player using server ack + unacked pendingInputs replay (ZERO backward pull!)
    const srvMe=next.players[localSeat];
    if(srvMe){
      const ack=Array.isArray(next.acks)?(next.acks[localSeat]||0):0;
      while(pendingInputs.length&&pendingInputs[0].seq<=ack)pendingInputs.shift();
      if(!predMe||next.phase==='serve'||next.phase==='goal'){
        predMe={...srvMe};predErrX=0;predErrY=0;pendingInputs.length=0;
      }else{
        const oldVisX=predMe.x+predErrX, oldVisY=predMe.y+predErrY;
        const oldSwing=predMe.swing||0, oldCharge=predMe.charge||0;
        const rec={...srvMe};
        const carrying=next.ball.heldBy===localSeat||(next.extraBalls||[]).some(b=>b.heldBy===localSeat);
        for(const pIn of pendingInputs){
          stepPredPlayer(rec,pIn,pIn.dt,carrying,next.phase,side);
        }
        const ex=oldVisX-rec.x, ey=oldVisY-rec.y;
        if(Math.hypot(ex,ey)>115){predErrX=0;predErrY=0;}
        else{predErrX=ex;predErrY=ey;}
        rec.swing=Math.max(rec.swing||0,oldSwing*.92);
        if(inp.hold&&(rec.cooldown||0)<=0)rec.charge=Math.max(rec.charge||0,oldCharge);
        predMe=rec;
      }
    }

    // 2. Update physics-simulated visual balls with half-RTT forward compensation!
    const rttMs=options.network?.getRtt?.()||options.network?.getPing?.()||0;
    const lead=next.phase==='play'?clamp(rttMs/2000,0,.068):0;
    const srvBalls=[next.ball,...(next.extraBalls||[])];
    if(visBalls.length!==srvBalls.length){
      visBalls=srvBalls.map(b=>({...b,errX:0,errY:0}));
    }
    for(let i=0;i<srvBalls.length;i++){
      const sb=srvBalls[i], vb=visBalls[i];
      const target={...sb};
      if((target.heldBy??-1)===-1&&lead>0){
        let rem=lead;
        while(rem>0.0005){const step=Math.min(rem,1/120);stepBallVisual(target,step,next);rem-=step;}
      }
      const curX=vb.x+(vb.errX||0), curY=vb.y+(vb.errY||0);
      const dist=Math.hypot(curX-target.x,curY-target.y);
      const reversed=(vb.vx*target.vx<-3500)||(vb.vy*target.vy<-3500);
      if(next.phase!=='play'||target.heldBy>=0||dist>135||reversed){
        visBalls[i]={...target,errX:0,errY:0};
      }else{
        visBalls[i]={...target,errX:curX-target.x,errY:curY-target.y};
      }
    }

    // 3. Smooth opponent positions with tiny velocity lead (no stutter)
    const opLead=next.phase==='play'?clamp(rttMs/4000,0,.032):0;
    for(let i=0;i<next.players.length;i++){
      if(i===localSeat)continue;
      const sp=next.players[i];
      const tx=clamp(sp.x+(sp.vx||0)*opLead,24,W-24), ty=clamp(sp.y+(sp.vy||0)*opLead,24,H-24);
      const prev=opSmooth.get(i);
      if(!prev||next.phase==='serve'||Math.hypot(prev.x-tx,prev.y-ty)>135){
        opSmooth.set(i,{...sp,x:tx,y:ty,errX:0,errY:0});
      }else{
        const cx=prev.x+(prev.errX||0), cy=prev.y+(prev.errY||0);
        opSmooth.set(i,{...sp,x:tx,y:ty,errX:cx-tx,errY:cy-ty});
      }
    }
  }

  function net(msg){
    if(dead||!msg)return;
    if(msg.type==='state'&&msg.state){
      const next=msg.state;
      if(!next.players||!next.ball)return;
      if(lastState&&next.tick<state.tick)return;
      const rx=performance.now()/1000;
      if(arrival>0){
        const gap=rx-arrival;
        if(gap>.006&&gap<.14)snapInterval=lerp(snapInterval,clamp(gap,.014,.065),.28);
      }
      lastState=state;state=next;arrival=rx;netWait=false;netMessage='';
      reconcileOnline(next);
      if(state.phase==='finished')finish();
    }else if(msg.type==='emote'){displaySticker(msg.side,msg.index)}
    else if(msg.type==='status'){netMessage=msg.message||'';netWait=!!netMessage}
    else if(msg.type==='finished'||msg.type==='result'){onlineRememberedEnd=msg;if(msg.state)state=msg.state;if(msg.winner===0||msg.winner===1)state.winner=msg.winner;if(Array.isArray(msg.score))state.score=msg.score;finish()}
  }
  if(online&&options.network?.subscribe)unsubscribe=options.network.subscribe(net);

  function eventEffects(){
    for(const e of state.events||[]){
      if(e.id<=lastId)continue;lastId=e.id;
      sound.fx(e.type,0,e);
      if(e.type==='hit'){
        const pwr=e.power||0, counter=!!e.counter, feint=!!e.feint, hasUlt=!!e.ult, pass=!!e.passCombo;
        const heavy=pwr>=.65||counter||hasUlt||pass;
        const actorIdx=Number.isInteger(e.actor)?e.actor:(e.side===0?0:1);
        const skinFx=getOutfitFxProfile(outfits[actorIdx]);
        if(feint){
          spawnSparks(e.x,e.y,8,95,['#c4f8ee','#8be2d4','#fff4cf'],'dust',.32);
          spawnRing(e.x,e.y,8,32,'#8ef0e2',.24,2.5);
          spawnPopup(e.x,e.y-24,'BỎ NHỎ!','#8cf2e4',19);
        } else {
          const cols=e.ult==='thienloi'?['#ffffff','#66f0ff','#45baff','#fff8cc']:e.ult==='bangphong'?['#ffffff','#a8f2ff','#5cd2ff']:hasUlt?['#fff8cc','#ff983c','#ff523b','#7df5e6']:counter||pass?['#fff8cc','#ffd65a','#7ae5d7']:heavy?['#fff4b8','#ff9b42','#ff5c3b']:['#fff2bb','#f2b65a','#e88c51'];
          spawnSparks(e.x,e.y,hasUlt?28:heavy?20:10,hasUlt?310:heavy?250:155,cols,'spark',heavy?.45:.28,state.ball.vx,state.ball.vy);
          spawnRing(e.x,e.y,10,hasUlt?92:heavy?68:40,hasUlt?'#ff9e4a':counter||pass?'#80f0e0':heavy?'#ffd45e':'#fff1c4',heavy?.38:.24,hasUlt?5.5:heavy?4.5:2.5);
          if(skinFx){
            const pKind=skinFx.shape==='heart'?'heart':skinFx.shape==='lotus'?'petal':skinFx.shape==='star'?'star':'spark';
            const extraCnt=skinFx.tier>=2?(heavy?16:10):(heavy?11:7);
            spawnSparks(e.x,e.y,extraCnt,heavy?235:175,skinFx.colors,pKind,heavy?.55:.42,state.ball.vx,state.ball.vy);
            spawnRing(e.x,e.y,12,skinFx.tier>=2?(heavy?88:62):(heavy?70:50),skinFx.ring,heavy?.42:.30,skinFx.tier>=2?4.6:3.2);
            if(skinFx.tier>=2)spawnRing(e.x,e.y,6,40,skinFx.colors[0],.26,2.4);
            ballSkinFx={fx:skinFx,ttl:heavy?.72:.45};
          }
          mapFx.ballSquash=heavy?1:.55;
          addTrauma(hasUlt?.72:counter?.58:heavy?.46:.22,state.ball.vx,state.ball.vy);
          if(!online)hitStop=Math.max(hitStop,hasUlt?.085:counter?.072:heavy?.060:.028);
          if(hasUlt){
            const uName=ULTS.find(u=>u.id===e.ult)?.short||'TUYỆT CHIÊU';
            spawnPopup(e.x,e.y-28,uName.toUpperCase()+'!','#ffcb57',24);
          } else if(pass){
            spawnPopup(e.x,e.y-26,'PHỐI HỢP!','#89f7e6',22);
          } else if(counter){
            spawnPopup(e.x,e.y-24,'PHẢN ĐÒN!','#89f7e6',22);
          } else if(pwr>=.78){
            spawnPopup(e.x,e.y-24,'QUẠT MẠNH!','#ffd561',21);
          }
        }
      } else if(e.type==='ult'){
        const actorIdx=Number.isInteger(e.actor)?e.actor:(e.side===0?0:1);
        const skinFx=getOutfitFxProfile(outfits[actorIdx]);
        if(skinFx){
          const pKind=skinFx.shape==='heart'?'heart':skinFx.shape==='lotus'?'petal':skinFx.shape==='star'?'star':'spark';
          spawnRing(e.x,e.y,10,skinFx.tier>=2?126:98,skinFx.ring,.52,skinFx.tier>=2?6:4.8);
          spawnRing(e.x,e.y,18,skinFx.tier>=2?88:68,skinFx.colors[0],.38,3.6);
          if(skinFx.tier>=2)spawnRing(e.x,e.y,6,154,skinFx.colors[2]||skinFx.ring,.62,2.8);
          spawnSparks(e.x,e.y,skinFx.tier>=2?26:18,240,skinFx.colors,pKind,.62);
          spawnSparks(e.x,e.y,14,280,skinFx.colors,'spark',.48);
          ultBeams.push({x:e.x,y:e.y,color:skinFx.ring,accent:skinFx.colors[0],shape:skinFx.shape,age:0,life:skinFx.tier>=2?.68:.50,tier:skinFx.tier});
          if(ultBeams.length>6)ultBeams.shift();
          if(skinFx.ultLabel)spawnPopup(e.x,e.y-36,skinFx.ultLabel,skinFx.ring,22);
          addTrauma(skinFx.tier>=2?.52:.40);
        } else {
          spawnRing(e.x,e.y,12,86,'#ffbe4d',.42,5);
          spawnSparks(e.x,e.y,20,210,['#fff6cc','#ffb84d','#ff6e3b'],'spark',.45);
          addTrauma(.35);
        }
      } else if(e.type==='firework'){
        mapFx.ringFlash=1;
        spawnSparks(e.x,e.y,26,260,['#fff8cc','#ffd454','#ff6e4a','#6df0d8'],'spark',.52);
        spawnRing(e.x,e.y,14,88,'#ffd45a',.40,4.8);
        addTrauma(.46);
        if(!online)hitStop=Math.max(hitStop,.048);
        spawnPopup(e.x,e.y-28,mapId==='hoangthanh'?'LONG MÔN +KHÍ!':'ĐÈN PHÁO!','#ffd85e',22);
      } else if(e.type==='pillar'){
        if(e.y<H/2)mapFx.pillarTop=1;else mapFx.pillarBot=1;
        mapFx.ballSquash=.85;
        spawnSparks(e.x,e.y,14,190,['#fff4c2','#ffd066','#99c2ff'],'spark',.34);
        spawnRing(e.x,e.y,15,58,'#ffe088',.30,3.5);
        addTrauma(.32);
        spawnPopup(e.x,e.y+(e.y<H/2?34:-28),'BẬT TRỤ!','#ffe184',18);
      } else if(e.type==='lotus'){
        if(e.y<H/2)mapFx.lotusTop=1;else mapFx.lotusBot=1;
        mapFx.ballSquash=.88;
        spawnSparks(e.x,e.y,16,185,['#ffb2cc','#7af2dc','#fff5c4'],'spark',.36);
        spawnRing(e.x,e.y,16,66,'#7ff0dc',.34,3.8);
        spawnRing(e.x,e.y,10,42,'#ffb8d2',.24,2.4);
        addTrauma(.28);
        spawnPopup(e.x,e.y+(e.y<H/2?36:-28),mapId==='rungdao'?'BẬT HOA ĐÀO!':'BẬT LÁ SEN!',mapId==='rungdao'?'#ffb8d4':'#9bf5e4',19);
      } else if(e.type==='thunder'){
        mapFx.ballSquash=.95;
        spawnSparks(e.x,e.y,26,280,['#ffffff','#7df2ff','#45baff','#ffe885'],'spark',.48);
        spawnRing(e.x,e.y,14,92,'#7df2ff',.40,5);
        addTrauma(.52);
        if(!online)hitStop=Math.max(hitStop,.052);
        spawnPopup(e.x,e.y+(e.y<H/2?34:-28),'SIÊU SÉT +KHÍ!','#8cf5ff',22);
      } else if(e.type==='cyclone'){
        mapFx.cyclonePulse=1;
        spawnSparks(e.x,e.y,10,150,['#7ef2e2','#fff2b8','#c4d8ff'],'spark',.32);
        spawnRing(e.x,e.y,10,48,'#8cf2e4',.26,2.8);
      } else if(e.type==='lava'){
        mapFx.lavaPulse=1;mapFx.ballSquash=.9;
        spawnSparks(e.x,e.y,22,240,['#fff4b8','#ffae38','#ff4e22'],'spark',.46);
        spawnRing(e.x,e.y,16,84,'#ff8c38',.38,4.6);
        addTrauma(.42);
        spawnPopup(e.x,e.y-28,'DUNG NHAM!','#ffbe55',21);
      } else if(e.type==='portal'){
        mapFx.portalFlash=1;
        if(Number.isFinite(e.fromX)){
          spawnRing(e.fromX,e.fromY,28,8,'#8ef7ef',.28,3.6);
          spawnSparks(e.fromX,e.fromY,12,150,['#8ef7ef','#ff9ec4','#ffffff'],'spark',.3);
        }
        spawnRing(e.x,e.y,10,64,'#8ef7ef',.34,4);
        spawnSparks(e.x,e.y,16,185,['#8ef7ef','#ff9ec4','#ffffff'],'spark',.36);
        addTrauma(.28);
        spawnPopup(e.x,e.y+(e.y<H/2?34:-28),mapId==='thienha'?'CỔNG SAO!':'DỊCH CHUYỂN!',mapId==='thienha'?'#d8a6ff':'#9ef8f2',19);
      } else if(e.type==='bamboo'){
        if(e.x<W/2)mapFx.bambooL=1;else mapFx.bambooR=1;
        mapFx.ballSquash=.85;
        spawnSparks(e.x,e.y,14,180,['#b5f58a','#58b856','#fff3b8'],'spark',.34);
        spawnRing(e.x,e.y,12,56,'#a4f27a',.30,3.5);
        addTrauma(.30);
        spawnPopup(e.x,e.y-24,'BẬT TRE!','#c7f79e',18);
      } else if(e.type==='star'){
        spawnSparks(e.x,e.y,22,220,['#fff6a6','#ffd257','#c9d6ff'],'spark',.48);
        spawnRing(e.x,e.y,12,78,'#ffe67a',.40,4.2);
        addTrauma(.34);
        spawnPopup(e.x,e.y-26,'SAO BĂNG +35 KHÍ!','#fff094',20);
      } else if(e.type==='powerup'){
        const puMeta={speed:['THẦN TỐC!','#5df5e2'],giant:['QUẠT THẦN!','#ffd95e'],shield:['KHIÊN TRẤN GÔN!','#64f09d'],flame:['HỎA CẦU!','#ff6e42']}[e.kind]||['LINH PHÙ!','#ffe066'];
        spawnSparks(e.x,e.y,18,210,[puMeta[1],'#ffffff','#fff3b8'],'spark',.42);
        spawnRing(e.x,e.y,10,72,puMeta[1],.36,4);
        addTrauma(.30);
        spawnPopup(e.x,e.y-26,puMeta[0],puMeta[1],21);
      } else if(e.type==='shield'){
        spawnSparks(e.x,e.y,26,260,['#64f09d','#d4ffe6','#ffe87a'],'spark',.48);
        spawnRing(e.x,e.y,14,96,'#64f09d',.42,5);
        addTrauma(.52);
        if(!online)hitStop=Math.max(hitStop,.055);
        spawnPopup(e.x+(e.x<W/2?65:-65),e.y-24,'KHIÊN CHẶN!','#78f7af',23);
      } else if(e.type==='save'){
        spawnRing(e.x,e.y,14,76,'#ffe67a',.36,4.5);
        spawnSparks(e.x,e.y,18,210,['#fff6b8','#ffe066','#6ef2df'],'spark',.4);
        spawnPopup(e.x+(e.x<W/2?54:-54),e.y-30,'CỨU THUA +28 KHÍ!','#ffe87a',20);
      } else if(e.type==='freeze'){
        spawnRing(e.x,e.y,16,94,'#8ce8ff',.45,4.8);
        spawnSparks(e.x,e.y,22,220,['#ffffff','#9ef0ff','#4cbce8'],'spark',.48);
        spawnPopup(W/2,H/2-28,'ĐÓNG BĂNG!','#9ef0ff',24);
      } else if(e.type==='buff'){
        const bName=BUFF_CARDS.find(c=>c.id===e.buffId)?.name||'ĐỘT BIẾN';
        spawnPopup(W/2,H/2-18,'+ '+bName.toUpperCase(),'#92f2e0',23);
      } else if(e.type==='catch'){
        spawnSparks(e.x,e.y,11,130,['#fff5c8','#8de5d7','#ffd56b'],'spark',.3);
        spawnRing(e.x,e.y,32,8,'#ffe678',.24,3.5);
        addTrauma(.20);
        if(!online)hitStop=Math.max(hitStop,.042);
        if(!tutorial)spawnPopup(e.x,e.y-30,e.side===side?'ĐÓN GỌN!':'ĐỐI THỦ ĐÓN','#ffe98a',18);
      } else if(e.type==='dash'){
        const dustCols=mapId==='noel'?['#ffffff','#d8ecf8','#b2d0e6']:['#fff4d2','#d7ccb0','#9adcd3'];
        const actorIdx=e.actor??e.side;
        const actor=state.players[actorIdx];
        const skinFx=getOutfitFxProfile(outfits[actorIdx]);
        spawnSparks(e.x,e.y+8,10,115,dustCols,'dust',.38,-actor?.vx||0,-actor?.vy||0);
        spawnRing(e.x,e.y+4,8,34,'rgba(148,232,220,.75)',.22,2.5);
        if(skinFx){
          const pKind=skinFx.shape==='heart'?'heart':skinFx.shape==='lotus'?'petal':skinFx.shape==='star'?'star':'spark';
          spawnSparks(e.x,e.y-6,skinFx.tier>=2?12:8,185,skinFx.colors,pKind,.46,-actor?.vx||0,-actor?.vy||0);
          spawnRing(e.x,e.y-4,10,skinFx.tier>=2?58:44,skinFx.ring,.30,3.4);
        }
        if(mapId==='noel'){
          snowTracks.push({x:e.x,y:e.y+8,ang:Math.atan2(actor?.vy||0,actor?.vx||1),skid:true,age:0,life:8});
        }
      } else if(e.type==='drum'){
        const isTop=e.y<H/2;
        if(isTop)mapFx.drumTop=1;else mapFx.drumBottom=1;
        mapFx.drumX=e.x;mapFx.sway=Math.min(1,mapFx.sway+.8);mapFx.ballSquash=.95;
        spawnSparks(e.x,isTop?8:H-8,18,220,['#fff2b2','#ffbf4a','#e86b42'],'spark',.42,0,isTop?1:-1);
        spawnRing(e.x,isTop?4:H-4,12,78,'#ffd363',.38,4.5);
        addTrauma(.50,0,isTop?1:-1);
        if(!online)hitStop=Math.max(hitStop,.052);
        spawnPopup(e.x,isTop?46:H-42,'BẬT TRỐNG!','#ffd363',20);
      } else if(e.type==='wall'){
        mapFx.ballSquash=.65;
        const fw=!!e.firework;
        const wallCols=fw?['#fff8cc','#ff7b3b','#ffd44d','#6ef0d8']:mapId==='noel'?['#ffffff','#d2e9f7','#fff2cc']:['#fff2cc','#d6c49f','#f2ad63'];
        spawnSparks(e.x,e.y,fw?28:8,fw?260:115,wallCols,fw?'spark':mapId==='noel'?'dust':'spark',fw?.50:.26);
        spawnRing(e.x,e.y,6,fw?78:26,fw?'#ffae4d':'#fff1ca',fw?.36:.18,fw?4.5:2);
        addTrauma(fw?.44:.18);
      } else if(e.type==='goal'){
        mapFx.goalFlash=1;mapFx.sway=1;
        spawnSparks(e.x,e.y,52,300,['#fff2bb','#ff7e47','#5fd6c6','#ffd24c','#ff5c72'],'confetti',1.0);
        spawnRing(e.x,e.y,14,140,'#ffe27a',.55,6);
        spawnRing(e.x,e.y,8,92,'#ff8c52',.42,3.5);
        addTrauma(.88,e.side===0?1:-1,0);
        if(!online)hitStop=Math.max(hitStop,.105);
        spawnPopup(W/2,H/2-28,e.side===side?'VÀO RỒI!':'THỦNG LƯỚI!',e.side===side?'#ffe066':'#ff9378',32);
        if(!tutorial&&e.side!==side&&!online)botStickerAt=performance.now()/1000+.25;
      } else if(e.type==='lastLight'){
        spawnRing(W/2,H/2,40,150,'#ffb84d',.65,5);addTrauma(.35);
      } else if(e.type==='overtime'){
        spawnRing(W/2,H/2,30,170,'#ffe066',.75,5.5);addTrauma(.45);
      } else if(e.type==='serve'){
        trails=[[],[]];
      }
    }
  }

  function syncDraftOverlay(){
    if(state.phase!=='draft'||!state.draft){
      if(!draftEl.hidden){draftEl.hidden=true;draftEl.replaceChildren();lastDraftKey='';}
      return;
    }
    const mine=state.draft.team===side;
    const key=state.draft.team+':'+state.draft.choices.join(',')+':'+Math.ceil(state.phaseTime);
    if(key===lastDraftKey)return;
    lastDraftKey=key;
    draftEl.hidden=false;
    const sec=Math.max(1,Math.ceil(state.phaseTime));
    if(!mine){
      draftEl.innerHTML=`<h3>Đột biến sau bàn (${sec}s)</h3><p>Đối thủ đang chọn thẻ sức mạnh cho pha tiếp theo…</p>`;
      return;
    }
    draftEl.innerHTML=`<h3>Chọn thẻ Đột Biến (${sec}s)</h3><p>Chọn 1 thẻ buff để lật kèo (hoặc bấm phím 1, 2, 3)</p><div class="qm-draft-cards"></div>`;
    const grid=draftEl.querySelector('.qm-draft-cards');
    state.draft.choices.forEach((id,idx)=>{
      const def=BUFF_CARDS.find(x=>x.id===id)||{name:id,desc:''};
      const b=document.createElement('button');b.type='button';b.className='qm-draft-card';
      b.innerHTML=`<strong>${def.name}</strong><span>${def.desc}</span><em>Phím ${idx+1}</em>`;
      b.onclick=()=>{inp.pick=idx;sound.fx('ui');};
      grid.append(b);
    });
  }

  function render(dt,now){
    const mov=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
    const bDecay=Math.exp(-22*dt);
    const pDecay=Math.exp(-18*dt);
    if(online){
      predErrX*=pDecay;predErrY*=pDecay;
      if(Math.abs(predErrX)<.05)predErrX=0;if(Math.abs(predErrY)<.05)predErrY=0;
      for(const vb of visBalls){
        if(state.phase==='play'&&(vb.heldBy??-1)===-1)stepBallVisual(vb,dt,state);
        vb.errX=(vb.errX||0)*bDecay;vb.errY=(vb.errY||0)*bDecay;
      }
      for(const op of opSmooth.values()){
        if(state.phase==='play'){
          op.x=clamp(op.x+(op.vx||0)*dt,24,W-24);
          op.y=clamp(op.y+(op.vy||0)*dt,24,H-24);
        }
        op.errX=(op.errX||0)*pDecay;op.errY=(op.errY||0)*pDecay;
      }
    }

    const balls=online&&visBalls.length
      ? visBalls.map(vb=>({...vb,x:vb.x+(vb.errX||0),y:vb.y+(vb.errY||0)}))
      : [state.ball,...(state.extraBalls||[])];
    const primaryBall=balls[0]||state.ball;
    const heat=Math.min(1,(state.rally||0)/10);
    const bScale=state.modifiers?.ballScale||1;

    const isFull=zoomMode==='full';
    const baseZoom=isFull?1:zoomMode==='close'?1.22:1.10;
    const targetZoom=isFull||mov?baseZoom:baseZoom*(state.phase==='goal'?1.02:1+heat*.01);
    let targetCamX=0, targetCamY=0;
    if(!isFull&&!mov){
      const meCam=online&&predMe?{x:predMe.x+predErrX,y:predMe.y+predErrY}:state.players[localSeat];
      const focusX=((primaryBall.x*.62+(meCam?meCam.x:W/2)*.38)-W/2)*(side?-1:1);
      const focusY=(primaryBall.y*.62+(meCam?meCam.y:H/2)*.38)-H/2;
      const extraPanX=Math.max(0,(1036*rad*camZoom-stageWidth)/2);
      const extraPanY=Math.max(0,(584*rad*camZoom-stageHeight)/2);
      targetCamX=clamp(focusX*rad*camZoom*.52,-extraPanX,extraPanX);
      targetCamY=clamp(focusY*rad*camZoom*.52,-extraPanY,extraPanY);
    }
    const camSmooth=Math.min(1,dt*6.5);
    camX=lerp(camX,targetCamX,camSmooth);camY=lerp(camY,targetCamY,camSmooth);
    camZoom=lerp(camZoom,targetZoom,Math.min(1,dt*4.5));

    trauma=Math.max(0,trauma-dt*1.9);
    kickX*=Math.max(0,1-dt*14);kickY*=Math.max(0,1-dt*14);
    mapFx.drumTop=Math.max(0,mapFx.drumTop-dt*3.2);mapFx.drumBottom=Math.max(0,mapFx.drumBottom-dt*3.2);
    mapFx.ringFlash=Math.max(0,mapFx.ringFlash-dt*2.8);
    mapFx.pillarTop=Math.max(0,mapFx.pillarTop-dt*3.5);mapFx.pillarBot=Math.max(0,mapFx.pillarBot-dt*3.5);
    mapFx.lotusTop=Math.max(0,mapFx.lotusTop-dt*3.2);mapFx.lotusBot=Math.max(0,mapFx.lotusBot-dt*3.2);
    mapFx.cyclonePulse=Math.max(0,mapFx.cyclonePulse-dt*2.6);
    mapFx.lavaPulse=Math.max(0,mapFx.lavaPulse-dt*2.6);mapFx.portalFlash=Math.max(0,mapFx.portalFlash-dt*2.8);
    mapFx.bambooL=Math.max(0,mapFx.bambooL-dt*3.4);mapFx.bambooR=Math.max(0,mapFx.bambooR-dt*3.4);
    mapFx.sway=Math.max(0,mapFx.sway-dt*1.6);mapFx.goalFlash=Math.max(0,mapFx.goalFlash-dt*1.8);
    mapFx.ballSquash=Math.max(0,mapFx.ballSquash-dt*6);
    rallyPop=Math.max(0,rallyPop-dt*4);
    if((state.rally||0)!==lastRally){if(state.rally>lastRally)rallyPop=1;lastRally=state.rally||0;}

    const meRaw=state.players[localSeat];
    const readyNow=((online&&predMe?predMe.charge:meRaw?.charge)||0)>=.95;
    if(readyNow&&!wasChargeReady){sound.fx('chargeReady');chargeReadyAge=.001;}
    wasChargeReady=readyNow;
    if(chargeReadyAge>0){chargeReadyAge+=dt;if(chargeReadyAge>=.35)chargeReadyAge=0;}

    // Clear & draw Multi-Layer Parallax Backdrop
    c.setTransform(dpr,0,0,dpr,0,0);
    drawParallaxBackdrop(c,stageWidth,stageHeight,mapId,now,camX,camY);

    // Court viewport transform
    c.save();
    const shakeMag=mov?0:trauma*trauma*11;
    const sx=mov?0:(Math.sin(now*92)*shakeMag+kickX*(side?-1:1));
    const sy=mov?0:(Math.cos(now*107)*shakeMag*.75+kickY);
    const srot=mov?0:Math.sin(now*71)*trauma*trauma*.009;
    c.translate(stageWidth/2+sx-camX,stageHeight/2+sy-camY);
    c.rotate(srot);c.scale(camZoom,camZoom);
    c.translate(-stageWidth/2+ox,-stageHeight/2+oy);c.scale(rad,rad);
    c.lineCap='round';c.lineJoin='round';

    const flipx=x=>side?W-x:x;
    c.save();if(side){c.translate(W,0);c.scale(-1,1)}

    // 1. Handcrafted cached board
    c.drawImage(board,-66,-60);

    // 2. Real-time footprints & skid tracks on Đêm Noel snow!
    const players=state.players.map((pl,i)=>{
      if(!online)return pl;
      if(i===localSeat&&predMe)return {...pl,...predMe,x:predMe.x+predErrX,y:predMe.y+predErrY};
      const op=opSmooth.get(i);
      return op?{...pl,...op,x:op.x+(op.errX||0),y:op.y+(op.errY||0)}:pl;
    });
    if(mapId==='noel'){
      for(let i=0;i<players.length;i++){
        const p=players[i], prev=lastTrackPos[i];
        if(!prev||Math.hypot(p.x-prev.x,p.y-prev.y)>(p.dash>0?12:24)){
          if(Math.hypot(p.vx,p.vy)>35){
            snowTracks.push({x:p.x+(Math.random()-.5)*6,y:p.y+8+(Math.random()-.5)*4,ang:Math.atan2(p.vy,p.vx),skid:p.dash>0,age:0,life:7.5});
            if(snowTracks.length>90)snowTracks.shift();
          }
          lastTrackPos[i]={x:p.x,y:p.y};
        }
      }
      for(const tr of snowTracks)tr.age+=dt;
      snowTracks=snowTracks.filter(tr=>tr.age<tr.life);
      drawSnowTracks(c,snowTracks);
    }

    // 3. Living map elements
    drawMapLive(c,mapId,state,now,mapFx);

    // 4. Tutorial guides
    if(tutorial&&!ended)drawLesson(c,now);

    // 5. Diegetic HUD
    const ax=side?-Math.max(.15,-inp.aimX):Math.max(.15,inp.aimX), ay=inp.aimY;
    const showAim=touchRight||inp.hold||(!coarse&&document.activeElement===canvas);
    drawDiegeticHUD(c,online?{...state,players}:state,now,localSeat,{x:ax,y:ay},showAim,chargeReadyAge);

    // 6. Shockwave rings
    rings=rings.filter(r=>r.age<r.life);
    for(const r of rings){
      r.age+=dt;
      const k=clamp(r.age/r.life,0,1), ease=1-(1-k)*(1-k);
      c.save();c.globalCompositeOperation='lighter';c.globalAlpha=(1-k)*.82;
      c.strokeStyle=r.color;c.lineWidth=r.w*(1-k*.6);
      c.beginPath();c.arc(r.x,r.y,lerp(r.r0,r.r1,ease),0,tau);c.stroke();
      c.restore();
    }

    // 7. All Players (1v1 or 2v2) + directional shadows + dash afterimages
    for(let i=0;i<players.length;i++){
      const p=players[i];
      const skinFx=getOutfitFxProfile(outfits[i]);
      if(!ghosts[i])ghosts[i]=[];
      const pSpd=Math.hypot(p.vx||0,p.vy||0);
      ghostClock[i]=(ghostClock[i]||0)+dt;
      if((p.dash||0)>0){
        ghosts[i].push({x:p.x,y:p.y,alpha:.9});
        if(ghosts[i].length>6)ghosts[i].shift();
      } else if(skinFx&&pSpd>(skinFx.tier>=2?155:190)&&ghostClock[i]>=(skinFx.tier>=2?.065:.095)){
        ghostClock[i]=0;
        ghosts[i].push({x:p.x,y:p.y,alpha:skinFx.tier>=2?.62:.46});
        if(ghosts[i].length>5)ghosts[i].shift();
        const pKind=skinFx.shape==='heart'?'heart':skinFx.shape==='lotus'?'petal':skinFx.shape==='star'?'star':'spark';
        if(Math.random()<(skinFx.tier>=2?.85:.55)){
          particles.push({
            x:p.x+(Math.random()-.5)*14,y:p.y-8+(Math.random()-.5)*14,
            vx:-(p.vx||0)*.22+(Math.random()-.5)*28,vy:-(p.vy||0)*.22-18+(Math.random()-.5)*24,
            life:.42,age:0,color:skinFx.colors[Math.floor(Math.random()*skinFx.colors.length)],
            size:pKind==='heart'?4.6:pKind==='star'?4.2:3.2,kind:pKind
          });
        }
      }
      for(const g of ghosts[i])g.alpha-=dt*4.5;
      ghosts[i]=ghosts[i].filter(g=>g.alpha>0);
      drawPlayer(c,p,{dx:p.vx,dy:p.vy},now,p.team,outfits[i]||{},i===localSeat?feel:0,ghosts[i],primaryBall);
    }
    // 7b. High-tier Signature Ultimate Light Pillars
    ultBeams=ultBeams.filter(b=>b.age<b.life);
    for(const bm of ultBeams){
      bm.age+=dt;
      const k=clamp(bm.age/bm.life,0,1), fade=Math.sin(k*Math.PI);
      const bw=(bm.tier>=2?48:34)*(1-k*.35);
      c.save();c.globalCompositeOperation='lighter';c.globalAlpha=fade*.62;
      const g=c.createLinearGradient(bm.x-bw,bm.y,bm.x+bw,bm.y);
      g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,bm.color);g.addColorStop(1,'rgba(255,255,255,0)');
      c.fillStyle=g;c.fillRect(bm.x-bw,0,bw*2,H);
      c.strokeStyle=bm.accent;c.lineWidth=3.2*(1-k*.5);
      c.beginPath();c.ellipse(bm.x,bm.y+6,(24+k*74),(10+k*26),0,0,tau);c.stroke();
      c.restore();
    }

    // 8. Decoy lanterns (Phân Thân Đèn)
    for(const d of state.decoys||[]){
      drawBall(c,d,now,mapId,[{x:d.x-d.vx*.04,y:d.y-d.vy*.04},{x:d.x,y:d.y}],.4,0,bScale,true);
    }

    // 9. All Live Balls (1 or 2 for Song Đèn)
    if(ballSkinFx.ttl>0)ballSkinFx.ttl=Math.max(0,ballSkinFx.ttl-dt);
    for(let bi=0;bi<balls.length;bi++){
      const b=balls[bi];
      if(!trails[bi])trails[bi]=[];
      const tr=trails[bi], prev=tr.at(-1);
      if(!prev||Math.hypot(b.x-prev.x,b.y-prev.y)>2){
        if(prev&&Math.hypot(b.x-prev.x,b.y-prev.y)>135)tr.length=0;
        tr.push({x:b.x,y:b.y});if(tr.length>11)tr.shift();
      }
      if(b.heldBy>=0||Math.hypot(b.vx,b.vy)<5)tr.length=0;
      if(b.firework&&Math.random()<.65){
        particles.push({x:b.x,y:b.y,vx:(Math.random()-.5)*90,vy:(Math.random()-.5)*90,life:.26,age:0,color:Math.random()<.5?'#fff6b8':'#ff7c3b',size:2.4,kind:'spark'});
      }
      if(ballSkinFx.ttl>0&&ballSkinFx.fx&&Math.hypot(b.vx,b.vy)>160&&Math.random()<.55){
        const sf=ballSkinFx.fx;
        const pKind=sf.shape==='heart'?'heart':sf.shape==='lotus'?'petal':sf.shape==='star'?'star':'spark';
        particles.push({x:b.x+(Math.random()-.5)*8,y:b.y+(Math.random()-.5)*8,vx:(Math.random()-.5)*55,vy:(Math.random()-.5)*55,life:.34,age:0,color:sf.colors[Math.floor(Math.random()*sf.colors.length)],size:pKind==='heart'?4.6:4.2,kind:pKind});
      }
      drawBall(c,b,now,mapId,tr,heat,mapFx.ballSquash,bScale,false);
    }

    // 10. Impact particles
    particles=particles.filter(p=>p.age<p.life);
    for(const p of particles){
      p.age+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;
      if(p.kind==='confetti'){p.vy+=210*dt;p.vx*=.985;}
      else if(p.kind==='dust'){p.vx*=.92;p.vy*=.92;}
      else {p.vy+=95*dt;p.vx*=.97;}
      const alpha=Math.max(0,1-p.age/p.life);
      c.save();c.globalAlpha=alpha;c.translate(p.x,p.y);
      if(p.kind==='spark'){
        c.globalCompositeOperation='lighter';
        c.rotate(Math.atan2(p.vy,p.vx));c.fillStyle=p.color;
        const len=Math.max(p.size*2,Math.hypot(p.vx,p.vy)*.032);
        c.beginPath();c.roundRect(-len/2,-p.size*.45,len,p.size*.9,p.size);c.fill();
      } else if(p.kind==='heart'){
        c.rotate(Math.sin(p.age*8)*.28);
        drawHeart(c,0,0,p.size*(.8+alpha*.35),p.color,'rgba(74,50,40,.45)',.8);
      } else if(p.kind==='star'){
        c.globalCompositeOperation='lighter';
        c.rotate(p.age*9);c.fillStyle=p.color;
        const r1=p.size*(.7+alpha*.4), r2=r1*.38;
        c.beginPath();
        for(let si=0;si<8;si++){const sa=si*Math.PI/4,sr=si%2?r2:r1;if(si)c.lineTo(Math.cos(sa)*sr,Math.sin(sa)*sr);else c.moveTo(Math.cos(sa)*sr,Math.sin(sa)*sr);}
        c.closePath();c.fill();
      } else if(p.kind==='petal'){
        c.rotate(p.age*6);c.fillStyle=p.color;
        c.beginPath();c.ellipse(0,0,p.size*1.1,p.size*.55,0,0,tau);c.fill();
      } else if(p.kind==='dust'){
        c.fillStyle=p.color;c.beginPath();c.arc(0,0,p.size*(.7+p.age*1.8),0,tau);c.fill();
      } else {
        c.rotate(p.age*9);c.fillStyle=p.color;c.fillRect(-p.size,-p.size*.48,p.size*2,p.size*.96);
      }
      c.restore();
    }
    c.globalAlpha=1;

    // 11. Mid-layer realistic weather
    if(!mov){
      const snowGust=mapId==='noel'?(state.golden||state.lastLight?58:24)+Math.sin(now*.7)*16:0;
      const windPush=mapId==='denlong'?(state.wind||0)*105:0;
      c.save();
      for(const a of ambient){
        if(mapId==='noel'){
          a.y+=a.speed*dt;a.x+=(Math.sin(now*1.5+a.phase)*22+snowGust)*dt;
          if(a.y>H+60){a.y=-60;a.x=Math.random()*1140-70;}
          if(a.x>W+70)a.x=-70;if(a.x<-70)a.x=W+70;
          c.globalAlpha=.60+.35*Math.sin(now*2.2+a.phase);c.fillStyle='#f7fcff';
          c.beginPath();c.arc(a.x,a.y,a.size,0,tau);c.fill();
        } else if(mapId==='dinh'){
          a.y-=a.speed*dt;a.x+=Math.sin(now*1.8+a.phase)*18*dt;
          if(a.y<-60){a.y=H+60;a.x=Math.random()*1140-70;}
          c.globalCompositeOperation='lighter';
          c.globalAlpha=.34+.38*Math.abs(Math.sin(now*2.8+a.phase));
          c.fillStyle=a.hue?'#ffd269':'#ff8a4c';
          c.beginPath();c.arc(a.x,a.y,a.size,0,tau);c.fill();
        } else if(mapId==='denlong'){
          a.y+=(windPush+Math.sin(now+a.phase)*14)*dt;a.x+=Math.cos(now*.9+a.phase)*16*dt;a.rot+=dt*2.4;
          if(a.y>H+60)a.y=-60;if(a.y<-60)a.y=H+60;
          if(a.x>W+70)a.x=-70;if(a.x<-70)a.x=W+70;
          c.save();c.translate(a.x,a.y);c.rotate(a.rot);
          c.globalAlpha=.68;c.fillStyle=a.hue===0?'#ffb89e':a.hue===1?'#ffe09c':'#ff8d7d';
          c.beginPath();c.ellipse(0,0,a.size,a.size*.48,0,0,tau);c.fill();c.restore();
        } else if(mapId==='tramsen'){
          a.y-=a.speed*.42*dt;a.x+=Math.sin(now*1.3+a.phase)*20*dt;
          if(a.y<-50){a.y=H+50;a.x=Math.random()*1120-60;}
          c.globalCompositeOperation='lighter';
          c.globalAlpha=.28+.55*Math.abs(Math.sin(now*2.8+a.phase));
          c.fillStyle=a.hue===0?'#ffe97a':a.hue===1?'#9df5e3':'#ffb5cd';
          c.beginPath();c.arc(a.x,a.y,a.size*.95,0,tau);c.fill();
        } else if(mapId==='dinhmay'){
          a.x+=(a.speed*1.9+24)*dt;a.y+=Math.sin(now*1.7+a.phase)*14*dt;
          if(a.x>W+90){a.x=-90;a.y=Math.random()*640-40;}
          c.globalAlpha=.22+.24*Math.abs(Math.sin(now*1.6+a.phase));
          c.fillStyle=a.hue===0?'#fff5d8':a.hue===1?'#c9f6ef':'#ffdba8';
          c.beginPath();c.ellipse(a.x,a.y,a.size*5.2,a.size*.85,0,0,tau);c.fill();
        } else if(mapId==='nuilua'){
          a.y-=a.speed*1.25*dt;a.x+=Math.sin(now*2.3+a.phase)*24*dt;
          if(a.y<-50){a.y=H+50;a.x=Math.random()*1120-60;}
          c.globalCompositeOperation='lighter';
          c.globalAlpha=.42+.45*Math.abs(Math.sin(now*4+a.phase));
          c.fillStyle=a.hue===0?'#ffe07a':a.hue===1?'#ff7833':'#ff4220';
          c.beginPath();c.arc(a.x,a.y,a.size*1.05,0,tau);c.fill();
        } else if(mapId==='bienngoc'){
          a.y-=a.speed*.75*dt;a.x+=Math.sin(now*1.7+a.phase)*15*dt;
          if(a.y<-40){a.y=H+40;a.x=Math.random()*1120-60;}
          c.globalAlpha=.32+.35*Math.abs(Math.sin(now*2+a.phase));
          c.strokeStyle='#b8fbff';c.lineWidth=1.2;c.fillStyle='rgba(176,252,255,.16)';
          c.beginPath();c.arc(a.x,a.y,a.size*1.35,0,tau);c.fill();c.stroke();
        } else if(mapId==='rungtre'){
          a.y+=a.speed*.62*dt;a.x+=(Math.sin(now*1.4+a.phase)*26+16)*dt;a.rot+=dt*2.2;
          if(a.y>H+50){a.y=-50;a.x=Math.random()*1120-60;}
          if(a.x>W+70)a.x=-70;
          c.save();c.translate(a.x,a.y);c.rotate(a.rot);
          c.globalAlpha=.58;c.fillStyle=a.hue===0?'#59a84f':a.hue===1?'#84c966':'#d4e888';
          c.beginPath();c.ellipse(0,0,a.size*2.2,a.size*.62,0,0,tau);c.fill();c.restore();
        } else if(mapId==='cungtrang'){
          a.y-=a.speed*.3*dt;a.x+=Math.cos(now*1.1+a.phase)*12*dt;
          if(a.y<-40){a.y=H+40;a.x=Math.random()*1120-60;}
          c.globalCompositeOperation='lighter';
          c.globalAlpha=.25+.62*Math.abs(Math.sin(now*3.1+a.phase));
          c.fillStyle=a.hue===0?'#fff3a6':a.hue===1?'#d6e6ff':'#ffd4e8';
          c.beginPath();c.arc(a.x,a.y,a.size*.95,0,tau);c.fill();
        } else if(mapId==='rungdao'){
          a.y+=a.speed*.55*dt;a.x+=(Math.sin(now*1.5+a.phase)*28+14)*dt;a.rot+=dt*2.4;
          if(a.y>H+50){a.y=-50;a.x=Math.random()*1120-60;}
          if(a.x>W+70)a.x=-70;
          c.save();c.translate(a.x,a.y);c.rotate(a.rot);
          c.globalAlpha=.74;c.fillStyle=a.hue===0?'#ffa6c8':a.hue===1?'#ffd2e4':'#ff7fa8';
          c.beginPath();c.ellipse(0,0,a.size*1.5,a.size*.78,0,0,tau);c.fill();c.restore();
        } else if(mapId==='thapset'){
          a.y-=a.speed*.95*dt;a.x+=Math.sin(now*4.5+a.phase)*20*dt;
          if(a.y<-40){a.y=H+40;a.x=Math.random()*1120-60;}
          c.globalCompositeOperation='lighter';
          c.globalAlpha=.32+.58*Math.abs(Math.sin(now*7+a.phase));
          c.fillStyle=a.hue===0?'#8ef5ff':a.hue===1?'#48baff':'#ffe885';
          c.beginPath();c.arc(a.x,a.y,a.size*.9,0,tau);c.fill();
        } else if(mapId==='samac'){
          a.x+=(a.speed*1.3+26)*dt;a.y+=Math.sin(now*1.4+a.phase)*12*dt;
          if(a.x>W+70){a.x=-70;a.y=Math.random()*640-40;}
          c.globalAlpha=.42;c.fillStyle=a.hue===0?'#ffe29c':a.hue===1?'#e8ba66':'#96f0e2';
          c.beginPath();c.arc(a.x,a.y,a.size*.85,0,tau);c.fill();
        } else if(mapId==='thienha'){
          a.y-=a.speed*.35*dt;a.x+=Math.sin(now*.9+a.phase)*14*dt;
          if(a.y<-40){a.y=H+40;a.x=Math.random()*1120-60;}
          c.globalCompositeOperation='lighter';
          c.globalAlpha=.28+.68*Math.abs(Math.sin(now*3.4+a.phase));
          c.fillStyle=a.hue===0?'#8ef5ff':a.hue===1?'#d29cff':'#ffe994';
          c.beginPath();c.arc(a.x,a.y,a.size,0,tau);c.fill();
        } else {
          a.y-=a.speed*.7*dt;a.x+=Math.sin(now*1.4+a.phase)*15*dt;
          if(a.y<-60){a.y=H+60;a.x=Math.random()*1140-70;}
          c.globalCompositeOperation='lighter';
          c.globalAlpha=.30+.42*Math.abs(Math.sin(now*2.5+a.phase));
          c.fillStyle=a.hue===0?'#ffe28a':a.hue===1?'#ff986e':'#7deedd';
          c.beginPath();c.arc(a.x,a.y,a.size,0,tau);c.fill();
        }
      }
      c.restore();
    }

    // 12. Dynamic Lighting & Vignette
    drawLightingAndBloom(c,mapId,state,balls,now,mapFx.goalFlash);
    c.restore(); // un-mirror

    // 13. Un-mirrored world-space callouts & stickers
    if(state.rally>=3&&state.phase==='play'){
      const sc=1+rallyPop*.28;
      c.save();c.translate(W/2,26);c.scale(sc,sc);
      const hot=state.rally>=7;
      pill(c,0,0,`CHUỖI ${state.rally}`,hot?'#9a2f22':'#283a3e',hot?'#ffe680':'#fff2cc',hot?'#ffd25a':'#9eb8ad');
      c.restore();
    }

    popups=popups.filter(p=>p.age<p.life);
    for(const p of popups){
      p.age+=dt;
      const k=p.age/p.life, sc=k<.18?lerp(.6,1.16,k/.18):lerp(1.16,1,Math.min(1,(k-.18)/.2));
      const alpha=k>.65?1-(k-.65)/.35:1;
      c.save();c.translate(flipx(p.x),p.y-k*30);c.scale(sc,sc);c.globalAlpha=alpha;
      c.textAlign='center';c.font=`900 ${p.size}px Headline, Vietnam, sans-serif`;
      c.lineWidth=4.5;c.strokeStyle='#241e28';c.strokeText(p.text,0,0);
      c.fillStyle=p.color;c.fillText(p.text,0,0);
      c.restore();
    }

    for(let s=0;s<2;s++)if(recentSticker[s]&&now-recentSticker[s].at<2.2)sticker(c,side?1-s:s,recentSticker[s].index,now-recentSticker[s].at);
    const holdingMine=balls.some(b=>b.heldBy===localSeat);
    if(holdingMine&&players[localSeat])pill(c,flipx(players[localSeat].x),players[localSeat].y-62,'Hất ngay!','#8c3326','#fff4cc','#ffd46b');
    c.restore(); // end viewport

    // 14. Foreground out-of-focus bokeh snow layer on Đêm Noel
    if(mapId==='noel'&&!mov){
      c.save();
      for(const f of fgSnow){
        f.y=(f.y+f.speed*dt)%1.12;
        f.x=(f.x+(.025+Math.sin(now*.9+f.phase)*.015)*dt+1.1)%1.1;
        const fx=(f.x-.05)*stageWidth, fy=(f.y-.06)*stageHeight;
        const g=c.createRadialGradient(fx,fy,0,fx,fy,f.r);
        g.addColorStop(0,'rgba(255,255,255,.32)');g.addColorStop(.55,'rgba(232,246,255,.14)');g.addColorStop(1,'rgba(232,246,255,0)');
        c.fillStyle=g;c.beginPath();c.arc(fx,fy,f.r,0,tau);c.fill();
      }
      c.restore();
    }

    // Large, vibrant virtual joysticks on touch devices
    if((coarse||wasTouch)&&!ended){
      const R=stageHeight<430?44:50;
      const defLX=Math.max(R+24,stageWidth*.13), defLY=Math.min(stageHeight-R-14,padBottomEdge-56);
      const defRX=Math.min(stageWidth-R-14,padRightEdge-56), defRY=Math.min(stageHeight-R-14,padBottomEdge-56);

      const lx=touchLeft?.sx??defLX, ly=touchLeft?.sy??defLY, lAct=!!touchLeft;
      c.save();
      c.fillStyle=lAct?'rgba(9,44,50,.62)':'rgba(9,38,44,.44)';
      c.beginPath();c.arc(lx,ly,R,0,tau);c.fill();
      c.strokeStyle=lAct?'#6affea':'rgba(78,242,220,.82)';c.lineWidth=lAct?3.8:3;
      c.beginPath();c.arc(lx,ly,R,0,tau);c.stroke();
      c.fillStyle=lAct?'rgba(186,255,244,.88)':'rgba(170,250,238,.62)';
      for(let d=0;d<4;d++){
        const a=d*Math.PI/2, cr=R-10;
        c.save();c.translate(lx+Math.cos(a)*cr,ly+Math.sin(a)*cr);c.rotate(a);
        c.beginPath();c.moveTo(5,0);c.lineTo(-3,-4.5);c.lineTo(-3,4.5);c.closePath();c.fill();
        c.restore();
      }
      let lkx=lx, lky=ly;
      if(touchLeft){const dx=touchLeft.x-lx,dy=touchLeft.y-ly,len=Math.hypot(dx,dy),f=Math.min(1,(R-14)/(len||1));lkx=lx+dx*f;lky=ly+dy*f;}
      const krL=R*.44;
      const gL=c.createRadialGradient(lkx-krL*.3,lky-krL*.3,2,lkx,lky,krL);
      gL.addColorStop(0,'#d4fff8');gL.addColorStop(.55,'#23c9b7');gL.addColorStop(1,'#0b676e');
      c.fillStyle=gL;c.beginPath();c.arc(lkx,lky,krL,0,tau);c.fill();
      c.strokeStyle='#ecfffc';c.lineWidth=2.4;c.stroke();
      c.fillStyle='#083036';c.textAlign='center';c.textBaseline='middle';
      c.font='900 11px Headline, Vietnam, sans-serif';c.fillText('BƯỚC',lkx,lky+.5);
      c.restore();

      const rx=touchRight?.sx??defRX, ry=touchRight?.sy??defRY, rAct=!!touchRight;
      const chg=clamp((online&&predMe?predMe.charge:meRaw?.charge)||0,0,1);
      c.save();
      c.fillStyle=rAct?'rgba(68,24,14,.68)':'rgba(54,22,15,.48)';
      c.beginPath();c.arc(rx,ry,R+2,0,tau);c.fill();
      c.strokeStyle=rAct?'#ffd96b':'rgba(255,186,78,.88)';c.lineWidth=rAct?4:3.2;
      c.beginPath();c.arc(rx,ry,R+2,0,tau);c.stroke();
      if(chg>.02){
        c.strokeStyle=chg>.85?'#fff294':'#ff6a38';c.lineWidth=5.5;
        c.beginPath();c.arc(rx,ry,R+6,-Math.PI/2,-Math.PI/2+tau*chg);c.stroke();
      }
      let rkx=rx, rky=ry;
      if(touchRight){
        const dx=touchRight.x-rx,dy=touchRight.y-ry,len=Math.hypot(dx,dy),f=Math.min(1,(R-12)/(len||1));
        rkx=rx+dx*f;rky=ry+dy*f;
        if(len>10)arrow(c,rx,ry,dx*f*1.3,dy*f*1.3,'#ffe27a');
      }
      const krR=R*.49;
      const gR=c.createRadialGradient(rkx-krR*.3,rky-krR*.3,2,rkx,rky,krR);
      gR.addColorStop(0,'#fff6c4');gR.addColorStop(.52,'#ff9638');gR.addColorStop(1,'#c93820');
      c.fillStyle=gR;c.beginPath();c.arc(rkx,rky,krR,0,tau);c.fill();
      c.strokeStyle='#fff1bd';c.lineWidth=2.6;c.stroke();
      c.fillStyle='#3b120b';c.textAlign='center';c.textBaseline='middle';
      c.font='900 12.5px Headline, Vietnam, sans-serif';c.fillText('QUẠT',rkx,rky+.5);
      c.restore();
    }

    // Update HUD DOM efficiently
    const score=state.score[side]+' : '+state.score[1-side];
    if(lastScoreText!==score){
      scoreEl.textContent=score;
      if(lastScoreText){scoreEl.classList.remove('qm-pop');void scoreEl.offsetWidth;scoreEl.classList.add('qm-pop');}
      lastScoreText=score;
    }
    const sec=Math.ceil(Math.max(0,state.lastLight?state.finalRemaining:state.remaining));
    const clockText=tutorial?'Tập':state.golden?'Bàn vàng':Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0');
    if(clockEl.textContent!==clockText)clockEl.textContent=clockText;
    clockEl.classList.toggle('qm-hot',state.golden||state.lastLight||sec<=10);
    if(online&&now>=pingPollAt){
      pingPollAt=now+.45;
      const ms=options.network?.getPing?.()||0;
      if(ms>0){
        pingEl.hidden=false;
        pingEl.textContent=ms+'ms';
        pingEl.classList.toggle('mid',ms>=70&&ms<140);
        pingEl.classList.toggle('bad',ms>=140);
      }
    }

    // Spirit gauge & button state
    const spirit=Math.round(meRaw?.spirit||0);
    const ultReady=spirit>=100||meRaw?.ultArmed;
    spiritFill.style.height=(meRaw?.ultArmed?100:spirit)+'%';
    spiritWrap.classList.toggle('qm-ready',!!ultReady);
    const uShort=ULTS.find(u=>u.id===meRaw?.ultType)?.short||'CHIÊU';
    spiritLbl.textContent=meRaw?.ultArmed?'BẬT':ultReady?'Q!':'KHÍ';
    spiritWrap.title=`${uShort} · Khí Thế ${spirit}% (Phím Q hoặc bấm để kích hoạt)`;
    dashBtn.classList.toggle('qm-cooling',(meRaw?.dashCd||0)>0);
    ultBtn.classList.toggle('qm-cooling',!ultReady);
    ultBtn.classList.toggle('qm-ready',!!ultReady);
    emoteBtn.classList.toggle('qm-cooling',performance.now()<emoteDue);

    syncDraftOverlay();

    const phaseMsg=state.phase==='serve'?(state.golden?'Bàn vàng':'Chuẩn bị')+' · '+Math.max(1,Math.ceil(state.phaseTime)):
      state.phase==='goal'?(state.lastScorer===side?'Vào rồi!':'Đối thủ ghi bàn'):state.lastLight?'Đèn cuối!':state.golden?'Bàn vàng':'';
    const banner=netWait?(netMessage||'Đang chờ trạng thái trận…'):toastUntil>now?toast:tutorial||state.phase==='draft'?'':phaseMsg;
    if(q('.qm-banner').textContent!==banner)q('.qm-banner').textContent=banner;
    if(botStickerAt<now){botStickerAt=Infinity;if(!ended)displaySticker(1-side,Math.floor(Math.random()*STICKERS.length))}
  }

  function drawLesson(ctx,now){
    const p=state.players[0],wave=(now%1.5)/1.5;
    const tx=lesson===0?300:lesson===2?420:320,ty=lesson===0?220:lesson===2?185:280;
    if(lesson===0){ring(ctx,tx,ty,25+wave*8,'#a6692c',.85-wave*.4);arrow(ctx,p.x,p.y,tx-p.x,ty-p.y,'#b67d39')}
    else if(lesson===3){ring(ctx,p.x+35,p.y,40,'#b57139',.9);arrow(ctx,p.x+145,p.y-23,-65,0,'#ad7544')}
    else {ring(ctx,tx,ty,22,'#b57139',.9);arrow(ctx,p.x+45,p.y,tx-p.x-45,ty-p.y,'#ad7544')}
    const startX=618,startY=425, ex=lesson===0?60:lesson===3?13:78,ey=lesson===0?-35:lesson===2?-39:0;
    arrow(ctx,startX,startY,ex,ey,'#927956');
    const phase=lesson===3?Math.max(0,(wave-.47)/.53):wave;
    const px=startX+ex*phase,py=startY+ey*phase;
    ctx.fillStyle='#ffecc1';ctx.strokeStyle='#735340';ctx.lineWidth=2;ctx.beginPath();ctx.arc(px,py,9,0,tau);ctx.fill();ctx.stroke();
    ring(ctx,px,py,12+10*wave,'#9a7451',1-wave);
    pill(ctx,startX+25,startY+37,lesson===0?'Kéo để bước':lesson===3?'Giữ → nhả':lesson===2?'Giữ → kéo chéo':'Vuốt → nhả');
  }

  function loop(ms){
    if(dead)return;
    const now=ms/1000,dt=Math.min(.065,Math.max(0,now-lastTime));lastTime=now;
    if(!document.hidden&&!ended){
      updateInput();feel=Math.max(0,feel-dt*5);
      if(online){
        if(!netWait&&!paused&&predMe&&state.players[localSeat]){
          const srvMe=state.players[localSeat];
          const carrying=state.ball.heldBy===localSeat||(state.extraBalls||[]).some(b=>b.heldBy===localSeat);
          stepPredPlayer(predMe,inp,dt,carrying,state.phase,side);
          if(inp.hold&&(srvMe.cooldown||0)<=0)predMe.charge=Math.min(1,(predMe.charge||0)+dt*1.28);
          else if(inp.tap||inp.feint){predMe.charge=0;predMe.swing=1;}
          else predMe.charge=lerp(predMe.charge||0,srvMe.charge||0,Math.min(1,dt*16));
        }
        networkDue-=dt;minSendDue=Math.max(0,minSendDue-dt);
        const moving=Math.hypot(inp.mx,inp.my)>.04;
        const moved=Math.hypot(inp.mx-sentMx,inp.my-sentMy)>.035||Math.hypot(inp.aimX-sentAimX,inp.aimY-sentAimY)>.045;
        const urgent=sentHold!==inp.hold||inp.tap||inp.dash||inp.feint||inp.ult||inp.pick!==undefined;
        if(!netWait&&(urgent||((moving||moved)&&minSendDue<=0)||networkDue<=0)){
          const snapIn={...inp};
          const seq=options.network?.sendInput?.(snapIn);
          if(Number.isInteger(seq)){
            pendingInputs.push({seq,dt:Math.max(1/120,Math.min(.04,dt||1/60)),mx:snapIn.mx,my:snapIn.my,aimX:snapIn.aimX,aimY:snapIn.aimY,dash:snapIn.dash});
            if(pendingInputs.length>48)pendingInputs.shift();
          }
          inp.tap=false;inp.dash=false;inp.feint=false;inp.ult=false;inp.pick=undefined;
          sentHold=inp.hold;sentMx=inp.mx;sentMy=inp.my;sentAimX=inp.aimX;sentAimY=inp.aimY;
          minSendDue=1/60;networkDue=1/30;
        }
      }else if(!paused){
        if(hitStop>0){
          hitStop=Math.max(0,hitStop-dt);
        } else {
          acc+=dt;while(acc>=1/60&&!ended){
            if(tutorial){
              trainingTick();
            } else {
              const frame=state.players.map((pl,i)=>i===localSeat?inp:botInput(state,i,i%2===side?'normal':diff));
              stepGame(state,frame);
            }
            inp.tap=false;inp.dash=false;inp.feint=false;inp.ult=false;inp.pick=undefined;acc-=1/60;
          }
        }
      }
      if(!paused&&!netWait){
        eventEffects();
        const remSec=state.lastLight?state.finalRemaining:state.remaining;
        if(!tutorial&&!state.golden&&(state.phase==='play'||state.phase==='serve')){
          const secInt=Math.ceil(Math.max(0,remSec));
          if(secInt>12){lastCountdownSec=99;urgentPlayed=false;}
          else if(secInt<=10&&secInt>=1&&secInt<lastCountdownSec){
            if(!urgentPlayed&&secInt===10){
              urgentPlayed=true;
              sound.fx('urgent');
              spawnPopup(W/2,H/2-58,'10 GIÂY CUỐI!','#ffcf5c',26);
            }
            sound.fx('countdown',secInt);
            lastCountdownSec=secInt;
          }
        }
        sound.beat(now,state.lastLight||state.golden||remSec<=15,state.rally||0,remSec,!!state.golden,!!state.lastLight);
      }
      if(!tutorial&&state.phase==='finished')finish();
    }
    displayDelta=dt;displayTime=now;
  }
  function dispose(){
    if(dead)return;dead=true;phaser?.destroy(true);ctrl.abort();observer.disconnect();
    if(typeof unsubscribe==='function')unsubscribe();sound.close();root.remove();
  }
  class CourtScene extends Scene {
    create(){
      resize();
      this.game.events.on('postrender',()=>{if(!dead)render(displayDelta,displayTime);});
    }
    update(){loop(performance.now());}
  }
  phaser=new Game({type:CANVAS,canvas,parent:stage,width:canvas.width,height:canvas.height,
    scale:{mode:Scale.NONE},banner:false,autoFocus:false,input:{keyboard:false,mouse:false,touch:false,gamepad:false},
    audio:{noAudio:true},fps:{target:60},scene:CourtScene});
  canvas.focus({preventScroll:true});return dispose;
}
