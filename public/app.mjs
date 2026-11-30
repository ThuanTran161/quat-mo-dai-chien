import {MAPS,ULTS,STORY_CHAPTERS} from '/shared/engine.mjs';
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
  phaohoa:{name:'Hội Pháo Hoa',hint:'Xuyên vòng lửa kích Đèn Pháo, bật trụ đá.'},
  tramsen:{name:'Đầm Sen Trăng Vàng',hint:'Hai lá sen đàn hồi bật nảy đèn tăng tốc đầy bất ngờ.'},
  dinhmay:{name:'Đỉnh Mây Thần Gió',hint:'Hai mắt lốc xoáy tầng mây bẻ cong quỹ đạo đèn.'},
  nuilua:{name:'Núi Lửa Rồng Thiêng',hint:'Hai mạch dung nham phun trào đốt cháy và tăng tốc đèn.'},
  bienngoc:{name:'Biển Ngọc Thủy Cung',hint:'Thủy triều đẩy nhẹ kèm 2 Ngọc Trai dịch chuyển xuyên sân.'},
  rungtre:{name:'Rừng Tre Kiếm Đạo',hint:'Hai cọc tre đàn hồi trượt dọc đổi góc sút biến ảo.'},
  cungtrang:{name:'Cung Trăng Đêm Rằm',hint:'Trọng lực Trăng Rằm uốn cong đèn cùng Sao Băng nạp Khí.'},
  hoangthanh:{name:'Hoàng Thành Đèn Lồng',hint:'Hai cổng Long Môn son vàng tăng tốc rực lửa & cộng Khí.',badge:'MỚI'},
  rungdao:{name:'Rừng Hoa Anh Đào',hint:'Gió xuân anh đào cùng 3 đóa hoa đàn hồi bật góc biến ảo.',badge:'MỚI'},
  thapset:{name:'Tháp Sét Lôi Đình',hint:'Hai trụ Lôi Đình nảy cực mạnh & tích điện Thiên Lôi!',badge:'MỚI'},
  samac:{name:'Ốc Đảo Kim Tự Tháp',hint:'Hai xoáy cát đảo chiều liên tục uốn cong quỹ đạo đèn.',badge:'MỚI'},
  thienha:{name:'Bầu Trời Ngân Hà',hint:'Song Cổng Sao dịch chuyển tức thời kèm tăng tốc vũ trụ!',badge:'MỚI'}
};
const MAP_ORDER=['dinh','noel','denlong','phaohoa','tramsen','dinhmay','nuilua','bienngoc','rungtre','cungtrang','hoangthanh','rungdao','thapset','samac','thienha'];
const SLOT_TABS=[['all','Tất cả'],['collab','Hợp Tác ♥'],['supreme','Chí Tôn ♛'],['mythic','Tuyệt sắc ✦'],['coat','Trang phục'],['fan','Quạt'],['hat','Mũ & Đầu'],['aura','Hào quang']];
const RARITY_LABEL={basic:'Cơ bản',fine:'Tinh xảo',epic:'Sử thi',legend:'Truyền thuyết',mythic:'Tuyệt sắc ✦',collab:'Hợp Tác ♥',supreme:'Chí Tôn ♛'};
const DEFAULT_QUESTS=[
  {id:'win2',title:'Thắng 2 trận bất kỳ',target:2,coins:60,xp:30},
  {id:'rally6',title:'Đạt chuỗi chạm (rally) từ 6+',target:1,coins:50,xp:25},
  {id:'ult2',title:'Tung Tuyệt Chiêu 2 lần',target:2,coins:50,xp:25}
];
const SKIN_FALLBACK={
  'supreme-thien-de':{style:'supreme_emperor',color:'#1c1428',accent:'#ffd95e'},
  'supreme-lac-long':{style:'supreme_laclong',color:'#0f4c5c',accent:'#5ef2ff'},
  'supreme-au-co':{style:'supreme_auco',color:'#8f1d2c',accent:'#ffd966'},
  'supreme-tinh-ha':{style:'supreme_cosmos',color:'#141236',accent:'#96f2ff'},
  'supreme-vo-cuc':{style:'supreme_voidgold',color:'#121018',accent:'#ffb830'},
  'collab-bubu':{style:'collab_bubu',color:'#ffffff',accent:'#ffb3bf'},
  'collab-dudu':{style:'collab_dudu',color:'#c99370',accent:'#f7b964'},
  lac:{style:'hoi',color:'#bf5538',accent:'#f7d07a'},
  ngoc:{style:'ngoc',color:'#238f84',accent:'#b7f2e4'},
  may:{style:'may',color:'#6f569c',accent:'#e4d2ff'},
  'ao-phao-hoa':{style:'phaohoa',color:'#b32f53',accent:'#ffd56b'},
  'kiem-khach':{style:'kiem',color:'#2d4059',accent:'#d9534f'},
  'giap-rong':{style:'rong',color:'#c98c24',accent:'#c9332b'},
  'ho-ly':{style:'holy',color:'#f5efe6',accent:'#d44337'},
  dao:{style:'dao',color:'#d65e88',accent:'#ffdce8'},
  'mythic-phuong-hoang':{style:'mythic_phoenix',color:'#e84528',accent:'#ffe169'},
  'mythic-bach-ho':{style:'mythic_tiger',color:'#f2f7ff',accent:'#48d5ff'},
  'mythic-thanh-long':{style:'mythic_dragon',color:'#1ea896',accent:'#ffe275'},
  'mythic-hang-nga':{style:'mythic_moonrabbit',color:'#fff5fa',accent:'#ffca5c'},
  'mythic-meo-than-tai':{style:'mythic_luckycat',color:'#f4b83a',accent:'#d93829'},
  'mythic-ky-lan':{style:'mythic_qilin',color:'#7d6cff',accent:'#63f5dc'},
  'mythic-ho-ly-tinh':{style:'mythic_ninefox',color:'#fff2f6',accent:'#ff5e8c'},
  'mythic-tinh-van':{style:'mythic_galaxy',color:'#3a3880',accent:'#8ae8ff'},
  'mythic-hac-de':{style:'mythic_shadow',color:'#261c38',accent:'#ff4268'},
  'mythic-hoa-than':{style:'mythic_lotusgod',color:'#ff8ab4',accent:'#7df5d4'},
  'chibi-shiba':{style:'chibi_shiba',color:'#e89c46',accent:'#fff4dc'},
  'chibi-gau-truc':{style:'chibi_panda',color:'#f7f7f2',accent:'#242830'},
  'chibi-capybara':{style:'chibi_capybara',color:'#b07b4f',accent:'#ff9c2a'},
  'chibi-ech-xanh':{style:'chibi_frog',color:'#5cc969',accent:'#ffe47a'},
  'chibi-chim-canh-cut':{style:'chibi_penguin',color:'#2e4663',accent:'#ffae3b'},
  'chibi-meo-tam-the':{style:'chibi_calico',color:'#fff4e6',accent:'#e06d38'},
  'chibi-tho-hong':{style:'chibi_bunny',color:'#ff9eb8',accent:'#fff4f8'},
  'chibi-ong-mat':{style:'chibi_bee',color:'#f7c531',accent:'#2e241b'},
  'chibi-ca-heo':{style:'chibi_dolphin',color:'#4cb5e6',accent:'#d9f7ff'},
  'chibi-soc-bay':{style:'chibi_squirrel',color:'#c96c38',accent:'#ffe4b5'},
  'hero-son-tinh':{style:'hero_sontinh',color:'#3e7d5e',accent:'#e8b954'},
  'hero-thuy-tinh':{style:'hero_thuytinh',color:'#23789c',accent:'#7df0e6'},
  'hero-thanh-giong':{style:'hero_thanhgiong',color:'#59697a',accent:'#d93b2b'},
  'hero-cuoi-trang':{style:'hero_cuoi',color:'#3c548c',accent:'#ffe17d'},
  'hero-robot-tre':{style:'hero_mecha',color:'#c99c42',accent:'#4ff0e8'},
  tre:{style:'tre',color:'#eab26c',accent:'#8c5a32'},
  sen:{style:'sen',color:'#e87a96',accent:'#fff0f5'},
  bang:{style:'bang',color:'#66c9e0',accent:'#e4fbff'},
  'ba-tieu':{style:'batieu',color:'#d94826',accent:'#ffe270'},
  'nguyet-luong':{style:'nguyet',color:'#4d5a9e',accent:'#e6f0ff'},
  'trong-dong':{style:'trongdong',color:'#b88635',accent:'#4dc2b0'},
  kim:{style:'kim',color:'#eab63e',accent:'#c8372d'},
  'phong-than':{style:'phongthan',color:'#3cd1b8',accent:'#ffe47a'},
  'fan-phuong-hoa':{style:'mythic_phoenixfan',color:'#f04e23',accent:'#ffe36e'},
  'fan-ngan-ha':{style:'mythic_starfan',color:'#3c45b5',accent:'#7df2ff'},
  'fan-thien-de':{style:'supreme_emperorfan',color:'#f5c242',accent:'#42f5d4'},
  'fan-vo-cuc':{style:'supreme_voidfan',color:'#1c1426',accent:'#ffcf5c'},
  'fan-bubu-dudu':{style:'collab_heartfan',color:'#ff9eb8',accent:'#ffe382'},
  'hat-bang-do':{style:'bangdo',color:'#c93c2b',accent:'#ffe082'},
  'mu-hoi':{style:'khandong',color:'#c8432e',accent:'#f7d06b'},
  'non-la':{style:'nonla',color:'#ebd39b',accent:'#d44137'},
  'mu-dem':{style:'tuyet',color:'#5882a6',accent:'#f4fbff'},
  'mu-trung-thu':{style:'ongdia',color:'#e89c3a',accent:'#c9382b'},
  'tai-cao':{style:'taicao',color:'#fff4ec',accent:'#d94436'},
  'mu-lan-vang':{style:'lan',color:'#f0b634',accent:'#c9362b'},
  'mu-kiem-si':{style:'nontre',color:'#4a443c',accent:'#d43c32'},
  'sung-rong':{style:'sungrong',color:'#f0b83c',accent:'#4de6cf'},
  'hat-vuong-mien-sen':{style:'mythic_lotuscrown',color:'#ff8ab4',accent:'#ffe885'},
  'hat-vong-nguyet':{style:'mythic_starhalo',color:'#ffe27a',accent:'#7df2ff'},
  'hat-mien-thien-de':{style:'supreme_crown',color:'#f5c242',accent:'#42f5d4'},
  'hat-giac-long-chiton':{style:'supreme_dragonhorns',color:'#ffe066',accent:'#5ef2ff'},
  'hao-quang-gio':{style:'gio',color:'#6cd9c4',accent:'#e3fff8'},
  'hao-quang-hoa':{style:'hoa',color:'#ff8fb1',accent:'#ffe6ee'},
  'hao-quang-tuyet':{style:'tuyet',color:'#7ce6ff',accent:'#ffffff'},
  'hao-quang-lua':{style:'lua',color:'#ff7a33',accent:'#ffe87a'},
  'hao-quang-rong':{style:'rong',color:'#ffd55a',accent:'#52f0d8'},
  'hao-quang-tinh-van':{style:'mythic_nebula',color:'#8d6bff',accent:'#72f2ff'},
  'hao-quang-phuong-hoang':{style:'mythic_phoenix_aura',color:'#ff5b2e',accent:'#ffe570'},
  'hao-quang-thai-cuc':{style:'supreme_taiji',color:'#ffd659',accent:'#42f5d4'},
  'hao-quang-hong-mong':{style:'supreme_cosmos_aura',color:'#7d5cff',accent:'#ffcf5c'},
  'hao-quang-bubu-dudu':{style:'collab_heartaura',color:'#ff9eb8',accent:'#f7c574'},
};
const defaultBotCfg=()=>({
  diff:saved('diff','normal'),
  teamSize:1,
  ultType:'batieu',
  doubleBall:false,
  draftBuffs:false,
  powerups:true,
  ballScale:1,
  targetScore:3
});
let botCfg={...defaultBotCfg(),...saved('botCfg',{})};
let mapId=saved('map','dinh');if(!info[mapId])mapId='dinh';
let profile=saved('profile',{items:[],user:null,equipped:{},inventory:[]}),page='home',room=null,court=null,playing=false,toastTimer,profileLive=false,previewFrame=0,bossPreviewFrame=0;
let wheelAnimFrame=0,wheelPreviewFrame=0,wheelSpinning=false,pendingWheelProfile=null,wheelAudio=null;
let closetTab='all',closetPreview={};
const game=$('#game'),accountButton=$('#accountButton');
function toast(s){$('#toast').textContent=s;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').textContent='',3100);}
const portable=document.body.classList.contains('portable');
async function api(path,data){if(portable)throw Error('Đang dùng bản chơi offline.');const res=await fetch('/api/'+path,{method:data===undefined?'GET':'POST',headers:data===undefined?{}:{'Content-Type':'application/json'},body:data===undefined?undefined:JSON.stringify(data),cache:'no-store'});const v=await res.json().catch(()=>({}));if(!res.ok)throw Error(v.error||'Yêu cầu chưa thành công.');return v;}
function refreshSpinBadges(){
  const sp=profile.user?.spins||0;
  document.querySelectorAll('[data-spin-btn]').forEach(el=>{
    if(el.dataset.spinBtn==='home')el.textContent='🎡 Vòng quay'+(sp>0?' ('+sp+')':'');
    else el.textContent='🎡 Quay skin'+(sp>0?' ('+sp+' lượt)':'');
  });
  const tk=$('#wheelTicketCount');
  if(tk)tk.textContent='🎟️ '+sp+' lượt quay';
}
function setProfile(p){profile=p;profileLive=true;save('profile',p);header();refreshSpinBadges();}
function header(){accountButton.innerHTML=icon('user')+esc(profile.user?.name||'Tài khoản');$('#balance').innerHTML='<span class="gold">'+icon('coin')+'</span>'+esc(profile.user?.coins??0)+' xu';document.querySelectorAll('nav [data-page]').forEach(b=>b.classList.toggle('active',b.dataset.page===page));}
function stopModalLoops(){cancelAnimationFrame(bossPreviewFrame);cancelAnimationFrame(wheelAnimFrame);cancelAnimationFrame(wheelPreviewFrame);wheelSpinning=false;if(pendingWheelProfile){const p=pendingWheelProfile;pendingWheelProfile=null;setProfile(p);}}
function modal(html,opts={}){stopModalLoops();dlg.classList.toggle('wheel-dialog',!!opts.wheel);content.innerHTML=html;if(!dlg.open)dlg.showModal();}
function closeModal(){stopModalLoops();dlg.classList.remove('wheel-dialog');if(dlg.open)dlg.close();}
$('.x').onclick=closeModal;dlg.onclick=e=>{if(e.target===dlg&&e.clientX>0){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeModal();}};
function btn(label,act,cl='action',extra=''){return '<button class="'+cl+'" data-act="'+act+'"'+extra+'>'+label+'</button>';}
function ultName(id){return ULTS.find(u=>u.id===id)?.short||'Ba Tiêu';}
function ultDesc(id){return ULTS.find(u=>u.id===id)?.desc||'';}

function getStoryProgress(){
  const prog=saved('storyProgress',{});
  const legacy=Math.min(STORY_CHAPTERS.length,Math.max(0,Number(saved('arcadeCleared',0))||0));
  for(let i=0;i<legacy;i++){
    const id=STORY_CHAPTERS[i].id;
    if(!prog[id])prog[id]={cleared:true,missionDone:false};
  }
  return prog;
}
function storyClearedCount(prog=getStoryProgress()){
  let n=0;
  for(const ch of STORY_CHAPTERS){if(prog[ch.id]?.cleared)n++;else break;}
  return n;
}
function evalStoryMission(missionId,r,won){
  const s=r?.stats||{};
  switch(missionId){
    case 'power1': return (s.powerHits?.[0]||0)>=1;
    case 'power2': return (s.powerHits?.[0]||0)>=2;
    case 'catch2': return (s.catches?.[0]||0)>=2;
    case 'catch3': return (s.catches?.[0]||0)>=3;
    case 'rally5': return (s.maxRally||0)>=5;
    case 'rally6': return (s.maxRally||0)>=6;
    case 'ult1': return (s.ults?.[0]||0)>=1;
    case 'ult2': return (s.ults?.[0]||0)>=2;
    case 'concede1': return !!won&&(r.score?.[1]??99)<=1;
    case 'power3': return (s.powerHits?.[0]||0)>=3;
    default: return false;
  }
}
function todayKey(){return new Date().toISOString().slice(0,10);}
function getDailyProg(){
  const k=todayKey(), d=saved('dailyProg',{});
  if(d.day!==k)return {day:k,win2:0,rally6:0,ult2:0,claimed:[]};
  return {day:k,win2:d.win2||0,rally6:d.rally6||0,ult2:d.ult2||0,claimed:Array.isArray(d.claimed)?d.claimed:[]};
}
function recordDailyProgress(r,team=0){
  const d=getDailyProg();
  if(r.winner===team)d.win2++;
  if((r.stats?.maxRally||0)>=6)d.rally6=1;
  d.ult2+=(r.stats?.ults?.[team]||0);
  save('dailyProg',d);
}

function skinSpecOf(itemId){
  if(!itemId)return null;
  const it=profile.items?.find(t=>t.id===itemId);
  if(it)return {color:it.color,style:it.style,accent:it.accent};
  return SKIN_FALLBACK[itemId]||null;
}
function costume(ids={}){
  const out={};
  for(const [slot,itemId] of Object.entries(ids||{})){
    const spec=skinSpecOf(itemId);
    if(spec)out[slot]=spec;
  }
  return out;
}

function home(){
  page='home';header();
  const prog=getStoryProgress();
  const cleared=storyClearedCount(prog);
  const totalCh=STORY_CHAPTERS.length;
  const dq=getDailyProg();
  const serverClaims=new Set(profile.dailyClaims||[]);
  const quests=profile.dailyQuests||DEFAULT_QUESTS;
  const spins=profile.user?.spins||0;
  const questHtml=portable?'':`<div class="section-heading"><span class="motif">${icon('star',true)}</span><h2>Nhiệm vụ hôm nay</h2><span class="rule"></span><small>Tích xu đổi Skin Chí Tôn ♛</small></div>
  <div class="quest-strip">${quests.map(q=>{
    const val=Math.min(q.target,dq[q.id]||0);
    const claimed=serverClaims.has(q.id)||dq.claimed.includes(q.id);
    const ready=!claimed&&val>=q.target;
    const cls=claimed?'claimed':ready?'ready':'';
    const right=claimed?'<span class="quest-pill">Đã nhận ✓</span>':ready?`<button class="quest-btn" data-quest="${q.id}">Nhận +${q.coins} xu</button>`:`<span class="quest-pill">${val}/${q.target}</span>`;
    return `<div class="quest-card ${cls}"><div><strong>${esc(q.title)}</strong><small>Thưởng +${q.coins} xu · +${q.xp} XP</small></div>${right}</div>`;
  }).join('')}</div>`;
  const totalSkins=profile.items?.length||76;
  view.innerHTML=`<section class="hero"><div class="hero-art" role="img" aria-label="Lân đỏ múa quạt bên ngôi sao giấy trong tranh khắc lễ hội"></div><div class="hero-copy"><span class="mode-tag">${icon('sparkle',true)} ${MAP_ORDER.length} SÂN HỘI · ${totalSkins} SKIN CHÍ TÔN &amp; BUBU DUDU ♥</span><h1>QUẠT MO<span>ĐẠI CHIẾN</span></h1><p>Phối tự do 4 món Trang phục · Quạt · Mũ · Hào quang, hiệu ứng đánh &amp; gia tốc mãn nhãn.<br>Chơi mỗi ván nhận ngay +1 lượt Vòng Quay Skin — săn Chí Tôn &amp; bộ Hợp Tác Bubu Dudu!</p><div class="action-row">${btn(icon('play')+' Đấu máy','bot','action red')}${btn(icon('trophy')+' Cốt truyện'+(cleared>0?' · '+cleared+'/'+totalCh:''),'arcade','action amber')}${btn(icon('people')+' Đấu bạn bè','friends')}${portable?'':btn('🎡 Vòng quay'+(spins>0?' ('+spins+')':''),'wheel','action gold',' data-spin-btn="home"')}</div></div></section>
  ${questHtml}
  <div class="section-heading"><span class="motif">${icon('sparkle',true)}</span><h2>Chọn sân đấu (${MAP_ORDER.length} sân)</h2><span class="rule"></span>${btn(icon('learn')+' Học chiêu','tutorial','link')}</div><div class="map-grid">${MAP_ORDER.map(id=>'<button class="map '+(id===mapId?'sel':'')+'" data-map="'+id+'" aria-pressed="'+(id===mapId)+'">'+(info[id].badge?'<span class="map-badge">'+info[id].badge+'</span>':'')+'<span class="mark">'+icon('check')+'</span><div class="map-art" style="background-image:url(/map-'+id+'.jpg)"></div><div class="map-text"><span class="map-title">'+info[id].name+'</span><small>'+info[id].hint+'</small></div></button>').join('')}</div>`;
}
function unmount(){court?.();court=null;playing=false;document.body.classList.remove('playing');}
let syncing=null;
function syncPractice(){
  if(syncing||portable||!profileLive||!profile.user)return syncing;
  const owner=profile.user.id;
  syncing=(async()=>{for(const r of saved('botHistory',[]).filter(m=>m.owner===owner&&!m.synced&&m.localId)){
    if(profile.user?.id!==owner)return;
    const res=await api('practice',r);
    if(res?.profile)setProfile(res.profile);
    const current=saved('botHistory',[]);const record=current.find(m=>m.localId===r.localId);
    if(record){record.synced=true;save('botHistory',current);}
  }})().catch(()=>{}).finally(()=>{syncing=null;});
  return syncing;
}
async function recordPractice(r){
  if(r.mode!=='bot')return;
  if(!portable&&!profile.user){
    try{setProfile(await api('guest',{name:saved('name','Tay quạt')}));}catch{}
  }
  const bytes=crypto.getRandomValues(new Uint8Array(16)),hex=Array.from(bytes,v=>v.toString(16).padStart(2,'0')).join('');
  const localId=[hex.slice(0,8),hex.slice(8,12),hex.slice(12,16),hex.slice(16,20),hex.slice(20)].join('-');
  const data=saved('botHistory',[]);data.unshift({...r,localId,owner:profile.user?.id||null,playedAt:new Date().toISOString()});save('botHistory',data.slice(0,100));syncPractice();
}
window.addEventListener('online',()=>{if(!portable)api('me').then(p=>{setProfile(p);syncPractice();}).catch(()=>{});});

function launch(mode,opts={}){
  closeModal();unmount();playing=true;document.body.classList.add('playing');
  const storyIdx=Number.isInteger(opts.arcadeStage)?opts.arcadeStage:null;
  const onRec=r=>{
    recordDailyProgress(r,(opts.side??0)%2);
    if(storyIdx!==null){
      const ch=STORY_CHAPTERS[storyIdx];
      const won=r.winner===0;
      const missionDone=won&&evalStoryMission(ch.mission?.id,r,won);
      recordPractice({...r,storyStage:ch.stage,missionDone});
    } else {
      recordPractice(r);
    }
  };
  court=mountCourt(game,{mode,mapId:opts.mapId||mapId,outfit:costume(profile.equipped),...opts,onRecord:onRec,
    onExit:()=>{unmount();if(mode==='online')depart();else home();},
    onFinish:r=>{
      unmount();
      if(mode==='online'&&room?.room)roomView(room.room,room.seat);else home();
      if(!portable&&mode==='online')api('me').then(setProfile).catch(()=>{});
      const team=(opts.side??0)%2;
      const won=r.winner===team;
      const sp=profile.user?.spins||0;
      const wheelBtn=portable?'':btn('🎡 Quay skin'+(sp>0?' ('+sp+' lượt)':' (+1 lượt)'),'wheel','action gold',' data-spin-btn="result"');
      const st=r.stats?`<div class="stat-chips"><span class="stat-chip">Chuỗi dài nhất: ${r.stats.maxRally||0}</span><span class="stat-chip">Đón gọn: ${r.stats.catches?.[team]||0}</span><span class="stat-chip">Quạt mạnh: ${r.stats.powerHits?.[team]||0}</span><span class="stat-chip">Tuyệt chiêu: ${r.stats.ults?.[team]||0}</span>${r.stats.feints?.[team]?`<span class="stat-chip">Bỏ nhỏ: ${r.stats.feints[team]}</span>`:''}${r.stats.maxSpeed?`<span class="stat-chip">Tốc độ đỉnh: ${r.stats.maxSpeed}</span>`:''}</div>`:'';
      if(storyIdx!==null){
        const ch=STORY_CHAPTERS[storyIdx];
        const missionDone=won&&evalStoryMission(ch.mission?.id,r,won);
        if(won){
          const prog=getStoryProgress();
          const prev=prog[ch.id]||{cleared:false,missionDone:false};
          prog[ch.id]={cleared:true,missionDone:prev.missionDone||missionDone};
          save('storyProgress',prog);
          const cnt=storyClearedCount(prog);
          save('arcadeCleared',cnt);
          home();
        }
        const nextStage=won&&storyIdx+1<STORY_CHAPTERS.length?STORY_CHAPTERS[storyIdx+1]:null;
        const champ=won&&storyIdx===STORY_CHAPTERS.length-1;
        const heading=champ?'Chí Tôn Quạt Mo!':won?'Hoàn thành Chương '+ch.stage+'/'+STORY_CHAPTERS.length+'!':'Chưa vượt qua Chương '+ch.stage;
        const quote=won?`<div class="story-quote">“${esc(ch.victory)}”</div>`:`<p>${esc(ch.name)} vẫn đang giữ Mảnh Gió tại ${esc(info[r.mapId].name)}. Hãy thử lại nhé!</p>`;
        const rewards=`<div class="reward-chips">${won?`<span class="reward-chip">+${ch.rewardCoins} xu · +45 XP</span><span class="reward-chip ${missionDone?'ok':''}">${missionDone?'✓ Nhiệm vụ phụ (+'+ch.mission.bonusCoins+' xu)':'Chưa đạt: '+esc(ch.mission.text)}</span>`:''}${portable?'':'<span class="reward-chip ok">🎡 +1 lượt Vòng Quay Skin</span>'}</div>`;
        const actions=nextStage
          ?btn('Chương '+(nextStage.stage)+': '+nextStage.name,'storybrief','action red',' data-stage="'+(storyIdx+1)+'"')+wheelBtn+btn('Đấu lại','storyfight','smallbtn',' data-stage="'+storyIdx+'"')+btn('Cốt truyện','arcade','smallbtn')
          :btn(champ?'Đấu lại từ Chương 1':'Thử lại Chương '+ch.stage,champ?'storybrief':'storyfight','action red',' data-stage="'+(champ?0:storyIdx)+'"')+wheelBtn+btn('Cốt truyện','arcade','smallbtn');
        modal('<h2>'+heading+'</h2><p class="score">'+r.score.join(' — ')+'</p>'+quote+rewards+st+'<div class="row">'+actions+'</div>');
        return;
      }
      const bonusChip=portable?'':'<div class="reward-chips"><span class="reward-chip ok">🎡 +1 lượt Vòng Quay Skin miễn phí!</span></div>';
      modal('<h2>'+(won?'Thắng hội!':'Hẹn trận phục thù!')+'</h2><p class="score">'+r.score.join(' — ')+'</p><p>'+esc(info[r.mapId].name)+(r.teamSize===2?' · Đấu 2v2':'')+'</p>'+bonusChip+st+'<div class="row">'+btn('Phục thù',mode==='online'?'again':'botagain','action red')+wheelBtn+btn(mode==='online'?'Về phòng':'Chọn sân','close','smallbtn')+'</div>');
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
      powerups:botCfg.powerups!==false,
      ballScale:Number(botCfg.ballScale)||1,
      targetScore:Number(botCfg.targetScore)===5?5:3,
    }
  });
}

function launchStory(idx){
  const ch=STORY_CHAPTERS[idx]||STORY_CHAPTERS[0];
  mapId=ch.mapId;save('map',mapId);
  launch('bot',{
    mapId:ch.mapId,
    difficulty:ch.difficulty,
    teamSize:1,
    ultType:botCfg.ultType||'batieu',
    botUlt:ch.ult,
    arcadeStage:idx,
    stageLabel:'Chương '+ch.stage,
    names:['Bạn',ch.name],
    outfits:[costume(profile.equipped),costume(ch.bossOutfit)],
    modifiers:{doubleBall:false,draftBuffs:!!ch.draftBuffs,powerups:true,ballScale:1,targetScore:ch.targetScore||3},
    nextLabel:'Xem kết quả chương'
  });
}

function openChapterBrief(idx){
  const ch=STORY_CHAPTERS[idx]||STORY_CHAPTERS[0];
  const prog=getStoryProgress()[ch.id]||{};
  const bossLoadout=costume(ch.bossOutfit);
  modal(`<h2>${esc(ch.title)}</h2>
    <div class="story-brief">
      <canvas class="boss-stage" id="bossCanvas" width="220" height="220"></canvas>
      <div>
        <strong style="font-size:17px;display:block">${esc(ch.name)}</strong>
        <small style="display:block;margin-bottom:6px">${esc(info[ch.mapId].name)} · Chạm ${ch.targetScore||3} bàn${ch.draftBuffs?' · Có Đột Biến':''}</small>
        <div class="story-quote" style="margin:6px 0 0">${esc(ch.intro)}</div>
      </div>
    </div>
    <div class="mission-card">
      <strong>Nhiệm vụ phụ ${prog.missionDone?'(Đã hoàn thành ✓)':'(+'+ch.mission.bonusCoins+' xu)'}</strong>
      <span>${esc(ch.mission.text)}</span><br>
      <small>Thưởng qua chương: <b>+${ch.rewardCoins} xu</b> & <b>+45 XP</b></small>
    </div>
    <div class="row">${btn(icon('play')+' Vào trận ngay!','storyfight','action red',' data-stage="'+idx+'"')}${btn('Quay lại cốt truyện','arcade','smallbtn')}</div>`);
  const cv=$('#bossCanvas');
  if(cv){
    const ctx=cv.getContext('2d');
    const drawBoss=t=>{
      if(!dlg.open||!cv.isConnected)return;
      ctx.clearRect(0,0,220,220);
      ctx.save();ctx.translate(110,145);ctx.scale(2.55,2.55);
      drawPlayer(ctx,{x:0,y:0,aimX:-1,aimY:-.14,charge:.22+.18*Math.sin(t/480),holding:false,swing:0,cooldown:0},{dx:0,dy:0},t/1000,1,bossLoadout,0);
      ctx.restore();
      bossPreviewFrame=requestAnimationFrame(drawBoss);
    };
    drawBoss(performance.now());
  }
}

function chooseBot(){
  const hasMods=botCfg.doubleBall||botCfg.draftBuffs||botCfg.powerups===false||Number(botCfg.ballScale)!==1||Number(botCfg.targetScore)===5;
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
        <label class="mod-check"><input type="checkbox" id="modPowerups"> Linh Phù trên sân</label>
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
  $('#modPowerups').checked=botCfg.powerups!==false;
  $('#modDouble').checked=!!botCfg.doubleBall;
  $('#modDraft').checked=!!botCfg.draftBuffs;
  $('#modScale').value=String(botCfg.ballScale||1);
  $('#modScore').value=String(botCfg.targetScore||3);
  $('#botUlt').onchange=e=>{$('#botUltHint').textContent=ultDesc(e.target.value);};
}

function arcadeModal(){
  const prog=getStoryProgress();
  const cleared=storyClearedCount(prog);
  const missionsDone=STORY_CHAPTERS.filter(c=>prog[c.id]?.missionDone).length;
  const nextIdx=Math.min(cleared,STORY_CHAPTERS.length-1);
  modal(`<h2>Hành Trình Trấn Phong</h2>
    <div class="story-banner">
      Chinh phục trọn vẹn <b>${STORY_CHAPTERS.length} cõi lễ hội</b> — từ Sân Đình, Đỉnh Mây đến Núi Lửa, Biển Ngọc, Rừng Tre & Cung Trăng để nhận hàng trăm xu đổi Skin Tuyệt Sắc!
      <div class="story-stats">
        <span class="story-badge">Chương đã qua: ${cleared}/${STORY_CHAPTERS.length}</span>
        <span class="story-badge">Nhiệm vụ phụ: ${missionsDone}/${STORY_CHAPTERS.length} ★</span>
      </div>
    </div>
    <label>Tuyệt chiêu mang theo (Phím Q)<select id="arcadeUlt">${ULTS.map(u=>`<option value="${u.id}">${esc(u.name)}</option>`).join('')}</select></label>
    <div class="ult-hint" id="arcadeUltHint">${esc(ultDesc(botCfg.ultType))}</div>
    <div class="arcade-list">${STORY_CHAPTERS.map((s,i)=>{
      const p=prog[s.id]||{};
      const done=!!p.cleared, unlocked=i<=cleared, isNext=i===nextIdx&&!done;
      const cls=done?'done':isNext?'next':'locked';
      const pill=done?(p.missionDone?'Hoàn mỹ ★':'Đã qua'):isNext?'Chương kế':'Chưa mở';
      return `<div class="arcade-stage ${cls}">
        <div>
          <strong>${esc(s.title)} · ${esc(s.name)}</strong>
          <small>${esc(info[s.mapId].name)} · +${s.rewardCoins} xu${s.draftBuffs?' · Đột Biến':''}</small>
          <span class="mission-line ${p.missionDone?'cleared':''}">${p.missionDone?'✓':'◆'} ${esc(s.mission.text)} (+${s.mission.bonusCoins} xu)</span>
        </div>
        <div class="row"><span class="arcade-pill">${pill}</span>${unlocked?btn('Vào','storybrief','smallbtn',' data-stage="'+i+'"'):''}</div>
      </div>`;
    }).join('')}</div>
    <div class="row">${btn(cleared>=STORY_CHAPTERS.length?'Đấu lại Trùm Thần Gió':'Tiếp tục Chương '+(nextIdx+1),'storybrief','action red',' data-stage="'+nextIdx+'"')}${btn('Đóng','close','smallbtn')}</div>`);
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
  const mods=r.modifiers||{doubleBall:false,draftBuffs:false,powerups:true,ballScale:1,targetScore:3};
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
      <details class="mod-box" ${mods.doubleBall||mods.draftBuffs||mods.powerups===false||mods.ballScale!==1||mods.targetScore===5?'open':''}>
        <summary>Biến số Loạn Đấu ${!canEdit?'(Chủ phòng chỉnh)':''}</summary>
        <div class="mod-grid">
          <label class="mod-check"><input type="checkbox" id="rmPowerups" ${mods.powerups!==false?'checked':''} ${!canEdit?'disabled':''}> Linh Phù trên sân</label>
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
      powerups:$('#rmPowerups').checked,
      doubleBall:$('#rmDouble').checked,
      draftBuffs:$('#rmDraft').checked,
      ballScale:Number($('#rmScale').value)||1,
      targetScore:Number($('#rmScore').value)===5?5:3,
    }
  });
  $('#roomMap').onchange=e=>room?.send({type:'map',mapId:e.target.value});
  $('#roomTeam').onchange=sendConfig;
  $('#rmPowerups').onchange=sendConfig;
  $('#rmDouble').onchange=sendConfig;
  $('#rmDraft').onchange=sendConfig;
  $('#rmScale').onchange=sendConfig;
  $('#rmScore').onchange=sendConfig;
  $('#roomUlt').onchange=e=>room?.send({type:'ult',ultType:e.target.value});
  $('#say').value=draft;if(focus)$('#say').focus();
  $('#chat').onsubmit=e=>{e.preventDefault();const val=$('#say').value.trim();if(val)room?.send({type:'chat',text:val});$('#say').value='';};
}

function closet(nextPreview=closetPreview){
  page='closet';
  closetPreview=(nextPreview&&typeof nextPreview==='object'&&!nextPreview.id)?{...nextPreview}:{};
  header();
  const p=profile,allItems=p.items||[],loadout=costume(p.equipped);
  const previewEntries=Object.entries(closetPreview).filter(([,v])=>!!v);
  for(const [sl,it] of previewEntries){
    loadout[sl]={color:it.color,style:it.style,accent:it.accent};
  }
  const visible=closetTab==='all'?allItems:closetTab==='collab'?allItems.filter(i=>i.rarity==='collab'):closetTab==='supreme'?allItems.filter(i=>i.rarity==='supreme'):closetTab==='mythic'?allItems.filter(i=>i.rarity==='mythic'):allItems.filter(i=>i.slot===closetTab);
  const tabsHtml=SLOT_TABS.map(([k,lbl])=>{
    const cnt=k==='all'?allItems.length:k==='collab'?allItems.filter(i=>i.rarity==='collab').length:k==='supreme'?allItems.filter(i=>i.rarity==='supreme').length:k==='mythic'?allItems.filter(i=>i.rarity==='mythic').length:allItems.filter(i=>i.slot===k).length;
    const cls=k==='collab'?'collab-tab ':k==='supreme'?'supreme-tab ':k==='mythic'?'mythic-tab ':'';
    return `<button class="slot-tab ${cls}${closetTab===k?'active':''}" data-tab="${k}">${lbl} (${cnt})</button>`;
  }).join('');
  const spins=p.user?.spins||0;
  const slotNames=[['coat','Trang phục'],['fan','Quạt'],['hat','Mũ & Đầu'],['aura','Hào quang']];
  const ownedPreviewIds=previewEntries.map(([,it])=>it.id).filter(id=>p.inventory?.includes(id));
  const comboHtml=`<div class="combo-box">
    <div class="combo-head"><span>Bộ phối đồ (4 món kết hợp tự do)</span>${previewEntries.length?`<small style="color:#c93c2b">Đang thử ${previewEntries.length} món</small>`:'<small>Đang mặc thực tế</small>'}</div>
    <div class="combo-grid">${slotNames.map(([sl,lbl])=>{
      const tryIt=closetPreview[sl];
      const eqId=p.equipped?.[sl];
      const activeIt=tryIt||allItems.find(i=>i.id===eqId);
      const canRemove=(sl==='hat'||sl==='aura')&&(tryIt||eqId);
      return `<div class="combo-slot${tryIt?' is-try':''}">
        <div class="combo-slot-info"><small>${lbl}${tryIt?' · Đang thử':''}</small><strong>${esc(activeIt?.name||'Chưa đeo')}</strong></div>
        ${canRemove?`<button class="combo-unequip" data-unequip="${sl}" title="Tháo ${lbl}">${tryIt?'Bỏ thử':'Tháo'}</button>`:''}
      </div>`;
    }).join('')}</div>
    ${previewEntries.length?`<div class="combo-actions">${ownedPreviewIds.length?`<button class="smallbtn" data-act="applycombo">Lưu bộ phối (${ownedPreviewIds.length} món đã có)</button>`:''}<button class="link" data-act="clearcombo">Bỏ xem thử tất cả</button></div>`:''}
  </div>`;
  view.innerHTML=`<div class="page-head"><h1>Tủ đồ ngày hội</h1><div class="row" style="align-items:center"><span>Cấp ${p.user?.level||1} · ${p.user?.xp||0} XP · ${allItems.length} mẫu</span>${portable?'':btn('🎡 Vòng quay'+(spins>0?' ('+spins+')':''),'wheel','action gold',' data-spin-btn="home"')}</div></div>
  <div class="closet-layout">
    <section class="panel">
      <h2>${esc(p.user?.name||'Tay quạt')}</h2>
      <canvas class="preview" width="420" height="270"></canvas>
      ${comboHtml}
      <small>Mẹo phối đồ: Bấm <b>Thử phối</b> nhiều món ở các mục Trang phục, Quạt, Mũ &amp; Hào quang để phối cùng lúc, rồi bấm <b>Lưu bộ phối</b> hoặc <b>Trang bị</b> từng món!</small>
    </section>
    <section class="panel">
      <h2>Trang phục, quạt & hào quang</h2>
      <div class="slot-tabs">${tabsHtml}</div>
      <div class="grid-items">${visible.map(it=>{
        const equipped=p.equipped?.[it.slot]===it.id,trying=closetPreview[it.slot]?.id===it.id,owned=p.inventory?.includes(it.id),locked=(it.level||0)>(p.user?.level||1);
        const rar=it.rarity||'basic';
        const sw=`linear-gradient(135deg,${it.color} 55%,${it.accent||it.color} 55%)`;
        return `<article class="item rarity-${rar}${equipped?' is-equipped':''}">
          <div class="item-top">
            <strong><i class="swatch" style="background:${sw}"></i>${esc(it.name)}</strong>
            <span class="rarity-pill ${rar}">${RARITY_LABEL[rar]||'Cơ bản'}</span>
          </div>
          ${it.desc?`<span class="item-desc">${esc(it.desc)}</span>`:''}
          <small>${equipped?'Đang trang bị':owned?'Đã sở hữu':locked?'Quà cấp '+it.level:it.price+' xu'}</small>
          <div class="row"><button class="link" data-try="${it.id}">${trying?'Bỏ thử ✓':'Thử phối'}</button>${!equipped&&!locked?`<button class="smallbtn" data-item="${it.id}">${owned?'Trang bị':'Đổi xu'}</button>`:''}${equipped&&(it.slot==='hat'||it.slot==='aura')?`<button class="link" data-unequip="${it.slot}">Tháo</button>`:''}</div>
        </article>`;
      }).join('')}</div>
      ${!allItems.length?'<p>Kết nối máy chủ để tải tủ đồ.</p>':''}
    </section>
  </div>`;
  const c=$('.preview').getContext('2d');cancelAnimationFrame(previewFrame);
  function draw(t){
    if(page!=='closet'||!c.canvas.isConnected)return;
    const sec=t/1000, cycle=sec%3.2;
    const sw=cycle<.34?Math.sin((cycle/.34)*Math.PI):0;
    c.clearRect(0,0,420,270);c.save();c.translate(208,180);c.scale(3.05,3.05);
    drawPlayer(c,{x:0,y:0,aimX:1,aimY:-.16,charge:.2+.19*Math.sin(t/500),holding:false,swing:sw,cooldown:0},{dx:0,dy:0},sec,0,loadout,sw);
    c.restore();previewFrame=requestAnimationFrame(draw);
  }
  draw(performance.now());
}

function wheelSfx(kind,high=false){
  try{
    if(!wheelAudio){const AC=window.AudioContext||window.webkitAudioContext;if(AC)wheelAudio=new AC();}
    if(!wheelAudio)return;
    if(wheelAudio.state==='suspended')wheelAudio.resume().catch(()=>{});
    const now=wheelAudio.currentTime;
    if(kind==='tick'){
      const o=wheelAudio.createOscillator(),g=wheelAudio.createGain();
      o.type='triangle';o.frequency.setValueAtTime(high?1020:760,now);o.frequency.exponentialRampToValueAtTime(high?480:320,now+.045);
      g.gain.setValueAtTime(.11,now);g.gain.exponentialRampToValueAtTime(.0001,now+.048);
      o.connect(g).connect(wheelAudio.destination);o.start(now);o.stop(now+.055);
      return;
    }
    const notes=high?[523.25,659.25,783.99,1046.5,1318.5]:[440,554.37,659.25,880];
    notes.forEach((f,i)=>{
      const o=wheelAudio.createOscillator(),g=wheelAudio.createGain();
      o.type=high?'triangle':'sine';
      o.frequency.setValueAtTime(f,now+i*.085);
      g.gain.setValueAtTime(.14,now+i*.085);
      g.gain.exponentialRampToValueAtTime(.0001,now+i*.085+.42);
      o.connect(g).connect(wheelAudio.destination);
      o.start(now+i*.085);o.stop(now+i*.085+.45);
    });
  }catch{}
}

function pickPreviewWheelSlices(){
  const coats=(profile.items||[]).filter(i=>i.slot==='coat'&&i.price>0);
  const pickBy=(r,n)=>coats.filter(i=>i.rarity===r).slice(0,n);
  const list=[
    ...pickBy('supreme',1),
    ...pickBy('collab',2),
    ...pickBy('mythic',2),
    ...pickBy('legend',2),
    ...pickBy('epic',1),
  ];
  while(list.length<8){
    const fallback=coats[list.length%Math.max(1,coats.length)]||{id:'s'+list.length,name:'Skin Lễ Hội',rarity:'epic',color:'#c94832',accent:'#ffd97a'};
    list.push(fallback);
  }
  return [list[0],list[6],list[2],list[4],list[1],list[7],list[3],list[5]];
}

function buildWheelThumbs(slices){
  return (slices||[]).map(s=>{
    const oc=document.createElement('canvas');oc.width=92;oc.height=92;
    const x=oc.getContext('2d');
    if(s.slot==='bonus'||s.style==='jackpot'){
      const g=x.createRadialGradient(38,34,6,46,46,34);
      g.addColorStop(0,'#fff8c4');g.addColorStop(.55,'#f5c242');g.addColorStop(1,'#9c5a0a');
      x.fillStyle=g;x.beginPath();x.arc(46,46,32,0,Math.PI*2);x.fill();
      x.strokeStyle='#fff4b8';x.lineWidth=3;x.stroke();
      x.fillStyle='#3b1a04';x.font='900 20px "Be Vietnam Pro",sans-serif';x.textAlign='center';x.textBaseline='middle';
      x.fillText('+120',46,47);
      return oc;
    }
    const lo={coat:{color:'#bf5538',style:'hoi',accent:'#f7d07a'},fan:{color:'#eab26c',style:'tre',accent:'#8c5a32'}};
    if(s.slot)lo[s.slot]={color:s.color||'#bf5538',style:s.style||'hoi',accent:s.accent||'#f7d07a'};
    x.save();x.translate(46,66);x.scale(1.18,1.18);
    drawPlayer(x,{x:0,y:0,aimX:1,aimY:-.15,charge:.2,holding:false,swing:0,cooldown:0},{dx:0,dy:0},.4,0,lo,0);
    x.restore();
    return oc;
  });
}

function shortWheelName(s){
  if(!s)return 'Skin';
  if(s.slot==='bonus')return '+120 Xu';
  const nm=String(s.name||'Skin').replace(/\s*·\s*Hợp Tác/i,'').trim();
  const words=nm.split(/\s+/);
  let out=words.slice(0,2).join(' ');
  if(out.length>12)out=out.slice(0,11)+'…';
  return out;
}

function drawSpinWheel(ctx,slices,angle,t=0,winIdx=-1,thumbs=[],tickKick=0,confetti=[]){
  const W=ctx.canvas.width,H=ctx.canvas.height,cx=W/2,cy=H/2+10,R=W*0.415;
  const n=slices.length||8,step=(Math.PI*2)/n;
  ctx.clearRect(0,0,W,H);
  ctx.save();
  // 1) Radiant golden sunburst rays behind wheel
  ctx.save();ctx.translate(cx,cy);ctx.rotate(t*0.18);
  for(let r=0;r<12;r++){
    const ra=r*(Math.PI*2/12);
    const rg=ctx.createRadialGradient(0,0,R*0.85,0,0,R*1.18);
    rg.addColorStop(0,'rgba(255,212,92,0.22)');rg.addColorStop(1,'rgba(255,212,92,0)');
    ctx.fillStyle=rg;ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,R*1.18,ra,ra+0.13);ctx.closePath();ctx.fill();
  }
  ctx.restore();

  // 2) Sculpted 3D Royal Lacquer & Brushed Gold Bezel
  const outerRim=ctx.createLinearGradient(cx-R,cy-R,cx+R,cy+R);
  outerRim.addColorStop(0,'#fff3b0');outerRim.addColorStop(0.28,'#d9951e');outerRim.addColorStop(0.52,'#ffe685');outerRim.addColorStop(0.78,'#9c5d0c');outerRim.addColorStop(1,'#f7ca59');
  ctx.fillStyle=outerRim;ctx.beginPath();ctx.arc(cx,cy,R*1.105,0,Math.PI*2);ctx.fill();
  const midRim=ctx.createRadialGradient(cx,cy,R*0.92,cx,cy,R*1.065);
  midRim.addColorStop(0,'#2b0d1e');midRim.addColorStop(0.72,'#5e162a');midRim.addColorStop(1,'#290a16');
  ctx.fillStyle=midRim;ctx.beginPath();ctx.arc(cx,cy,R*1.065,0,Math.PI*2);ctx.fill();

  // 24 Chasing Warm Lantern-Gold Marquee Bulbs with Halo
  for(let b=0;b<24;b++){
    const ba=b*(Math.PI*2/24);
    const bx=cx+Math.cos(ba)*R*1.015,by=cy+Math.sin(ba)*R*1.015;
    const wave=(b+Math.floor(t*7))%3===0;
    if(wave){
      const hg=ctx.createRadialGradient(bx,by,1,bx,by,11);
      hg.addColorStop(0,'rgba(255,244,168,0.95)');hg.addColorStop(1,'rgba(255,196,64,0)');
      ctx.fillStyle=hg;ctx.beginPath();ctx.arc(bx,by,11,0,Math.PI*2);ctx.fill();
    }
    ctx.fillStyle=wave?'#fffbe0':'#b37424';
    ctx.beginPath();ctx.arc(bx,by,wave?4.3:2.8,0,Math.PI*2);ctx.fill();
  }

  // 3) Rich Jewel-Silk Slices with Actual Skin Mini-Portraits!
  const rarBg={
    supreme:['#2e0c22','#8f1930','#d98e1e'],
    collab:['#e86f96','#ffb0c8','#ffe8c2'],
    mythic:['#261459','#5f2da8','#1f8fb8'],
    legend:['#6b3206','#c97312','#f5ba3b'],
    epic:['#221f54','#4a3b8c','#775ac4'],
    fine:['#0f4240','#1c7a6e','#42b8a3'],
    basic:['#4f3c26','#80623f','#a88356']
  };
  for(let i=0;i<n;i++){
    const s=slices[i]||{name:'Skin',rarity:'epic'};
    const a0=angle+i*step,a1=a0+step,am=a0+step/2;
    const cols=rarBg[s.rarity]||rarBg.epic;
    const g=ctx.createRadialGradient(cx,cy,R*0.16,cx,cy,R*0.96);
    g.addColorStop(0,cols[2]);g.addColorStop(0.58,cols[1]);g.addColorStop(1,cols[0]);
    ctx.fillStyle=g;
    ctx.beginPath();ctx.moveTo(cx,cy);ctx.arc(cx,cy,R*0.96,a0,a1);ctx.closePath();ctx.fill();

    ctx.save();
    ctx.beginPath();ctx.moveTo(cx,cy);ctx.arc(cx,cy,R*0.96,a0,a1);ctx.closePath();ctx.clip();
    const shine=ctx.createLinearGradient(cx,cy-R,cx,cy+R);
    shine.addColorStop(0,'rgba(255,255,255,0.16)');shine.addColorStop(0.5,'rgba(255,255,255,0)');shine.addColorStop(1,'rgba(0,0,0,0.18)');
    ctx.fillStyle=shine;ctx.fillRect(cx-R,cy-R,R*2,R*2);
    ctx.restore();

    if(i===winIdx){
      const pulse=0.22+0.16*Math.sin(t*12);
      ctx.fillStyle=`rgba(255,244,162,${pulse.toFixed(3)})`;
      ctx.beginPath();ctx.moveTo(cx,cy);ctx.arc(cx,cy,R*0.96,a0,a1);ctx.closePath();ctx.fill();
    }
    ctx.strokeStyle=s.rarity==='supreme'?'#ffe67a':s.rarity==='collab'?'#fff0f5':'rgba(255,228,158,0.58)';
    ctx.lineWidth=s.rarity==='supreme'?2.6:1.6;
    ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+Math.cos(a0)*R*0.96,cy+Math.sin(a0)*R*0.96);ctx.stroke();

    ctx.save();
    ctx.translate(cx,cy);ctx.rotate(am+Math.PI/2);
    const medY=-R*0.66, medR=29;
    ctx.fillStyle=s.rarity==='collab'?'rgba(255,250,252,0.92)':'rgba(18,12,30,0.62)';
    ctx.beginPath();ctx.arc(0,medY,medR,0,Math.PI*2);ctx.fill();
    ctx.strokeStyle=s.rarity==='supreme'?'#ffe370':s.rarity==='collab'?'#4a3228':s.rarity==='mythic'?'#8cf2ff':'rgba(255,226,145,0.75)';
    ctx.lineWidth=2.2;ctx.stroke();
    if(thumbs[i]){
      ctx.save();
      ctx.beginPath();ctx.arc(0,medY,medR-1.5,0,Math.PI*2);ctx.clip();
      ctx.drawImage(thumbs[i],-medR+1,medY-medR+1,(medR-1)*2,(medR-1)*2);
      ctx.restore();
    }
    const crest=s.rarity==='supreme'?'♛':s.rarity==='collab'?'♥':s.rarity==='mythic'?'✦':s.rarity==='legend'?'★':'◆';
    ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.font='800 12.5px "Be Vietnam Pro",system-ui,sans-serif';
    ctx.fillStyle=s.rarity==='collab'?'#4a2230':'#fff6cf';
    ctx.shadowColor=s.rarity==='collab'?'rgba(255,255,255,0.8)':'rgba(0,0,0,0.8)';ctx.shadowBlur=3;
    ctx.fillText(crest,0,-R*0.875);
    ctx.font='800 11px "Be Vietnam Pro",system-ui,sans-serif';
    ctx.fillText(shortWheelName(s),0,-R*0.415);
    ctx.restore();
  }

  // 4) Inner Gold Ring & Ornate Ruby-Gold Center Hub
  ctx.strokeStyle='#ffe078';ctx.lineWidth=4;
  ctx.beginPath();ctx.arc(cx,cy,R*0.96,0,Math.PI*2);ctx.stroke();
  const hubPulse=1+0.03*Math.sin(t*4.5);
  ctx.save();ctx.translate(cx,cy);ctx.scale(hubPulse,hubPulse);
  const hubRim=ctx.createRadialGradient(-6,-8,4,0,0,42);
  hubRim.addColorStop(0,'#fff9cc');hubRim.addColorStop(0.55,'#ebb02e');hubRim.addColorStop(1,'#7a4108');
  ctx.fillStyle=hubRim;ctx.beginPath();ctx.arc(0,0,40,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle='#2e1108';ctx.lineWidth=2.4;ctx.stroke();
  const hubCore=ctx.createRadialGradient(-5,-6,3,0,0,31);
  hubCore.addColorStop(0,'#e8453c');hubCore.addColorStop(0.65,'#9c1824');hubCore.addColorStop(1,'#540c16');
  ctx.fillStyle=hubCore;ctx.beginPath();ctx.arc(0,0,31,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle='#ffe88a';ctx.lineWidth=2;ctx.stroke();
  ctx.fillStyle='#fff6cc';ctx.font='900 15px "Be Vietnam Pro",system-ui,sans-serif';
  ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.shadowColor='rgba(0,0,0,0.6)';ctx.shadowBlur=4;
  ctx.fillText('QUAY',0,1);
  ctx.restore();

  // 5) Sculpted Golden Crown Pointer at 12 o'clock with dynamic tick-kick!
  ctx.save();
  ctx.translate(cx,cy-R*1.06);
  ctx.rotate(tickKick);
  ctx.shadowColor='rgba(0,0,0,0.55)';ctx.shadowBlur=8;ctx.shadowOffsetY=4;
  const pg=ctx.createLinearGradient(0,-14,0,28);
  pg.addColorStop(0,'#fff6bd');pg.addColorStop(0.45,'#f5b82e');pg.addColorStop(1,'#c9242b');
  ctx.fillStyle=pg;ctx.strokeStyle='#3d110d';ctx.lineWidth=2.5;
  ctx.beginPath();
  ctx.moveTo(0,28);ctx.lineTo(-15,-6);ctx.quadraticCurveTo(0,-18,15,-6);ctx.closePath();
  ctx.fill();ctx.stroke();
  ctx.fillStyle='#fff5c2';ctx.beginPath();ctx.arc(0,-2,5.5,0,Math.PI*2);ctx.fill();
  ctx.restore();

  // 6) Celebration Confetti / Sparkle Burst on Win
  if(confetti.length){
    for(const cp of confetti){
      const al=Math.max(0,1-cp.age/cp.life);
      ctx.save();ctx.globalAlpha=al;ctx.translate(cp.x,cp.y);ctx.rotate(cp.rot+cp.age*8);
      ctx.fillStyle=cp.color;ctx.fillRect(-cp.sz,-cp.sz*0.5,cp.sz*2,cp.sz);
      ctx.restore();
    }
  }
  ctx.restore();
}

function openWheelModal(){
  if(portable){toast('Vòng quay skin cần kết nối máy chủ.');return;}
  const spins=profile.user?.spins||0;
  let slices=pickPreviewWheelSlices();
  let thumbs=buildWheelThumbs(slices);
  let angle=-Math.PI/2-Math.PI/8;
  let tickKick=0,confetti=[];
  modal(`<div class="wheel-head">
      <h2 class="wheel-title">✦ Vòng Quay Báu Vật</h2>
      <span class="wheel-tickets" id="wheelTicketCount">🎟️ ${spins} lượt</span>
    </div>
    <p class="wheel-sub">Hoàn thành mỗi ván đấu tặng ngay <b>+1 lượt quay miễn phí</b> — chắc chắn nhận skin chưa sở hữu (hoặc <b>+120 Xu Hoàng Kim</b> nếu đã full tủ đồ)!</p>
    <div class="wheel-stage">
      <canvas id="wheelCanvas" class="wheel-canvas" width="460" height="460" aria-label="Vòng quay may mắn"></canvas>
    </div>
    <div class="wheel-rates">
      <span class="wheel-chip sup">♛ Chí Tôn · Hiếm</span>
      <span class="wheel-chip col">♥ Hợp Tác Bubu Dudu</span>
      <span class="wheel-chip myt">✦ Tuyệt Sắc</span>
      <span class="wheel-chip leg">★ Truyền Thuyết</span>
    </div>
    <div id="wheelRevealBox"></div>
    <div class="wheel-actions">
      <button class="wheel-cta" id="wheelSpinBtn">${spins>0?'✦ QUAY NGAY ('+spins+' lượt)':'Chơi 1 ván để nhận lượt'}</button>
      ${btn('Mở tủ đồ','gocloset','wheel-subbtn')}
      ${btn('Đóng','close','wheel-subbtn')}
    </div>`,{wheel:true});
  const cv=$('#wheelCanvas'),spinBtn=$('#wheelSpinBtn'),revealBox=$('#wheelRevealBox');
  if(!cv)return;
  const ctx=cv.getContext('2d');
  let lastFrame=performance.now();
  const stepConfetti=dt=>{
    confetti=confetti.filter(p=>p.age<p.life);
    for(const p of confetti){p.age+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=260*dt;p.vx*=0.985;}
  };
  const idleLoop=now=>{
    if(!dlg.open||!cv.isConnected||wheelSpinning)return;
    const dt=Math.min(.05,(now-lastFrame)/1000);lastFrame=now;
    tickKick*=Math.pow(.001,dt);
    stepConfetti(dt);
    drawSpinWheel(ctx,slices,angle,now/1000,-1,thumbs,tickKick,confetti);
    wheelAnimFrame=requestAnimationFrame(idleLoop);
  };
  idleLoop(performance.now());

  const showReveal=(res)=>{
    const it=res.item;
    const isSup=it?.rarity==='supreme'||(!it&&res.duplicateBonus>0);
    const isCol=it?.rarity==='collab';
    const isMyth=it?.rarity==='mythic';
    const cls=isSup?'is-supreme':isCol?'is-collab':isMyth?'is-mythic':'';
    const rar=it?.rarity||'supreme';
    const title=it?esc(it.name):'+'+res.duplicateBonus+' Xu Hoàng Kim!';
    const desc=it?(esc(it.desc||'Trang phục mới đã được thêm thẳng vào tủ đồ của bạn!')):'Bạn đã sở hữu toàn bộ kho đồ Quạt Mo! Tặng ngay '+res.duplicateBonus+' xu vàng.';
    const equipBtn=it?`<button class="wheel-cta" style="padding:7px 14px;font-size:12.5px" data-wheelequip="${esc(it.id)}">Trang bị ngay</button>`:'';
    revealBox.innerHTML=`<div class="wheel-reveal ${cls}">
      <canvas class="wheel-preview" id="wheelWinCanvas" width="160" height="160"></canvas>
      <div>
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px">
          <span class="rarity-pill ${rar}">${it?(RARITY_LABEL[rar]||'Skin mới'):'FULL TỦ ĐỒ ♛'}</span>
        </div>
        <strong style="display:block;font-size:16px;margin-bottom:4px">${title}</strong>
        <p style="margin:0 0 8px;font-size:12.5px;line-height:1.4">${desc}</p>
        <div class="row">${equipBtn}</div>
      </div>
    </div>`;
    const wcv=$('#wheelWinCanvas');
    if(!wcv)return;
    const wctx=wcv.getContext('2d');
    cancelAnimationFrame(wheelPreviewFrame);
    const previewLoadout=costume(profile.equipped);
    if(it&&it.slot)previewLoadout[it.slot]={color:it.color,style:it.style,accent:it.accent};
    const drawWin=t=>{
      if(!dlg.open||!wcv.isConnected)return;
      wctx.clearRect(0,0,160,160);
      if(it){
        wctx.save();wctx.translate(80,108);wctx.scale(2.05,2.05);
        drawPlayer(wctx,{x:0,y:0,aimX:1,aimY:-.15,charge:.25+.2*Math.sin(t/420),holding:false,swing:0,cooldown:0},{dx:0,dy:0},t/1000,0,previewLoadout,0);
        wctx.restore();
      } else {
        wctx.save();wctx.translate(80,80);
        const pulse=1+0.07*Math.sin(t/220);
        wctx.scale(pulse,pulse);
        const g=wctx.createRadialGradient(-8,-10,6,0,0,42);
        g.addColorStop(0,'#fff8c4');g.addColorStop(0.55,'#f5c242');g.addColorStop(1,'#a6630d');
        wctx.fillStyle=g;wctx.beginPath();wctx.arc(0,0,40,0,Math.PI*2);wctx.fill();
        wctx.strokeStyle='#4a2504';wctx.lineWidth=3;wctx.stroke();
        wctx.fillStyle='#3b1c03';wctx.font='800 22px "Be Vietnam Pro",sans-serif';
        wctx.textAlign='center';wctx.textBaseline='middle';
        wctx.fillText('+'+(res.duplicateBonus||120),0,2);
        wctx.restore();
      }
      wheelPreviewFrame=requestAnimationFrame(drawWin);
    };
    drawWin(performance.now());
  };

  const doSpin=async()=>{
    if(wheelSpinning)return;
    if(!profile.user){
      try{setProfile(await api('guest',{name:saved('name','Tay quạt')}));}catch(e){toast(e.message);return;}
    }
    if((profile.user?.spins||0)<=0){
      toast('Chơi xong 1 ván bất kỳ để nhận +1 lượt quay skin miễn phí!');
      return;
    }
    wheelSpinning=true;
    spinBtn.disabled=true;
    spinBtn.textContent='Đang quay…';
    revealBox.innerHTML='';
    cancelAnimationFrame(wheelAnimFrame);
    try{
      const res=await api('wheel/spin',{});
      pendingWheelProfile=res.profile;
      slices=res.wheelItems||slices;
      thumbs=buildWheelThumbs(slices);
      const n=slices.length||8,step=(Math.PI*2)/n;
      const startAngle=angle;
      const curMod=((startAngle%(Math.PI*2))+Math.PI*2)%(Math.PI*2);
      const targetMod=((-Math.PI/2-(res.winIndex+0.5)*step)%(Math.PI*2)+Math.PI*2)%(Math.PI*2);
      const deltaMod=((targetMod-curMod)%(Math.PI*2)+Math.PI*2)%(Math.PI*2);
      const jitter=(Math.random()-0.5)*step*0.46;
      const totalRot=Math.PI*2*6+deltaMod+jitter;
      const startAt=performance.now(),dur=4200;
      let lastIdx=-1;
      lastFrame=startAt;
      const anim=now=>{
        if(!dlg.open||!cv.isConnected){wheelSpinning=false;return;}
        const dt=Math.min(.05,(now-lastFrame)/1000);lastFrame=now;
        const p=Math.min(1,(now-startAt)/dur);
        const ease=1-Math.pow(1-p,3.6);
        angle=startAngle+totalRot*ease;
        const rel=(((-Math.PI/2-angle)%(Math.PI*2))+Math.PI*2)%(Math.PI*2);
        const curIdx=Math.floor(rel/step)%n;
        if(curIdx!==lastIdx){
          if(lastIdx!==-1){
            tickKick=-0.34;
            wheelSfx('tick',slices[curIdx]?.rarity==='supreme'||slices[curIdx]?.rarity==='collab');
          }
          lastIdx=curIdx;
        }
        tickKick*=Math.pow(.0004,dt);
        stepConfetti(dt);
        drawSpinWheel(ctx,slices,angle,now/1000,p>=1?res.winIndex:-1,thumbs,tickKick,confetti);
        if(p<1){
          wheelAnimFrame=requestAnimationFrame(anim);
        } else {
          wheelSpinning=false;
          if(pendingWheelProfile){const np=pendingWheelProfile;pendingWheelProfile=null;setProfile(np);}
          const rem=profile.user?.spins||0;
          spinBtn.disabled=false;
          spinBtn.textContent=rem>0?'✦ QUAY TIẾP ('+rem+' lượt)':'Chơi thêm 1 ván để nhận lượt';
          wheelSfx('win',res.item?.rarity==='supreme'||res.item?.rarity==='collab'||!res.item);
          const cCols=res.item?.rarity==='collab'?['#ff8fb3','#ffe37a','#ffffff','#f7b862']:['#ffe87a','#ff6e4a','#7df2ff','#ff9ec4','#ffffff'];
          for(let ci=0;ci<44;ci++){
            const ca=Math.random()*Math.PI*2,cv0=110+Math.random()*220;
            confetti.push({x:230,y:240,vx:Math.cos(ca)*cv0,vy:Math.sin(ca)*cv0-90,rot:Math.random()*6,sz:3.5+Math.random()*4,color:cCols[ci%cCols.length],age:0,life:1.1+Math.random()*.7});
          }
          showReveal(res);
          toast(res.item?'Chúc mừng nhận '+res.item.name+'!':'Full tủ đồ! +'+res.duplicateBonus+' xu vàng!');
          idleLoop(performance.now());
        }
      };
      wheelAnimFrame=requestAnimationFrame(anim);
    }catch(err){
      wheelSpinning=false;
      spinBtn.disabled=false;
      const rem=profile.user?.spins||0;
      spinBtn.textContent=rem>0?'✦ QUAY NGAY ('+rem+' lượt)':'Chơi 1 ván để nhận lượt';
      toast(err.message);
      idleLoop(performance.now());
    }
  };
  spinBtn.onclick=doSpin;
  cv.onclick=doSpin;
}

async function historyPage(){page='history';header();view.innerHTML='<div class="page-head"><h1>Sổ đấu</h1></div><div class="panel history" id="rows">Đang mở sổ…</div>';
  let online=[],err='';try{if(profile.user)online=(await api('history')).matches;}catch{err='Lịch sử online chưa đồng bộ.';}
  if(page!=='history')return;const ids=new Set(online.map(m=>m.id));const rows=[...online.map(m=>({...m,label:m.opponent,kind:m.mode==='bot'?'Đấu máy':'Đấu bạn',score:[m.scored,m.against]})),...saved('botHistory',[]).filter(m=>!ids.has(m.localId)&&(!m.owner||m.owner===profile.user?.id)).map(m=>({...m,label:m.storyStage?'Chương '+m.storyStage:m.teamSize===2?'Đội Máy 2v2':'Máy',kind:m.storyStage?'Cốt truyện':'Đấu máy',won:m.winner===0}))].sort((a,b)=>b.playedAt.localeCompare(a.playedAt));
  $('#rows').innerHTML=(err?'<p>'+err+'</p>':'')+(rows.length?rows.map(m=>'<div class="entry"><div><b>'+(m.won?'Thắng':'Thua')+' · '+esc(m.label)+'</b><br><small>'+esc(info[m.mapId]?.name)+' · '+m.kind+' · '+new Date(m.playedAt).toLocaleDateString('vi-VN')+(m.reason==='forfeit'?' · Rời trận':'')+'</small></div><div class="score">'+m.score.join(' – ')+'</div></div>').join(''):'<p>Chưa có trận hoàn tất. Chọn sân rồi thử ván đầu tiên.</p>'+btn('Chọn sân','home','smallbtn'));
}
document.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b||playing)return;
  try{if(b.dataset.page){if(room&&page==='room'){toast('Hãy rời phòng trước khi chuyển mục.');return;}({home,closet:()=>closet({}),history:historyPage}[b.dataset.page])();return;}
    if(b.dataset.map){mapId=b.dataset.map;save('map',mapId);home();$('.map[data-map="'+mapId+'"]').focus({preventScroll:true});return;}
    if(b.dataset.tab){closetTab=b.dataset.tab;closet(closetPreview);return;}
    if('try' in b.dataset){
      if(!b.dataset.try){closet({});return;}
      const it=profile.items.find(i=>i.id===b.dataset.try);
      if(!it)return;
      const next={...closetPreview};
      if(next[it.slot]?.id===it.id)delete next[it.slot];
      else next[it.slot]=it;
      closet(next);return;
    }
    if(b.dataset.unequip){
      const sl=b.dataset.unequip;
      if(closetPreview[sl]){const next={...closetPreview};delete next[sl];closet(next);return;}
      b.disabled=true;
      if(!profile.user)setProfile(await api('guest',{name:saved('name','Tay quạt')}));
      setProfile(await api('shop/unequip',{slot:sl}));
      closet(closetPreview);toast('Đã tháo khỏi bộ phối.');return;
    }
    if(b.dataset.quest){
      b.disabled=true;
      if(!profile.user)setProfile(await api('guest',{name:saved('name','Tay quạt')}));
      const res=await api('quests/claim',{questId:b.dataset.quest});
      if(res?.profile)setProfile(res.profile);
      const dq=getDailyProg();if(!dq.claimed.includes(b.dataset.quest))dq.claimed.push(b.dataset.quest);save('dailyProg',dq);
      home();toast('Đã nhận thưởng nhiệm vụ hôm nay!');return;
    }
    if(b.dataset.item){
      b.disabled=true;const old=profile;
      if(!profile.user)setProfile(await api('guest',{name:saved('name','Tay quạt')}));
      const id=b.dataset.item, itemObj=profile.items.find(i=>i.id===id);
      setProfile(await api('shop/'+(profile.inventory.includes(id)?'equip':'buy'),{itemId:id}));
      const next={...closetPreview};if(itemObj)delete next[itemObj.slot];
      closet(next);toast(old.inventory.includes(id)?'Đã trang bị & giữ nguyên các món khác!':'Đã đổi xu & trang bị!');return;
    }
    if(b.dataset.wheelequip){b.disabled=true;setProfile(await api('shop/equip',{itemId:b.dataset.wheelequip}));b.textContent='Đã trang bị ✓';toast('Đã trang bị ngay!');if(page==='closet')closet(closetPreview);return;}
    switch(b.dataset.act){
      case 'home':home();break; case 'close':closeModal();break;
      case 'wheel':openWheelModal();break;
      case 'gocloset':closeModal();closet({});break;
      case 'clearcombo':closet({});break;
      case 'applycombo':{
        const ids=Object.values(closetPreview).filter(Boolean).map(i=>i.id).filter(id=>profile.inventory?.includes(id));
        if(!ids.length){toast('Hãy đổi xu các món đang thử trước khi lưu bộ phối.');break;}
        b.disabled=true;
        if(!profile.user)setProfile(await api('guest',{name:saved('name','Tay quạt')}));
        setProfile(await api('shop/equip-set',{itemIds:ids}));
        const next={...closetPreview};
        for(const [sl,it] of Object.entries(next))if(ids.includes(it?.id))delete next[sl];
        closet(next);toast('Đã lưu bộ phối '+ids.length+' món!');break;
      }
      case 'account':if(room){toast('Rời phòng để quản lý tài khoản.');break;}account();break;
      case 'logout':setProfile(await api('logout',{}));closeModal();home();break;
      case 'bot':chooseBot();break;
      case 'botstart':
        botCfg={
          diff:$('#botdiff').value,
          teamSize:Number($('#botTeam').value)===2?2:1,
          ultType:$('#botUlt').value,
          powerups:$('#modPowerups').checked,
          doubleBall:$('#modDouble').checked,
          draftBuffs:$('#modDraft').checked,
          ballScale:Number($('#modScale').value)||1,
          targetScore:Number($('#modScore').value)===5?5:3,
        };
        save('diff',botCfg.diff);save('botCfg',botCfg);
        launchBotFromCfg();break;
      case 'botagain':launchBotFromCfg();break;
      case 'arcade':arcadeModal();break;
      case 'storybrief':{
        const idx=Math.max(0,Math.min(STORY_CHAPTERS.length-1,Number(b.dataset.stage)||0));
        openChapterBrief(idx);break;
      }
      case 'storyfight':
      case 'arcadestart':
      case 'arcadenext':{
        const idx=Math.max(0,Math.min(STORY_CHAPTERS.length-1,Number(b.dataset.stage)||0));
        launchStory(idx);break;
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
  try{setProfile(await api('me'));syncPractice();if(page==='home')home();else if(page==='closet')closet(closetPreview);}catch{}
  if(portable||!invited||!/^[0-9a-f]{6}$/i.test(invited))return;
  if(profileLive&&profile.user&&sessionStorage.getItem('qm.room')===invited){
    try{await api('rooms/'+invited+'/join',{});connectRoom(invited);return;}catch{sessionStorage.removeItem('qm.room');}
  }
  friends(invited);
}
enter();
if(!portable&&'serviceWorker' in navigator){
  const hadController=!!navigator.serviceWorker.controller;
  let reloaded=false;
  navigator.serviceWorker.addEventListener('controllerchange',()=>{
    if(hadController&&!reloaded&&!playing){reloaded=true;location.reload();}
  });
  navigator.serviceWorker.register('/sw.js').then(r=>r.update().catch(()=>{})).catch(()=>{});
}
