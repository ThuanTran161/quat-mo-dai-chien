const SCALE=[0,2,4,7,9];
export function makeAudio(mapId,settings={}) {
  let ctx,master,musicBus,muted=false,nextBeat=0,note=0,closed=false;
  const volume=(v,def)=>Number.isFinite(v)?Math.max(0,Math.min(1,v)):def;
  let effectsVolume=volume(settings.effects,.72), musicVolume=volume(settings.music,.40), stickerVolume=volume(settings.stickers,.65);
  let noise;
  function unlock(){
    if(closed)return;
    try{
      if(!ctx){
        const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
        ctx=new AC();master=ctx.createGain();master.gain.value=muted?0:.68;
        const limiter=ctx.createDynamicsCompressor();master.connect(limiter);limiter.connect(ctx.destination);
        musicBus=ctx.createGain();musicBus.gain.value=musicVolume;musicBus.connect(master);
        noise=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*.65),ctx.sampleRate);
        const data=noise.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
      }
      if(ctx.state==='suspended')ctx.resume().catch(()=>{});
    }catch{/* Audio is optional on browsers with restricted playback. */}
  }
  function tone(freq,duration,amount,type='sine',after=0,end=freq,bus=master){
    if(!ctx||closed||!amount)return;
    const at=ctx.currentTime+after, o=ctx.createOscillator(),g=ctx.createGain();
    o.type=type;o.frequency.setValueAtTime(Math.max(20,freq),at);o.frequency.exponentialRampToValueAtTime(Math.max(20,end),at+duration);
    g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(Math.max(.0002,amount),at+.006);
    g.gain.exponentialRampToValueAtTime(.0001,at+duration);
    o.connect(g);g.connect(bus);o.start(at);o.stop(at+duration+.015);
    o.onended=()=>{o.disconnect();g.disconnect()};
  }
  function brush(freq,duration,amount,end,q=1.1,after=0){
    if(!ctx||!noise||closed||!amount)return;const at=ctx.currentTime+after;
    const src=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();
    src.buffer=noise;f.type='bandpass';f.Q.value=q;f.frequency.setValueAtTime(Math.max(40,freq),at);
    f.frequency.exponentialRampToValueAtTime(Math.max(40,end),at+duration);
    g.gain.setValueAtTime(.0001,at);g.gain.linearRampToValueAtTime(amount,at+.014);g.gain.exponentialRampToValueAtTime(.0001,at+duration);
    src.connect(f);f.connect(g);g.connect(master);src.start(at);src.stop(at+duration+.01);
    src.onended=()=>{src.disconnect();f.disconnect();g.disconnect()};
  }
  function fx(type,variant=0,meta=null){
    if(!ctx||muted||closed)return;
    const v=type==='emote'?stickerVolume:effectsVolume;
    if(v<=0.001)return;
    switch(type){
      case 'charge':
        brush(720,.11,.10*v,1480,1.4);
        break;
      case 'chargeReady':
        tone(880,.10,.14*v,'triangle',0,1174);
        tone(1318,.14,.09*v,'sine',.04,1318);
        break;
      case 'dash':
        brush(520,.14,.28*v,2600,1.6);
        tone(240,.11,.11*v,'sine',0,420);
        break;
      case 'swing':
        brush(meta?.feint?1400:860,meta?.feint?.06:.11,(meta?.feint?.14:.24)*v,meta?.feint?900:2750,1.2);
        break;
      case 'miss':
        brush(600,.09,.10*v,290,.9);
        break;
      case 'ult':
        tone(220,.26,.28*v,'triangle',0,660);
        tone(523,.28,.22*v,'sine',.05,1046);
        brush(600,.32,.30*v,3200,1.2);
        break;
      case 'firework':
        tone(520,.16,.20*v,'sine',0,1380);
        brush(1800,.24,.28*v,640,.9,.04);
        tone(1174,.18,.14*v,'triangle',.05,880);
        break;
      case 'pillar':
        tone(640,.12,.22*v,'triangle',0,390);
        tone(1280,.14,.10*v,'sine',.01,960);
        break;
      case 'lotus':
        tone(280,.16,.24*v,'sine',0,660);
        tone(880,.18,.13*v,'triangle',.02,1320);
        brush(1100,.10,.12*v,1900,1.8);
        break;
      case 'thunder':
        tone(960,.14,.28*v,'sawtooth',0,220);
        tone(1760,.16,.20*v,'triangle',.01,620);
        brush(3200,.22,.34*v,640,.9);
        break;
      case 'cyclone':
        brush(540,.22,.20*v,2150,2.2);
        tone(420,.18,.10*v,'sine',0,740);
        break;
      case 'lava':
        tone(110,.26,.34*v,'sawtooth',0,290);
        brush(1400,.28,.32*v,420,.85);
        tone(520,.16,.14*v,'triangle',.04,880);
        break;
      case 'portal':
        tone(520,.14,.20*v,'sine',0,1560);
        tone(1320,.18,.16*v,'triangle',.05,660);
        brush(1900,.14,.16*v,900,2.4);
        break;
      case 'bamboo':
        tone(740,.08,.24*v,'triangle',0,480);
        tone(1180,.07,.16*v,'sine',.01,840);
        brush(2100,.05,.14*v,950,2.6);
        break;
      case 'star':
        [0,4,7,12,16].forEach((n,i)=>tone(659*2**(n/12),.16,.13*v,'sine',i*.035));
        break;
      case 'powerup':
        [0,4,7,12].forEach((n,i)=>tone(523*2**(n/12),.15,.16*v,'triangle',i*.04));
        break;
      case 'shield':
        tone(330,.18,.30*v,'triangle',0,880);
        tone(880,.24,.22*v,'sine',.03,1320);
        brush(2400,.14,.22*v,720,1.5);
        break;
      case 'save':
        tone(440,.14,.24*v,'triangle',0,880);
        tone(880,.22,.22*v,'sine',.04,1320);
        brush(1600,.12,.20*v,2800,1.4);
        break;
      case 'freeze':
        tone(1480,.22,.18*v,'sine',0,740);
        tone(1980,.26,.14*v,'triangle',.04,990);
        brush(3200,.24,.22*v,1100,2.8);
        break;
      case 'buff':
        [0,4,7,12].forEach((n,i)=>tone(440*2**(n/12),.18,.16*v,'sine',i*.055));
        break;
      case 'urgent':
        // Dramatic 10-second final stretch warning gong + tension chord
        tone(146,.32,.34*v,'sine',0,72);
        tone(440,.20,.20*v,'triangle',0,523);
        tone(659,.22,.18*v,'triangle',.07,880);
        tone(880,.26,.16*v,'sine',.14,1046);
        brush(1600,.22,.16*v,2800,1.4);
        break;
      case 'countdown':
        if(variant<=3){
          const hi=variant===1?1318:variant===2?1174:1046;
          tone(hi,.12,.28*v,'triangle',0,hi*1.06);
          tone(hi*1.5,.11,.14*v,'sine',.03,hi*1.5);
          tone(210,.12,.24*v,'sine',0,96);
          brush(2600,.04,.10*v,1300,2.2);
        }else{
          const tickF=760+(10-variant)*34;
          tone(tickF,.06,.18*v,'triangle',0,tickF*.78);
          brush(2100,.028,.08*v,1100,2.4);
        }
        break;
      case 'hit':{
        if(meta?.feint){
          tone(760,.06,.18*v,'triangle',0,460);
          brush(1600,.05,.15*v,600,1.8);
          break;
        }
        const power=meta?.power||0, counter=!!meta?.counter, hasUlt=!!meta?.ult, pass=!!meta?.passCombo;
        const pitch=1+power*.28+(counter?.18:0)+(pass?.12:0);
        brush(2600*pitch,.08+power*.03,(.38+power*.14)*v,740,1.0);
        tone(295*pitch,.09+power*.04,(.22+power*.12)*v,'triangle',0,132);
        if(meta?.ult==='thienloi'){
          brush(4200,.18,.34*v,900,.9);
          tone(1760,.14,.22*v,'sawtooth',0,420);
          tone(140,.22,.34*v,'sine',.02,52);
        }
        if(power>=.65||hasUlt){
          tone(105,.18,.32*v,'sine',0,48);
          tone(587,.16,.16*v,'triangle',.015,440);
        }
        if(counter||pass){
          tone(784,.16,.22*v,'triangle',0,1174);
          tone(1046,.20,.16*v,'sine',.03,1568);
        }
        break;
      }
      case 'catch':
        brush(1500,.055,.32*v,420,1.5);
        tone(660,.10,.20*v,'sine',0,880);
        tone(990,.09,.09*v,'triangle',.02,1100);
        break;
      case 'slip':
        tone(340,.16,.14*v,'sine',0,165);
        break;
      case 'wall':
        tone(420,.065,.16*v,'triangle',0,175);
        brush(1200,.035,.08*v,500,2.2);
        if(meta?.firework){
          brush(2200,.28,.34*v,450,.8);
          tone(180,.22,.28*v,'sine',0,60);
        }
        break;
      case 'drum':
        tone(138,.26,.54*v,'sine',0,54);
        tone(320,.10,.16*v,'triangle',0,145);
        brush(950,.06,.18*v,320,1.5);
        break;
      case 'serve':
        tone(523,.09,.18*v,'triangle');
        tone(784,.21,.22*v,'sine',.11);
        break;
      case 'goal':
        [0,4,7,12,16].forEach((n,i)=>tone(392*2**(n/12),.36,.20*v,i===4?'sine':'triangle',i*.072));
        brush(900,.48,.16*v,1850,.65,.06);
        tone(130,.32,.26*v,'sine',0,62);
        break;
      case 'lastLight':
      case 'overtime':
        for(let n=0;n<3;n++){
          tone(132,.20,.32*v,'sine',n*.17,56);
          tone(528,.08,.10*v,'triangle',n*.17,440);
        }
        break;
      case 'ui':
        tone(560,.04,.09*v,'triangle',0,420);
        break;
      case 'emote':{
        const notes=[[390,325,250],[280,240,95],[185,240,120],[430,550,360],[350,520,670]][variant]||[210,400,175];
        notes.forEach((f,i)=>tone(f,.11,.17*v,variant===2?'triangle':'sine',i*.092,f*.78));
        break;
      }
    }
  }
  function beat(time,intense,rally=0,remaining=90,golden=false,lastLight=false){
    if(!ctx||muted||closed||ctx.state!=='running'||time<nextBeat)return;
    const critical=golden||lastLight||remaining<=5;
    const panic=critical||remaining<=10;
    const hurry=panic||remaining<=20||intense;
    const stepTime=critical?.22:panic?.27:hurry?.34:rally>=6?.45:.56;
    nextBeat=time+stepTime;
    const melodies={
      noel:[2,4,3,1,0,2,4,3],
      dinh:[0,2,4,2,3,2,1,0],
      denlong:[4,2,3,1,2,0,1,3],
      phaohoa:[0,4,3,4,2,4,1,2],
      tramsen:[0,2,3,4,3,2,1,0],
      dinhmay:[0,3,4,2,4,3,1,4],
      nuilua:[0,0,3,2,4,3,2,1],
      bienngoc:[4,3,2,0,2,3,4,2],
      rungtre:[0,2,4,3,1,2,4,0],
      cungtrang:[2,4,3,4,1,2,0,3],
    };
    const urgentMel=[0,2,4,2,3,4,2,4];
    const mel=panic?urgentMel:(melodies[mapId]||melodies.dinh);
    const bases={noel:293.66,denlong:246.94,phaohoa:277.18,tramsen:220,dinhmay:329.63,nuilua:196,bienngoc:261.63,rungtre:293.66,cungtrang:349.23,dinh:261.63};
    const transpose=critical?3:panic?2:hurry?1:0;
    const base=(bases[mapId]||261.63)*2**(transpose/12);
    const f=base*2**(SCALE[mel[note%8]]/12);
    if(panic||note%8!==5){
      const wave=panic?'triangle':['denlong','phaohoa','dinhmay','nuilua','rungtre'].includes(mapId)?'triangle':'sine';
      tone(f,panic?.16:.22,panic?.092:.068,wave,0,f,musicBus);
      if(panic){
        tone(f*2,.11,.045,'triangle',.01,f*2,musicBus);
        if(critical&&note%2===0)tone(f*1.5,.09,.036,'sawtooth',.02,f*1.5,musicBus);
      }else if(['noel','tramsen','bienngoc','cungtrang'].includes(mapId))tone(f*2,.15,.025,'sine',.015,f*2,musicBus);
      else if(['denlong','phaohoa','dinhmay','rungtre'].includes(mapId))tone(f*1.5,.16,.024,'sine',.03,f*1.49,musicBus);
      else tone(f*2.005,.09,.020,'triangle',0,f*2,musicBus);
    }
    // Driving war-drum heartbeat bass during final seconds!
    if(panic?(note%2===0):(note%4===0)){
      const kickF=['dinh','phaohoa','dinhmay','nuilua'].includes(mapId)?92:108;
      tone(kickF,panic?.16:.22,critical?.24:panic?.20:hurry?.16:.11,'sine',0,52,musicBus);
    }
    if(panic){
      // Urgent ticking percussion pulse on off-beats
      if(note%2===1)tone(critical?1180:940,.04,.048,'triangle',0,580,musicBus);
      if(critical&&note%4===2)tone(1480,.05,.038,'sine',0,980,musicBus);
    }else if((hurry||rally>=6)&&note%2===1){
      tone(mapId==='dinh'||mapId==='nuilua'?680:840,.045,.032,'triangle',0,420,musicBus);
    }
    note++;
  }
  return {
    unlock,fx,beat,
    setMuted(v){muted=v;if(master)master.gain.setTargetAtTime(v?0:.68,ctx.currentTime,.015)},
    setLevels(s){
      effectsVolume=volume(s.effects,effectsVolume);
      musicVolume=volume(s.music,musicVolume);
      stickerVolume=volume(s.stickers,stickerVolume);
      if(musicBus)musicBus.gain.setTargetAtTime(musicVolume,ctx.currentTime,.025);
    },
    close(){closed=true;if(ctx)ctx.close().catch(()=>{})}
  };
}
