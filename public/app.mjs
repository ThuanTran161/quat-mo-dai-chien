import {MAPS,ULTS,ARCADE_STAGES} from '/shared/engine.mjs';
import {mountCourt} from './court.mjs';
import {drawPlayer} from './court-art.mjs';
import {openLobby} from './lobby.mjs';

const $=s=>document.querySelector(s),view=$('#view'),dlg=$('#dialog'),content=$('#dialogBody');
const esc=v=>String(v??'').replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k]));
const extractRoomCode=raw=>{const s=String(raw||'').trim();const q=s.match(/[?&]room=([A-Fa-f0-9]{6})\b/i);if(q)return q[1].toUpperCase();const m=s.match(/\b([A-Fa-f0-9]{6})\b/);return m?m[1].toUpperCase():s.toUpperCase();};
const isIosSafari=()=>/iPhone|iPad|iPod/i.test(navigator.userAgent)&&!window.navigator.standalone&&!window.matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches;
function saved(k,d){try{return JSON.parse(localStorage.getItem('qm.'+k))??d;}catch{return d;}}
function save(k,v){try{localStorage.setItem('qm.'+k,JSON.stringify(v));}catch{}}
const icons={
  play:'M8 4l12 8-12 8z',
  people:'M4 20v-2c0-3 3-5 6-5s6 2 6 5v2 M10 4a3.5 3.5 0 1 1 0 7a3.5 3.5 0 0 1 0-7 M16 5c4 0 4 6 0 6 M18 14c2 0 4 2 4 5',
  user:'M12 3a4 4 0 1 1 0 8a4 4 0 0 1 0-8 M4 21c0-9 16-9 16 0',
  coin:'M12 2l8 5v10l-8 5-8-5V7z M12 7v10',
  learn:'M3 5c3-2 6-2 9 0c3-2 6-2 9 0v14c-3-2-6-2-9 0c-3-2-6-2-9 0z M12 5v14',
  star:'M12 2l2.5 7 7.5.3-6 4.6 2 7.1-6-4.4L6 21l2-7.1-6-4.6 7.5-.3z',
  sparkle:'M12 2l2.3 7.7L22 12l-7.7 2.3L12 22l-2.3-7.7L2 12l7.7-2.3z',
  check:'M5 12.5l4.5 4.5L19 7.5',
  trophy:'M8 4h8v5a4 4 0 0 1-8 0V4z M8 6H5a2 2 0 0 0 0 4h3 M16 6h3a2 2 0 0 1 0 4h-3 M12 13v4 M8 20h8'
};
function icon(k,solid=false){return '<svg aria-hidden="true" class="ico'+(solid?' ico-solid':'')+'" viewBox="0 0 24 24"><path d="'+icons[k]+'"/></svg>';}
const info={
  dinh:{name:'Sân đình đêm hội',hint:'Đánh dội trống hai biên để bật lực cực mạnh.'},
  noel:{name:'Đêm Noel',hint:'Sân tuyết rơi thực tế, trượt biên mở góc gôn.'},
  denlong:{name:'Phố đèn lồng',hint:'Mượn gió dọc uốn cong đường đèn lồng.'},
  phaohoa:{name:'Hội Pháo Hoa',hint:'Xuyên vòng lửa kích Đèn Pháo, bật trụ đá.',badge:'MỚI'}
};
const defaultBotCfg=()=>({
  diff:saved('diff','normal'),
  teamSize:1,
  ultType:'batieu',
  doubleBall:false,
  draftBuffs:false,
  ballScale:1,
  targetScore:3
});
let botCfg={...defaultBotCfg(),...saved('botCfg',{})};
let mapId=saved('map','dinh');if(!info[mapId])mapId='dinh';
let profile=saved('profile',{items:[],user:null,equipped:{},inventory:[]}),page='home',room=null,court=null,playing=false,toastTimer,profileLive=false,previewFrame=0;
let activeArcadeStage=null;
const game=$('#game'),accountButton=$('#accountButton');
function toast(s){$('#toast').textContent=s;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').textContent='',3100);}
const portable=document.body.classList.contains('portable');
async function api(path,data){if(portable)throw Error('Đang dùng bản chơi offline.');const res=await fetch('/api/'+path,{method:data===undefined?'GET':'POST',headers:data===undefined?{}:{'Content-Type':'application/json'},body:data===undefined?undefined:JSON.stringify(data),cache:'no-store'});const v=await res.json().catch(()=>({}));if(!res.ok)throw Error(v.error||'Yêu cầu chưa thành công.');return v;}
function setProfile(p){profile=p;profileLive=true;save('profile',p);header();}
function header(){accountButton.innerHTML=icon('user')+esc(profile.user?.name||'Tài khoản');$('#balance').innerHTML='<span class="gold">'+icon('coin')+'</span>'+esc(profile.user?.coins??0)+' xu';document.querySelectorAll('nav [data-page]').forEach(b=>b.classList.toggle('active',b.dataset.page===page));}
function modal(html){content.innerHTML=html;if(!dlg.open)dlg.showModal();}
function closeModal(){if(dlg.open)dlg.close();}
$('.x').onclick=closeModal;dlg.onclick=e=>{if(e.target===dlg&&e.clientX>0){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeModal();}};
function btn(label,act,cl='action',extra=''){return '<button class="'+cl+'" data-act="'+act+'"'+extra+'>'+label+'</button>';}
function ultName(id){return ULTS.find(u=>u.id===id)?.short||'Ba Tiêu';}
function ultDesc(id){return ULTS.find(u=>u.id===id)?.desc||'';}

function home(){
  page='home';header();
  const cleared=Math.min(ARCADE_STAGES.length,Math.max(0,Number(saved('arcadeCleared',0))||0));
  view.innerHTML=`<section class="hero"><div class="hero-art" role="img" aria-label="Lân đỏ múa quạt bên ngôi sao giấy trong tranh khắc lễ hội"></div><div class="hero-copy"><span class="mode-tag">${icon('sparkle',true)} ĐỐI KHÁNG 1v1 · 2v2 · LOẠN ĐẤU</span><h1>QUẠT MO<span>ĐẠI CHIẾN</span></h1><p>Đón đèn, bỏ nhỏ, tích Khí Thế tung Tuyệt Chiêu Ngũ Hành.<br>Chinh phục 4 sân hội và ải Trùm Thần Gió.</p><div class="action-row">${btn(icon('play')+' Đấu máy','bot','action red')}${btn(icon('trophy')+' Thử thách'+(cleared>=ARCADE_STAGES.length?' ★':''),'arcade','action amber')}${btn(icon('people')+' Đấu bạn bè','friends')}</div></div></section>
  <div class="section-heading"><span class="motif">${icon('sparkle',true)}</span><h2>Chọn sân đấu</h2><span class="rule"></span>${btn(icon('learn')+' Học chiêu','tutorial','link')}</div><div class="map-grid">${['dinh','noel','denlong','phaohoa'].map(id=>'<button class="map '+(id===mapId?'sel':'')+'" data-map="'+id+'" aria-pressed="'+(id===mapId)+'">'+(info[id].badge?'<span class="map-badge">'+info[id].badge+'</span>':'')+'<span class="mark">'+icon('check')+'</span><div class="map-art" style="background-image:url(/map-'+id+'.jpg)"></div><div class="map-text"><span class="map-title">'+info[id].name+'</span><small>'+info[id].hint+'</small></div></button>').join('')}</div>`;
}
function costume(ids={}){return Object.fromEntries(Object.entries(ids).map(([s,i])=>[s,profile.items?.find(t=>t.id===i)?.color]).filter(([,v])=>v));}
function unmount(){court?.();court=null;playing=false;document.body.classList.remove('playing');}
let syncing=null;
function syncPractice(){
  if(syncing||portable||!profileLive||!profile.user)return syncing;
  const owner=profile.user.id;
  syncing=(async()=>{for(const r of saved('botHistory',[]).filter(m=>m.owner===owner&&!m.synced&&m.localId)){
    if(profile.user?.id!==owner)return;
    await api('practice',r);
    const current=saved('botHistory',[]);const record=current.find(m=>m.localId===r.localId);
    if(record){record.synced=true;save('botHistory',current);}
  }})().catch(()=>{}).finally(()=>{syncing=null;});
  return syncing;
}
function recordPractice(r){
  if(r.mode!=='bot')return;
  const bytes=crypto.getRandomValues(new Uint8Array(16)),hex=Array.from(bytes,v=>v.toString(16).padStart(2,'0')).join('');
  const localId=[hex.slice(0,8),hex.slice(8,12),hex.slice(12,16),hex.slice(16,20),hex.slice(20)].join('-');
  const data=saved('botHistory',[]);data.unshift({...r,localId,owner:profile.user?.id||null,playedAt:new Date().toISOString()});save('botHistory',data.slice(0,100));syncPractice();
}
window.addEventListener('online',()=>{if(!portable)api('me').then(p=>{setProfile(p);syncPractice();}).catch(()=>{});});

function launch(mode,opts={}){
  closeModal();unmount();playing=true;document.body.classList.add('playing');
  const arcadeIdx=Number.isInteger(opts.arcadeStage)?opts.arcadeStage:null;
  activeArcadeStage=arcadeIdx;
  court=mountCourt(game,{mode,mapId:opts.mapId||mapId,outfit:costume(profile.equipped),...opts,onRecord:recordPractice,
    onExit:()=>{unmount();activeArcadeStage=null;if(mode==='online')depart();else home();},
    onFinish:r=>{
      unmount();
      if(mode==='online'&&room?.room)roomView(room.room,room.seat);else home();
      const team=(opts.side??0)%2;
      const won=r.winner===team;
      const st=r.stats?`<div class="stat-chips"><span class="stat-chip">Chuỗi dài nhất: ${r.stats.maxRally||0}</span><span class="stat-chip">Đón gọn: ${r.stats.catches?.[team]||0}</span><span class="stat-chip">Quạt mạnh: ${r.stats.powerHits?.[team]||0}</span><span class="stat-chip">Tuyệt chiêu: ${r.stats.ults?.[team]||0}</span>${r.stats.feints?.[team]?`<span class="stat-chip">Bỏ nhỏ: ${r.stats.feints[team]}</span>`:''}${r.stats.maxSpeed?`<span class="stat-chip">Tốc độ đỉnh: ${r.stats.maxSpeed}</span>`:''}</div>`:'';
      if(arcadeIdx!==null){
        const stage=ARCADE_STAGES[arcadeIdx];
        if(won){
          const prev=Number(saved('arcadeCleared',0))||0;
          if(arcadeIdx+1>prev)save('arcadeCleared',arcadeIdx+1);
        }
        const nextStage=won&&arcadeIdx+1<ARCADE_STAGES.length?ARCADE_STAGES[arcadeIdx+1]:null;
        const champ=won&&arcadeIdx===ARCADE_STAGES.length-1;
        const heading=champ?'Vô địch Hội Quạt Mo!':won?'Vượt ải '+stage.stage+'/4!':'Chưa qua ải '+stage.stage+'!';
        const sub=champ?'Bạn đã đánh bại Trùm Thần Gió trên sân Hội Pháo Hoa!':won?'Đã hạ '+stage.name+' tại '+info[r.mapId].name+'.':stage.name+' vẫn đang giữ đài tại '+info[r.mapId].name+'.';
        const actions=nextStage
          ?btn('Ải '+(nextStage.stage)+': '+nextStage.name,'arcadenext','action red',' data-stage="'+(arcadeIdx+1)+'"')+btn('Bảng ải','arcade','smallbtn')
          :btn(champ?'Đấu lại từ đầu':'Thử lại ải '+stage.stage,'arcadenext','action red',' data-stage="'+(champ?0:arcadeIdx)+'"')+btn('Bảng ải','arcade','smallbtn');
        modal('<h2>'+heading+'</h2><p class="score">'+r.score.join(' — ')+'</p><p>'+esc(sub)+'</p>'+st+'<div class="row">'+actions+'</div>');
        return;
      }
      modal('<h2>'+(won?'Thắng hội!':'Hẹn trận phục thù!')+'</h2><p class="score">'+r.score.join(' — ')+'</p><p>'+esc(info[r.mapId].name)+(r.teamSize===2?' · Đấu 2v2':'')+'</p>'+st+'<div class="row">'+btn('Phục thù',mode==='online'?'again':'botagain','action red')+btn(mode==='online'?'Về phòng':'Chọn sân','close','smallbtn')+'</div>');
    }});
}

function launchBotFromCfg(){
  const botUlt=ULTS[(ULTS.findIndex(u=>u.id===botCfg.ultType)+1)%ULTS.length].id;
  launch('bot',{
    mapId,
    difficulty:botCfg.diff,
    teamSize:botCfg.teamSize===2?2:1,
    ultType:botCfg.ultType,
    botUlt,
    modifiers:{
      doubleBall:!!botCfg.doubleBall,
      draftBuffs:!!botCfg.draftBuffs,
      ballScale:Number(botCfg.ballScale)||1,
      targetScore:Number(botCfg.targetScore)===5?5:3,
    }
  });
}

function launchArcade(idx){
  const stage=ARCADE_STAGES[idx]||ARCADE_STAGES[0];
  mapId=stage.mapId;save('map',mapId);
  launch('bot',{
    mapId:stage.mapId,
    difficulty:stage.difficulty,
    teamSize:1,
    ultType:botCfg.ultType||'batieu',
    botUlt:stage.ult,
    arcadeStage:idx,
    names:['Bạn','Ải '+stage.stage+' · '+stage.name],
    modifiers:{doubleBall:false,draftBuffs:idx>=2,ballScale:1,targetScore:3},
    nextLabel:'Xem kết quả ải'
  });
}

function chooseBot(){
  const hasMods=botCfg.doubleBall||botCfg.draftBuffs||Number(botCfg.ballScale)!==1||Number(botCfg.targetScore)===5;
  modal(`<h2>Đấu với máy</h2>
    <p>${esc(info[mapId].name)} · 90 giây · Tích Khí Thế tung Tuyệt Chiêu</p>
    <div class="two-col">
      <label>Thể thức<select id="botTeam"><option value="1">1 vs 1 · Đấu đơn</option><option value="2">2 vs 2 · Đôi Bạn</option></select></label>
      <label>Đối thủ<select id="botdiff"><option value="easy">Lân Con · Dễ</option><option value="normal">Lân Hội · Vừa</option><option value="hard">Ông Địa · Khó</option><option value="boss">Thần Gió · Trùm</option></select></label>
    </div>
    <label>Tuyệt chiêu (Phím Q)<select id="botUlt">${ULTS.map(u=>`<option value="${u.id}">${esc(u.name)}</option>`).join('')}</select></label>
    <div class="ult-hint" id="botUltHint">${esc(ultDesc(botCfg.ultType))}</div>
    <details class="mod-box" ${hasMods?'open':''}>
      <summary>Loạn đấu biến số ${hasMods?'(Đang bật)':''}</summary>
      <div class="mod-grid">
        <label class="mod-check"><input type="checkbox" id="modDouble"> Song Đèn (2 bóng)</label>
        <label class="mod-check"><input type="checkbox" id="modDraft"> Đột biến sau bàn</label>
        <label>Cỡ Đèn<select id="modScale"><option value="1">Chuẩn</option><option value="1.55">Khổng Lồ</option><option value="0.68">Tí Hon</option></select></label>
        <label>Bàn thắng<select id="modScore"><option value="3">3 bàn</option><option value="5">5 bàn</option></select></label>
      </div>
    </details>
    <div class="row">${btn('Vào sân','botstart','action red')}${btn('Học động tác','tutorial','smallbtn')}</div>`);
  $('#botTeam').value=String(botCfg.teamSize===2?2:1);
  $('#botdiff').value=botCfg.diff||'normal';
  $('#botUlt').value=botCfg.ultType||'batieu';
  $('#modDouble').checked=!!botCfg.doubleBall;
  $('#modDraft').checked=!!botCfg.draftBuffs;
  $('#modScale').value=String(botCfg.ballScale||1);
  $('#modScore').value=String(botCfg.targetScore||3);
  $('#botUlt').onchange=e=>{$('#botUltHint').textContent=ultDesc(e.target.value);};
}

function arcadeModal(){
  const cleared=Math.min(ARCADE_STAGES.length,Math.max(0,Number(saved('arcadeCleared',0))||0));
  const nextIdx=Math.min(cleared,ARCADE_STAGES.length-1);
  modal(`<h2>Thử Thách Liên Hoàn</h2>
    <p>Chinh phục 4 cao thủ liên tiếp qua 4 sân hội. Từ Ải 3 sẽ mở thẻ Đột Biến sau bàn!</p>
    <label>Tuyệt chiêu của bạn (Phím Q)<select id="arcadeUlt">${ULTS.map(u=>`<option value="${u.id}">${esc(u.name)}</option>`).join('')}</select></label>
    <div class="ult-hint" id="arcadeUltHint">${esc(ultDesc(botCfg.ultType))}</div>
    <div class="arcade-list">${ARCADE_STAGES.map((s,i)=>{
      const done=i<cleared, unlocked=i<=cleared, isNext=i===nextIdx;
      const cls=done?'done':isNext?'next':'locked';
      const pill=done?'Đã vượt':isNext?'Cửa kế':'Chưa mở';
      return `<div class="arcade-stage ${cls}"><div><strong>Ải ${s.stage} · ${esc(s.name)}</strong><small>${esc(info[s.mapId].name)} · ${esc(s.subtitle)}</small></div><div class="row"><span class="arcade-pill">${pill}</span>${unlocked?btn('Đấu','arcadestart','smallbtn',' data-stage="'+i+'"'):''}</div></div>`;
    }).join('')}</div>
    <div class="row">${btn(cleared>=ARCADE_STAGES.length?'Đấu lại Trùm Thần Gió':'Tiếp tục Ải '+(nextIdx+1),'arcadestart','action red',' data-stage="'+nextIdx+'"')}${btn('Đóng','close','smallbtn')}</div>`);
  $('#arcadeUlt').value=botCfg.ultType||'batieu';
  $('#arcadeUlt').onchange=e=>{botCfg.ultType=e.target.value;save('botCfg',botCfg);$('#arcadeUltHint').textContent=ultDesc(e.target.value);};
}

function account(kind='default'){
  if(kind==='default'&&profile.user&&!profile.user.guest){modal('<h2>'+esc(profile.user.name)+'</h2><p>@'+esc(profile.user.username)+' · Cấp '+profile.user.level+' · '+profile.user.xp+' XP</p>'+btn('Đăng xuất','logout','smallbtn'));return;}
  const login=kind==='login';modal('<h2>'+(login?'Đăng nhập':'Tài khoản người chơi')+'</h2><p>'+(login?'Mở lại tủ đồ và lịch sử đấu của bạn.':'Lưu trang phục, xu và các trận online khi đổi thiết bị.')+'</p><form id="authForm">'+(login?'':'<label>Biệt danh<input name="name" maxlength="24" required value="'+esc(profile.user?.name||saved('name',''))+'"></label>')+'<label>Tên tài khoản<input name="username" autocomplete="username" required pattern="[A-Za-z0-9_]{3,24}" maxlength="24"></label><label>Mật khẩu<input name="password" type="password" autocomplete="'+(login?'current-password':'new-password')+'" minlength="8" maxlength="128" required></label><div class="err" role="alert"></div><div class="row"><button class="action red">'+(login?'Đăng nhập':'Tạo tài khoản')+'</button>'+btn(login?'Tạo tài khoản':'Đã có tài khoản?','authswitch','link').replace('<button ','<button type="button" ')+'</div></form>');
  $('#authForm').onsubmit=async e=>{e.preventDefault();const form=e.target,b=Object.fromEntries(new FormData(form));const submit=form.querySelector('[type=submit]')||form.querySelector('.action');submit.disabled=true;try{
    if(!login&&!profile.user)setProfile(await api('guest',{name:b.name}));setProfile(await api(login?'login':'register',b));save('name',profile.user.name);closeModal();if(page==='closet')closet();if(page==='history')historyPage();toast('Chào '+profile.user.name+'!');
  }catch(e){form.querySelector('.err').textContent=e.message;}finally{submit.disabled=false;}};
  content.querySelector('[data-act="authswitch"]').onclick=e=>{e.stopPropagation();account(login?'register':'login');};
}
function friends(invite=''){
  const cleanInvite=invite?extractRoomCode(invite):'';
  const iosBanner=cleanInvite&&isIosSafari()?`<div class="pwa-tip"><strong>Đang mở bằng Safari?</strong>iPhone luôn mở link mời bằng Safari. Nếu đã thêm <b>App Quạt Mo</b> ra màn hình chính, hãy chép mã <b>${esc(cleanInvite)}</b> rồi mở App → <b>Đấu bạn bè</b> → <b>Dán mã</b> để chơi toàn màn hình!<br><button type="button" class="smallbtn" id="copyInviteCode">Chép mã ${esc(cleanInvite)}</button></div>`:'';
  modal(`<h2>Đấu với bạn bè</h2>${iosBanner}<p>Nhập hoặc dán <b>mã phòng</b> (hoặc link mời) để vào sân 1v1 / 2v2, hoặc để trống để tạo phòng mới.</p><form id="roomForm">${profile.user?'':'<label>Biệt danh<input name="name" required maxlength="24" autocomplete="nickname" value="'+esc(saved('name',''))+'"></label>'}<label>Mã phòng để tham gia<div class="row"><input name="code" placeholder="Dán mã 6 ký tự hoặc link mời" value="${esc(cleanInvite)}" autocomplete="off" style="text-transform:uppercase"><button type="button" class="smallbtn" id="pasteCode">Dán mã</button></div></label><div class="err"></div><button class="action teal" id="roomSubmit">${cleanInvite?'Vào phòng '+esc(cleanInvite):'Tạo phòng'}</button></form>`);
  const f=$('#roomForm');
  const syncCode=()=>{const raw=f.elements.code.value,c=extractRoomCode(raw);if(c!==raw&&/^[A-F0-9]{6}$/.test(c))f.elements.code.value=c;const cur=f.elements.code.value.trim().toUpperCase();$('#roomSubmit').textContent=cur?'Vào phòng '+cur:'Tạo phòng';};
  f.elements.code.oninput=syncCode;
  $('#copyInviteCode')?.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(cleanInvite);toast('Đã chép mã '+cleanInvite+'! Mở App Quạt Mo → Đấu bạn bè → Dán mã.');}catch{toast('Hãy nhớ mã: '+cleanInvite);}});
  $('#pasteCode').onclick=async()=>{try{const txt=await navigator.clipboard.readText();const c=extractRoomCode(txt);if(!c){toast('Không thấy mã phòng trong bộ nhớ tạm.');return;}f.elements.code.value=c;syncCode();toast('Đã dán mã '+c);}catch{f.elements.code.focus();toast('Hãy giữ vào ô mã phòng rồi chọn Dán.');}};
  f.onsubmit=async e=>{e.preventDefault();$('#roomSubmit').disabled=true;try{
    if(!profileLive)setProfile(await api('me'));if(!profile.user)setProfile(await api('guest',{name:f.elements.name?.value||saved('name','Tay quạt')}));
    save('name',profile.user.name);const code=extractRoomCode(f.elements.code.value);if(code&&!/^[A-F0-9]{6}$/.test(code))throw Error('Mã phòng gồm 6 ký tự (ví dụ: A4F9C2).');const r=await api(code?'rooms/'+code+'/join':'rooms',{mapId});closeModal();connectRoom(r.code);
  }catch(e){f.querySelector('.err').textContent=e.message;$('#roomSubmit').disabled=false;}};
}
function connectRoom(code){
  sessionStorage.setItem('qm.room',code);
  if(room)room.close();page='room';header();view.innerHTML='<div class="panel">Đang mở phòng '+esc(code)+'…</div>';window.history.replaceState(null,'','/?room='+code);
  room=openLobby({code,onError:toast,onClosed:()=>{room=null;unmount();window.history.replaceState(null,'','/');home();toast('Phòng đã đóng.');},
    update:(r,i)=>{if(!playing)roomView(r,i);},
    onStart:(state,side,r,network)=>{
      if(playing)return;
      launch('online',{
        initialState:state,
        mapId:state.mapId,
        teamSize:r?.teamSize||state.teamSize||1,
        side,
        network,
        names:r?.players.map(x=>x.name),
        outfits:r?.players.map(p=>costume(p.equipped))
      });
    },
    onEnd:()=>{api('me').then(setProfile).catch(()=>{});}});
}
function depart(){sessionStorage.removeItem('qm.room');if(room){room.close();room=null;api('rooms/leave',{}).catch(()=>{});}window.history.replaceState(null,'','/');home();}
function roomView(r,seat){
  page='room';header();
  const draft=$('#say')?.value||'',focus=document.activeElement?.id==='say';
  const me=r.players[seat];const host=seat===0;
  const maxSeats=r.teamSize===2?4:2;
  const mods=r.modifiers||{doubleBall:false,draftBuffs:false,ballScale:1,targetScore:3};
  const canEdit=host&&r.phase==='lobby';
  const emptyCount=Math.max(0,maxSeats-r.players.length);
  view.innerHTML=`<div class="page-head"><h1>Phòng đấu bạn bè (${r.teamSize===2?'2 vs 2':'1 vs 1'})</h1>${btn('Rời phòng','depart','smallbtn')}</div>
  <div class="room-grid">
    <section class="panel">
      <h2>Mời bạn vào sân</h2>
      <div class="room-code">${esc(r.code)}</div>
      <img class="qr" src="/api/qr?room=${esc(r.code)}" alt="Mã QR tham gia phòng">
      <div class="row">${btn('Sao chép mã phòng','copycode','action teal')}${btn('Sao chép link mời','copy','smallbtn')}</div>
      <p class="room-tip">Chơi bằng <b>App iPhone</b>? Gửi <b>Mã phòng</b> cho bạn dán thẳng vào App (không bị mở Safari).</p>
    </section>
    <section class="panel">
      <h2>Ghế đấu (${r.players.length}/${maxSeats})</h2>
      <div class="seats">
        ${r.players.map((p,i)=>'<div class="seat"><div>'+(r.teamSize===2?'<span class="team-pill t'+(i%2)+'">'+(i%2===0?'Đội Đỏ':'Đội Lam')+'</span>':'')+'<strong>'+esc(p.name)+(i===seat?' · Bạn':'')+'</strong> <small>· '+esc(ultName(p.ultType))+'</small></div><span>'+(p.connected?(p.ready?'Sẵn sàng':'Trong phòng'):'Mất kết nối')+'</span></div>').join('')}
        ${Array.from({length:emptyCount},(_,k)=>'<div class="seat muted">Đang chờ người chơi '+(r.players.length+k+1)+'…</div>').join('')}
      </div>
      <div class="two-col">
        <label>Sân đấu<select id="roomMap" ${!canEdit?'disabled':''}>${MAPS.map(m=>'<option value="'+m.id+'" '+(m.id===r.mapId?'selected':'')+'>'+m.name+'</option>').join('')}</select></label>
        <label>Thể thức<select id="roomTeam" ${!canEdit?'disabled':''}><option value="1" ${r.teamSize!==2?'selected':''} ${r.players.length>2?'disabled':''}>1 vs 1</option><option value="2" ${r.teamSize===2?'selected':''}>2 vs 2 Đôi Bạn</option></select></label>
      </div>
      <label>Tuyệt chiêu của bạn (Phím Q)<select id="roomUlt">${ULTS.map(u=>'<option value="'+u.id+'" '+(u.id===(me?.ultType||'batieu')?'selected':'')+'>'+esc(u.name)+' — '+esc(u.desc)+'</option>').join('')}</select></label>
      <details class="mod-box" ${mods.doubleBall||mods.draftBuffs||mods.ballScale!==1||mods.targetScore===5?'open':''}>
        <summary>Biến số Loạn Đấu ${!canEdit?'(Chủ phòng chỉnh)':''}</summary>
        <div class="mod-grid">
          <label class="mod-check"><input type="checkbox" id="rmDouble" ${mods.doubleBall?'checked':''} ${!canEdit?'disabled':''}> Song Đèn</label>
          <label class="mod-check"><input type="checkbox" id="rmDraft" ${mods.draftBuffs?'checked':''} ${!canEdit?'disabled':''}> Đột biến sau bàn</label>
          <label>Cỡ Đèn<select id="rmScale" ${!canEdit?'disabled':''}><option value="1" ${mods.ballScale===1?'selected':''}>Chuẩn</option><option value="1.55" ${mods.ballScale===1.55?'selected':''}>Khổng Lồ</option><option value="0.68" ${mods.ballScale===0.68?'selected':''}>Tí Hon</option></select></label>
          <label>Bàn thắng<select id="rmScore" ${!canEdit?'disabled':''}><option value="3" ${mods.targetScore!==5?'selected':''}>3 bàn</option><option value="5" ${mods.targetScore===5?'selected':''}>5 bàn</option></select></label>
        </div>
      </details>
      ${btn(me?.ready?'Hủy sẵn sàng':r.phase==='finished'?'Phục thù':'Sẵn sàng','ready','action teal')}
      <div class="messages">${r.messages.map(m=>'<div class="msg"><b>'+esc(m.name)+'</b> '+esc(m.text)+'</div>').join('')}</div>
      <form id="chat" class="row"><input id="say" maxlength="160" aria-label="Tin nhắn" placeholder="Nhắn bạn cùng phòng…" required><button class="smallbtn">Gửi</button></form>
    </section>
  </div>`;
  const sendConfig=()=>room?.send({
    type:'config',
    teamSize:Number($('#roomTeam').value)===2?2:1,
    modifiers:{
      doubleBall:$('#rmDouble').checked,
      draftBuffs:$('#rmDraft').checked,
      ballScale:Number($('#rmScale').value)||1,
      targetScore:Number($('#rmScore').value)===5?5:3,
    }
  });
  $('#roomMap').onchange=e=>room?.send({type:'map',mapId:e.target.value});
  $('#roomTeam').onchange=sendConfig;
  $('#rmDouble').onchange=sendConfig;
  $('#rmDraft').onchange=sendConfig;
  $('#rmScale').onchange=sendConfig;
  $('#rmScore').onchange=sendConfig;
  $('#roomUlt').onchange=e=>room?.send({type:'ult',ultType:e.target.value});
  $('#say').value=draft;if(focus)$('#say').focus();
  $('#chat').onsubmit=e=>{e.preventDefault();const val=$('#say').value.trim();if(val)room?.send({type:'chat',text:val});$('#say').value='';};
}

function closet(preview){
  page='closet';header();const p=profile,items=p.items||[],loadout=costume(p.equipped);if(preview)loadout[preview.slot]=preview.color;
  view.innerHTML='<div class="page-head"><h1>Tủ đồ ngày hội</h1><span>Cấp '+(p.user?.level||1)+' · '+(p.user?.xp||0)+' XP</span></div><div class="closet-layout"><section class="panel"><h2>'+esc(preview?.name||p.user?.name||'Tay quạt')+'</h2><canvas class="preview" width="420" height="270"></canvas><p class="muted">'+(preview?'Đang thử '+esc(preview.name):'Trang phục đang mặc')+'</p><small>Cấp 2 tặng quạt Kim ngân · Cấp 3 tặng áo Cánh đào · Cấp 4 tặng quạt Phong Thần.</small></section><section class="panel"><h2>Trang phục & quạt</h2><div class="grid-items">'+items.map(it=>{const equipped=p.equipped[it.slot]===it.id,owned=p.inventory.includes(it.id),locked=it.level>(p.user?.level||1);return '<article class="item"><strong><i class="swatch" style="background:'+it.color+'"></i>'+esc(it.name)+'</strong><small>'+(equipped?'Đang trang bị':owned?'Đã sở hữu':locked?'Quà cấp '+it.level:it.price+' xu')+'</small><div class="row"><button class="link" data-try="'+it.id+'">Thử</button>'+(!equipped&&!locked?'<button class="smallbtn" data-item="'+it.id+'">'+(owned?'Trang bị':'Đổi xu')+'</button>':'')+'</div></article>';}).join('')+'</div>'+(!items.length?'<p>Kết nối máy chủ để tải tủ đồ.</p>':'')+'</section></div>';
  const c=$('.preview').getContext('2d');cancelAnimationFrame(previewFrame);function draw(t){if(page!=='closet'||!c.canvas.isConnected)return;c.clearRect(0,0,420,270);c.save();c.translate(207,185);c.scale(3.35,3.35);drawPlayer(c,{x:0,y:0,aimX:1,aimY:-.16,charge:.2+.19*Math.sin(t/500),holding:false,swing:0,cooldown:0},{dx:0,dy:0},t/1000,0,loadout,0);c.restore();previewFrame=requestAnimationFrame(draw);}draw(performance.now());
}
async function historyPage(){page='history';header();view.innerHTML='<div class="page-head"><h1>Sổ đấu</h1></div><div class="panel history" id="rows">Đang mở sổ…</div>';
  let online=[],err='';try{if(profile.user)online=(await api('history')).matches;}catch{err='Lịch sử online chưa đồng bộ.';}
  if(page!=='history')return;const ids=new Set(online.map(m=>m.id));const rows=[...online.map(m=>({...m,label:m.opponent,kind:m.mode==='bot'?'Đấu máy':'Đấu bạn',score:[m.scored,m.against]})),...saved('botHistory',[]).filter(m=>!ids.has(m.localId)&&(!m.owner||m.owner===profile.user?.id)).map(m=>({...m,label:m.teamSize===2?'Đội Máy 2v2':'Máy',kind:'Đấu máy',won:m.winner===0}))].sort((a,b)=>b.playedAt.localeCompare(a.playedAt));
  $('#rows').innerHTML=(err?'<p>'+err+'</p>':'')+(rows.length?rows.map(m=>'<div class="entry"><div><b>'+(m.won?'Thắng':'Thua')+' · '+esc(m.label)+'</b><br><small>'+esc(info[m.mapId]?.name)+' · '+m.kind+' · '+new Date(m.playedAt).toLocaleDateString('vi-VN')+(m.reason==='forfeit'?' · Rời trận':'')+'</small></div><div class="score">'+m.score.join(' – ')+'</div></div>').join(''):'<p>Chưa có trận hoàn tất. Chọn sân rồi thử ván đầu tiên.</p>'+btn('Chọn sân','home','smallbtn'));
}
document.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b||playing)return;
  try{if(b.dataset.page){if(room&&page==='room'){toast('Hãy rời phòng trước khi chuyển mục.');return;}({home,closet,history:historyPage}[b.dataset.page])();return;}
    if(b.dataset.map){mapId=b.dataset.map;save('map',mapId);home();$('.map[data-map="'+mapId+'"]').focus({preventScroll:true});return;}
    if(b.dataset.try){closet(profile.items.find(i=>i.id===b.dataset.try));return;}
    if(b.dataset.item){b.disabled=true;const old=profile;if(!profile.user)setProfile(await api('guest',{name:saved('name','Tay quạt')}));const id=b.dataset.item;setProfile(await api('shop/'+(profile.inventory.includes(id)?'equip':'buy'),{itemId:id}));closet();toast(old.inventory.includes(id)?'Đã trang bị.':'Đã thêm vào tủ đồ.');return;}
    switch(b.dataset.act){
      case 'home':home();break; case 'close':closeModal();break;
      case 'account':if(room){toast('Rời phòng để quản lý tài khoản.');break;}account();break;
      case 'logout':setProfile(await api('logout',{}));closeModal();home();break;
      case 'bot':chooseBot();break;
      case 'botstart':
        botCfg={
          diff:$('#botdiff').value,
          teamSize:Number($('#botTeam').value)===2?2:1,
          ultType:$('#botUlt').value,
          doubleBall:$('#modDouble').checked,
          draftBuffs:$('#modDraft').checked,
          ballScale:Number($('#modScale').value)||1,
          targetScore:Number($('#modScore').value)===5?5:3,
        };
        save('diff',botCfg.diff);save('botCfg',botCfg);
        launchBotFromCfg();break;
      case 'botagain':launchBotFromCfg();break;
      case 'arcade':arcadeModal();break;
      case 'arcadestart':
      case 'arcadenext':{
        const idx=Math.max(0,Math.min(ARCADE_STAGES.length-1,Number(b.dataset.stage)||0));
        launchArcade(idx);break;
      }
      case 'tutorial':launch('tutorial');break; case 'friends':friends();break;
      case 'depart':depart();break; case 'ready':room?.send({type:'ready',ready:!room.room.players[room.seat]?.ready});break;
      case 'again':closeModal();room?.send({type:'rematch'});break;
      case 'copycode':{try{await navigator.clipboard.writeText(room.code);toast('Đã chép mã phòng '+room.code+' — gửi cho bạn dán vào App!');}catch{modal('<h2>Mã phòng</h2><input id="invite" readonly value="'+esc(room.code)+'">');$('#invite').select();}break;}
      case 'copy':{const {link}=await api('invite?room='+room.code);try{await navigator.clipboard.writeText(link);toast('Đã chép link mời.');}catch{modal('<h2>Link mời bạn</h2><input id="invite" readonly value="'+esc(link)+'">');$('#invite').select();}break;}
    }
  }catch(err){b.disabled=false;toast(err.message);}
});
home();
const invited=new URLSearchParams(location.search).get('room');
async function enter(){
  try{setProfile(await api('me'));syncPractice();if(page==='closet')closet();}catch{}
  if(portable||!invited||!/^[0-9a-f]{6}$/i.test(invited))return;
  if(profileLive&&profile.user&&sessionStorage.getItem('qm.room')===invited){
    try{await api('rooms/'+invited+'/join',{});connectRoom(invited);return;}catch{sessionStorage.removeItem('qm.room');}
  }
  friends(invited);
}
enter();
if(!portable&&'serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>{});
