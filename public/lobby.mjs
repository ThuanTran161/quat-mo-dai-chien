const PHASES=['serve','play','goal','draft','finished'];
const r2=v=>Math.round((v||0)*100)/100;
function unpackBall(a){
  return {x:a[0],y:a[1],vx:a[2],vy:a[3],spin:a[4],heldBy:a[5],lastTouch:a[6],lastTouchTeam:a[7],firework:!!a[8],feint:!!a[9],ult:a[10]||null};
}
function unpackPlayer(a){
  return {index:a[0],side:a[1],team:a[1],slot:a[2],x:a[3],y:a[4],vx:a[5],vy:a[6],aimX:a[7],aimY:a[8],charge:a[9],holding:!!a[10],swing:a[11],cooldown:a[12],dash:a[13],dashCd:a[14],dashX:a[15],dashY:a[16],spirit:a[17],ultType:a[18],ultArmed:!!a[19],buffs:Array.isArray(a[20])?a[20]:[],frozen:a[21]||0,boostTimer:a[22]||0,wideTimer:a[23]||0};
}
export function openLobby({code,update,onStart,onEnd,onClosed,onError}){
  let socket=null,closed=false,timer,pingTimer,burstTimers=[],tries=0,rooms=null,seat=0,listener=null;
  let rttMs=0, inputSeq=0, baseMeta={mapId:'dinh',teamSize:1,modifiers:{}};
  const send=msg=>{if(socket?.readyState===WebSocket.OPEN)socket.send(JSON.stringify(msg));};
  const sendPing=()=>send({t:'p',v:Math.round(performance.now()*10)/10});
  const network={
    sendInput(input){
      const seq=++inputSeq;
      if(socket?.readyState===WebSocket.OPEN){
        const fl=(input.hold?1:0)|(input.tap?2:0)|(input.dash?4:0)|(input.feint?8:0)|(input.ult?16:0);
        const d=[r2(input.mx),r2(input.my),r2(input.aimX),r2(input.aimY),fl];
        if(Number.isInteger(input.pick))d.push(input.pick);
        socket.send(JSON.stringify({t:'i',q:seq,d}));
      }
      return seq;
    },
    sendEmote:index=>send({type:'emote',index}),
    getPing:()=>Math.round(rttMs),
    getRtt:()=>rttMs,
    subscribe:fn=>{listener=fn;return()=>{if(listener===fn)listener=null;};}
  };
  function unpackCompact(m){
    return {
      tick:m.k, elapsed:m.e, mapId:baseMeta.mapId, teamSize:baseMeta.teamSize, modifiers:baseMeta.modifiers,
      score:m.sc, phase:PHASES[m.ph]||'play', phaseTime:m.pt, remaining:m.rm,
      lastLight:!!m.fl, finalRemaining:m.fr, golden:!!m.g, winner:null,
      rally:m.rl, lastScorer:m.ls, eventId:m.ei, events:m.ev||[],
      players:m.p.map(unpackPlayer),
      ball:unpackBall(m.b),
      extraBalls:m.xb?m.xb.map(unpackBall):[],
      decoys:m.dc?m.dc.map(d=>({x:d[0],y:d[1],vx:d[2],vy:d[3],ttl:d[4]})):[],
      wind:m.w||0, ringY:m.ry??280, lavaPhase:m.lv||0, tide:m.td||0,
      bambooY:m.by||[175,385],
      starOrb:m.so?{x:m.so[0],y:m.so[1],ttl:m.so[2]}:null,
      powerup:m.pu?{kind:m.pu[0],x:m.pu[1],y:m.pu[2],ttl:m.pu[3]}:null,
      shields:m.sh?[!!m.sh[0],!!m.sh[1]]:[false,false],
      draft:m.dr||null, acks:m.ak||[]
    };
  }
  function updateRtt(sample){
    if(!Number.isFinite(sample))return;
    const s=Math.max(1,Math.min(600,sample));
    // Faster convergence downward (true path RTT), damped upward (ignore transient Wi-Fi spikes)
    rttMs=!rttMs?s:(s<rttMs?rttMs*0.55+s*0.45:rttMs*0.82+s*0.18);
  }
  function connect(){
    socket=new WebSocket((location.protocol==='https:'?'wss://':'ws://')+location.host+'/ws?room='+code);
    socket.onopen=()=>{
      tries=0;
      sendPing();
      burstTimers.forEach(clearTimeout);
      burstTimers=[setTimeout(sendPing,240),setTimeout(sendPing,620)];
      clearInterval(pingTimer);
      pingTimer=setInterval(sendPing,1500);
    };
    socket.onmessage=evt=>{
      let m;try{m=JSON.parse(evt.data);}catch{return;}
      if(m.t==='s'){listener?.({type:'state',state:unpackCompact(m)});return;}
      if(m.t==='o'&&Number.isFinite(m.v)){updateRtt(performance.now()-m.v);return;}
      if(m.type==='pong'&&Number.isFinite(m.t)){updateRtt(performance.now()-m.t);return;}
      if(m.type==='room'){rooms=m.room;seat=m.seat;update(rooms,seat);}
      else if(m.type==='start'){
        seat=m.seat;inputSeq=0;
        if(m.state)baseMeta={mapId:m.state.mapId,teamSize:m.state.teamSize,modifiers:m.state.modifiers||{}};
        onStart(m.state,seat,rooms,network);
      }
      else if(m.type==='finished'){listener?.(m);onEnd(m);}
      else if(['status','state','emote'].includes(m.type))listener?.(m);
      else if(m.type==='error')onError(m.message);
    };
    socket.onclose=ev=>{
      clearInterval(pingTimer);burstTimers.forEach(clearTimeout);
      if(closed)return;
      if(ev.code===1000||ev.code===1008||tries>=8){closed=true;onClosed();return;}
      listener?.({type:'status',message:'Đang nối lại phòng…'});onError('Đang nối lại phòng…');
      timer=setTimeout(connect,Math.min(2500,300*2**tries++));
    };
  }
  connect();
  return {code,send,close(){closed=true;clearTimeout(timer);clearInterval(pingTimer);burstTimers.forEach(clearTimeout);send({type:'leave'});socket?.close();},get room(){return rooms;},get seat(){return seat;}};
}
