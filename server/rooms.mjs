import { randomBytes,randomUUID } from 'node:crypto';
import { WebSocketServer, WebSocket } from 'ws';
import { createGame,stepGame,MAPS,ULTS,RULESET } from '../shared/engine.mjs';
import { fail } from './store.mjs';
const validMap=m=>MAPS.some(x=>x.id===m);
const validUlt=u=>ULTS.some(x=>x.id===u);
const connected=p=>p?.socket?.readyState===WebSocket.OPEN;
const send=(p,msg)=>{if(connected(p)&&p.socket.bufferedAmount<128000)p.socket.send(JSON.stringify(msg));};
const defaultMods=()=>({doubleBall:false,ballScale:1,targetScore:3,draftBuffs:false,powerups:true});
const r1=v=>Math.round((v||0)*10)/10;
const r2=v=>Math.round((v||0)*100)/100;
const clampAxis=v=>Number.isFinite(v)?Math.max(-1,Math.min(1,v)):0;
const PHASES=['serve','play','goal','draft','finished'];
function packBallArr(b){
  return [r1(b.x),r1(b.y),r1(b.vx),r1(b.vy),r1(b.spin),b.heldBy,b.lastTouch,b.lastTouchTeam,b.firework?1:0,b.feint?1:0,b.ult||''];
}
function packPlayerArr(p){
  return [p.index,p.team,p.slot,r1(p.x),r1(p.y),r1(p.vx),r1(p.vy),r2(p.aimX),r2(p.aimY),r2(p.charge),p.holding?1:0,r2(p.swing),r2(p.cooldown),r2(p.dash),r2(p.dashCd),r2(p.dashX),r2(p.dashY),r1(p.spirit),p.ultType,p.ultArmed?1:0,p.buffs?.length?p.buffs:0,r1(p.frozen),r1(p.boostTimer),r1(p.wideTimer)];
}
// Ultra-compact frame (~280 bytes) for 60Hz jitter-free online play!
function packCompact(s,newEvents,acks){
  const m={
    t:'s', k:s.tick, e:r2(s.elapsed), sc:s.score,
    ph:PHASES.indexOf(s.phase), pt:r2(s.phaseTime), rm:r2(s.remaining),
    fl:s.lastLight?1:0, fr:r2(s.finalRemaining), g:s.golden?1:0,
    rl:s.rally, ls:s.lastScorer, ei:s.eventId,
    p:s.players.map(packPlayerArr),
    b:packBallArr(s.ball),
    ak:acks
  };
  if(s.extraBalls?.length)m.xb=s.extraBalls.map(packBallArr);
  if(s.decoys?.length)m.dc=s.decoys.map(d=>[r1(d.x),r1(d.y),r1(d.vx),r1(d.vy),r2(d.ttl)]);
  if(s.mapId==='denlong')m.w=r2(s.wind);
  else if(s.mapId==='phaohoa')m.ry=r1(s.ringY);
  else if(s.mapId==='nuilua')m.lv=r2(s.lavaPhase);
  else if(s.mapId==='bienngoc')m.td=r2(s.tide);
  else if(s.mapId==='rungtre')m.by=[r1(s.bambooY?.[0]),r1(s.bambooY?.[1])];
  else if(s.mapId==='cungtrang'&&s.starOrb)m.so=[r1(s.starOrb.x),r1(s.starOrb.y),r1(s.starOrb.ttl)];
  if(s.powerup)m.pu=[s.powerup.kind,r1(s.powerup.x),r1(s.powerup.y),r1(s.powerup.ttl)];
  if(s.shields?.[0]||s.shields?.[1])m.sh=[s.shields[0]?1:0,s.shields[1]?1:0];
  if(s.draft)m.dr=s.draft;
  if(newEvents.length)m.ev=newEvents;
  return m;
}
function cleanMods(m={}){
  const scale=Number(m?.ballScale);
  const ts=Number(m?.targetScore);
  return {
    doubleBall:m?.doubleBall===true,
    ballScale:scale===0.68||scale===1.55?scale:1,
    targetScore:ts===5?5:ts===4?4:3,
    draftBuffs:m?.draftBuffs===true,
    powerups:m?.powerups!==false,
  };
}
export function createRooms(store){
  const rooms=new Map(), membership=new Map(), ws=new WebSocketServer({noServer:true,maxPayload:2048,perMessageDeflate:false});
  function member(id){return rooms.get(membership.get(id));}
  function broadcast(r,msg,urgent=true){
    const raw=JSON.stringify(msg);
    const limit=urgent?192000:48000;
    for(const p of r.players)if(connected(p)&&p.socket.bufferedAmount<limit)p.socket.send(raw);
  }
  const publicRoom=r=>({
    code:r.code,mapId:r.mapId,teamSize:r.teamSize,modifiers:r.modifiers,phase:r.phase,messages:r.messages,
    players:r.players.map((p,seat)=>({seat,team:seat%2,name:p.name,ready:p.ready,ultType:p.ultType,connected:connected(p),equipped:p.equipped||{}}))
  });
  function inform(r){const room=publicRoom(r);r.players.forEach((p,seat)=>send(p,{type:'room',room,seat}));}
  function drop(r){rooms.delete(r.code);for(const p of r.players){if(membership.get(p.id)===r.code)membership.delete(p.id);p.socket?.close(1000,'closed');}}
  async function finish(r,reason,loserSeat){
    if(!['playing','paused'].includes(r.phase))return;
    r.phase='finished';r.touched=Date.now();
    if(reason!=='goal'){const loserTeam=loserSeat%2;r.state.winner=1-loserTeam;r.state.phase='finished';}
    const participants=r.players.map(p=>({id:p.id,name:p.name}));
    const finalState=r.state, matchId=r.matchId;
    r.players.forEach(p=>p.ready=false);
    try{await store.finish(matchId,finalState,participants,reason,RULESET);}
    catch(e){console.error('store.finish error:',e);}
    broadcast(r,{type:'finished',state:finalState,winner:finalState.winner,matchId,reason},true);inform(r);
  }
  function leave(r,p){
    if(!r||!rooms.has(r.code))return;
    const i=r.players.indexOf(p);if(i<0)return;
    if(['playing','paused'].includes(r.phase))finish(r,'forfeit',i);
    membership.delete(p.id);r.players.splice(i,1);p.socket?.close(1000,'left');r.phase='lobby';r.state=null;
    r.players.forEach(p=>p.ready=false);if(!r.players.length)drop(r);else inform(r);
  }
  async function add(r,id){
    const prof=await store.profile(id);
    if(!prof?.user)fail('Không tìm thấy người chơi.',401);
    r.players.push({id,name:prof.user.name,equipped:prof.equipped||{},ready:false,ultType:'batieu',socket:null,input:{},seq:0,lostAt:Date.now()});
    membership.set(id,r.code);r.touched=Date.now();
  }
  async function create(id,mapId){const old=member(id);if(old)return {code:old.code};
    let code;do{code=randomBytes(3).toString('hex').toUpperCase();}while(rooms.has(code));
    const r={code,mapId:validMap(mapId)?mapId:'dinh',teamSize:1,modifiers:defaultMods(),phase:'lobby',players:[],messages:[],state:null,lastSentEventId:0,dirty:false,touched:Date.now()};
    rooms.set(code,r);
    try{await add(r,id);}catch(e){rooms.delete(code);throw e;}
    return {code};}
  async function join(id,code){const r=rooms.get(code);if(!r)fail('Phòng đã đóng hoặc mã chưa đúng.',404);
    const maxSeats=r.teamSize===2?4:2;
    if(member(id)===r)return {code};if(r.phase!=='lobby'||r.players.length>=maxSeats)fail('Phòng đang đấu hoặc đã đủ người.',409);
    const old=member(id);if(old)leave(old,old.players.find(p=>p.id===id));
    await add(r,id);inform(r);return {code};}
  function start(r){
    r.phase='playing';r.matchId=randomUUID();r.lastSentEventId=0;r.dirty=false;
    r.state=createGame({mapId:r.mapId,seed:randomBytes(4).readUInt32LE(0),teamSize:r.teamSize,modifiers:r.modifiers,ults:r.players.map(p=>p.ultType)});
    r.players.forEach((p,seat)=>{p.input={};p.seq=0;send(p,{type:'start',state:r.state,seat});});inform(r);
  }
  function attach(socket,id,code){
    const r=rooms.get(code),p=r?.players.find(p=>p.id===id);if(!p){socket.close(1008);return;}
    socket._socket?.setNoDelay?.(true);
    const previous=p.socket;p.socket=socket;previous?.close(1000,'replaced');p.lostAt=0;p.input={};
    if(r.phase==='paused'&&r.players.every(connected)){
      r.phase='playing';r.resumeAt=Date.now()+1900;r.players.forEach(p=>p.input={});
    }
    inform(r);if(r.state)send(p,{type:r.phase==='finished'?'finished':'start',state:r.state,seat:r.players.indexOf(p),matchId:r.matchId});
    if(r.phase==='paused')send(p,{type:'status',message:'Chờ đối thủ kết nối lại…'});
    if(r.resumeAt>Date.now())broadcast(r,{type:'status',message:'Đã nối lại · Chuẩn bị vào sân…'});
    socket.alive=true;socket.on('pong',()=>{socket.alive=true;});
    let n=0,since=Date.now();
    socket.on('error',()=>{});
    socket.on('message',raw=>{
      if(p.socket!==socket)return;
      const now=Date.now();if(now-since>1000){n=0;since=now;}if(++n>300){socket.close(1008);return;}
      let m;try{m=JSON.parse(raw);}catch{return;}if(!m||typeof m!=='object')return;
      r.touched=now;
      if(m.t==='i'&&r.phase==='playing'){
        const d=m.d;if(!Array.isArray(d)||d.length<5)return;
        if(Number.isInteger(m.q)&&m.q>p.seq)p.seq=m.q;
        const fl=d[4]|0;
        const pick=Number.isInteger(d[5])&&d[5]>=0&&d[5]<3?d[5]:p.input.pick;
        p.input={
          mx:clampAxis(d[0]),my:clampAxis(d[1]),aimX:clampAxis(d[2]),aimY:clampAxis(d[3]),
          hold:Boolean(fl&1),
          tap:p.input.tap===true||Boolean(fl&2),
          dash:p.input.dash===true||Boolean(fl&4),
          feint:p.input.feint===true||Boolean(fl&8),
          ult:p.input.ult===true||Boolean(fl&16),
          pick,
        };
        return;
      }
      if(m.t==='p'){send(p,{t:'o',v:m.v});return;}
      if(m.type==='ping'){send(p,{type:'pong',t:m.t});return;}
      if(m.type==='leave'){leave(r,p);return;}
      if(m.type==='input'&&r.phase==='playing'){
        const v=m.input;if(!v||typeof v!=='object')return;
        if(Number.isInteger(m.seq)&&m.seq>p.seq)p.seq=m.seq;
        const axis=k=>clampAxis(v[k]);
        const pick=Number.isInteger(v.pick)&&v.pick>=0&&v.pick<3?v.pick:p.input.pick;
        p.input={
          mx:axis('mx'),my:axis('my'),aimX:axis('aimX'),aimY:axis('aimY'),
          hold:v.hold===true,
          tap:p.input.tap===true||v.tap===true,
          dash:p.input.dash===true||v.dash===true,
          feint:p.input.feint===true||v.feint===true,
          ult:p.input.ult===true||v.ult===true,
          pick,
        };
      }else if(m.type==='emote'&&r.phase==='playing'&&Number.isInteger(m.index)&&m.index>=0&&m.index<5&&(!p.emoted||now-p.emoted>=3900)){
        p.emoted=now;const senderTeam=r.players.indexOf(p)%2;
        r.players.filter(a=>a!==p).forEach(a=>send(a,{type:'emote',side:senderTeam,index:m.index}));
      }else if(m.type==='chat'&&['lobby','finished'].includes(r.phase)&&typeof m.text==='string'&&now-(p.chatAt||0)>500){
        const text=m.text.trim().slice(0,160);if(!text)return;p.chatAt=now;r.messages.push({name:p.name,text});r.messages=r.messages.slice(-24);inform(r);
      }else if(m.type==='map'&&r.phase==='lobby'&&p===r.players[0]&&validMap(m.mapId)){
        r.mapId=m.mapId;r.players.forEach(p=>p.ready=false);inform(r);
      }else if(m.type==='config'&&r.phase==='lobby'&&p===r.players[0]){
        if(m.teamSize===1&&r.players.length<=2)r.teamSize=1;
        else if(m.teamSize===2)r.teamSize=2;
        if(m.modifiers)r.modifiers=cleanMods(m.modifiers);
        r.players.forEach(p=>p.ready=false);inform(r);
      }else if(m.type==='ult'&&['lobby','finished'].includes(r.phase)&&validUlt(m.ultType)){
        p.ultType=m.ultType;inform(r);
      }else if((m.type==='ready'||m.type==='rematch')&&['lobby','finished'].includes(r.phase)){
        if(r.phase==='finished'){r.phase='lobby';r.state=null;}
        p.ready=m.ready!==false;
        const need=r.teamSize===2?4:2;
        if(r.players.length===need&&r.players.every(p=>p.ready&&connected(p)))start(r);else inform(r);
      }
    });
    socket.on('close',()=>{if(p.socket!==socket||!r.players.includes(p)||!rooms.has(code))return;p.socket=null;p.lostAt=Date.now();p.input={};p.ready=false;
      if(r.phase==='playing'){r.phase='paused';broadcast(r,{type:'status',message:'Người chơi mất kết nối · Giữ chỗ 30 giây'});}inform(r);});
  }
  let previous=performance.now(),acc=0,lastPing=Date.now();
  const timer=setInterval(()=>{
    const current=performance.now();acc+=Math.min(120,current-previous);previous=current;
    // Drain simulation steps cleanly, then emit ONE snapshot per turn to avoid packet clumping
    while(acc>=1000/60){acc-=1000/60;
      for(const r of rooms.values()){if(r.phase!=='playing')continue;
        if(r.resumeAt>Date.now())continue;
        stepGame(r.state,r.players.map(p=>p.input));
        r.players.forEach(p=>{p.input.tap=false;p.input.dash=false;p.input.feint=false;p.input.ult=false;p.input.pick=undefined;});
        if(r.state.phase==='finished'){r.dirty=false;finish(r,'goal');continue;}
        r.dirty=true;
      }
    }
    for(const r of rooms.values()){
      if(!r.dirty||r.phase!=='playing'||!r.state)continue;
      r.dirty=false;
      const newEvents=r.state.eventId>r.lastSentEventId?r.state.events.filter(e=>e.id>r.lastSentEventId):[];
      const urgent=newEvents.length>0;
      if(urgent)r.lastSentEventId=r.state.eventId;
      broadcast(r,packCompact(r.state,newEvents,r.players.map(p=>p.seq)),urgent);
    }
    const now=Date.now();
    if(now-lastPing>=12000){lastPing=now;
      for(const client of ws.clients){if(!client.alive){client.terminate();continue;}client.alive=false;client.ping();}
    }
    for(const r of rooms.values()){
      for(const p of [...r.players])if(!connected(p)&&p.lostAt&&now-p.lostAt>30000)leave(r,p);
      if(now-r.touched>3600000)drop(r);
    }
  },5);timer.unref();
  return {create,join,member,leaveUser(id){const r=member(id);if(r)leave(r,r.players.find(p=>p.id===id));},upgrade(req,socket,head,id,code){
    if(member(id)?.code!==code){socket.destroy();return;}
    socket.setNoDelay?.(true);
    ws.handleUpgrade(req,socket,head,client=>attach(client,id,code));},close(){clearInterval(timer);for(const r of rooms.values())drop(r);ws.close();}};
}
