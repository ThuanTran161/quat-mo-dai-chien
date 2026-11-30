export function openLobby({code,update,onStart,onEnd,onClosed,onError}){
  let socket=null,closed=false,timer,tries=0,rooms=null,seat=0,listener=null;
  const send=msg=>{if(socket?.readyState===WebSocket.OPEN)socket.send(JSON.stringify(msg));};
  const network={sendInput:input=>send({type:'input',input}),sendEmote:index=>send({type:'emote',index}),subscribe:fn=>{listener=fn;return()=>{if(listener===fn)listener=null;};}};
  function connect(){
    socket=new WebSocket((location.protocol==='https:'?'wss://':'ws://')+location.host+'/ws?room='+code);
    socket.onopen=()=>{tries=0;};
    socket.onmessage=evt=>{
      let m;try{m=JSON.parse(evt.data);}catch{return;}
      if(m.type==='room'){rooms=m.room;seat=m.seat;update(rooms,seat);}
      else if(m.type==='start'){seat=m.seat;onStart(m.state,seat,rooms,network);}
      else if(m.type==='finished'){listener?.(m);onEnd(m);}
      else if(['status','state','emote'].includes(m.type))listener?.(m);
      else if(m.type==='error')onError(m.message);
    };
    socket.onclose=ev=>{
      if(closed)return;
      if(ev.code===1000||ev.code===1008||tries>=8){closed=true;onClosed();return;}
      listener?.({type:'status',message:'Đang nối lại phòng…'});onError('Đang nối lại phòng…');
      timer=setTimeout(connect,Math.min(2500,300*2**tries++));
    };
  }
  connect();
  return {code,send,close(){closed=true;clearTimeout(timer);send({type:'leave'});socket?.close();},get room(){return rooms;},get seat(){return seat;}};
}
