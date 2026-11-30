import http from 'node:http';
import { readFile,stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import {networkInterfaces} from 'node:os';
import {createServer as createHttpsServer} from 'node:https';
import QRCode from 'qrcode';
import {createStore,fail} from './server/store.mjs';
import {createRooms} from './server/rooms.mjs';
import {offlineGame} from './server/offline.mjs';
const base=fileURLToPath(new URL('.',import.meta.url));
const store=await createStore({databaseUrl:process.env.DATABASE_URL,dbPath:process.env.DB_PATH||path.join(base,'data/game.sqlite')});
const rooms=createRooms(store), attempts=new Map();
const token=req=>(req.headers.cookie||'').split(';').map(s=>s.trim()).find(s=>s.startsWith('qm_session='))?.slice(11);
const isHttps=req=>Boolean(req.socket.encrypted||process.env.COOKIE_SECURE==='1'||String(req.headers['x-forwarded-proto']||'').split(',')[0].trim()==='https');
const cookie=(req,t,age)=>'qm_session='+t+'; HttpOnly; Path=/; SameSite=Lax; Max-Age='+age+(isHttps(req)?'; Secure':'');
const clientIp=req=>(process.env.TRUST_PROXY==='1'||process.env.COOKIE_SECURE==='1')&&req.headers['x-forwarded-for']?String(req.headers['x-forwarded-for']).split(',')[0].trim():req.socket.remoteAddress;
function checkOrigin(req){return !req.headers.origin||new URL(req.headers.origin).host===req.headers.host;}
function limit(req,group,max){const key=clientIp(req)+'|'+group,now=Date.now();let a=attempts.get(key);if(!a||a.until<now){a={n:0,until:now+60000};attempts.set(key,a);}if(++a.n>max)fail('Quá nhiều yêu cầu. Thử lại sau một phút.',429);}
setInterval(()=>{for(const [k,v] of attempts)if(v.until<Date.now())attempts.delete(k);},60000).unref();
async function body(req){let raw='';for await(const b of req){raw+=b;if(raw.length>7000)fail('Yêu cầu quá lớn.',413);}try{return JSON.parse(raw||'{}')||{};}catch{fail('Dữ liệu không hợp lệ.');}}
function json(res,status,data){res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});res.end(JSON.stringify(data));}
const mime={'.html':'text/html; charset=utf-8','.mjs':'text/javascript','.js':'text/javascript','.css':'text/css','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.ttf':'font/ttf','.webmanifest':'application/manifest+json'};
function inviteOrigin(req){
  const host=req.headers.host||'';
  if(!/^[a-z0-9.:[\]-]+$/i.test(host))fail('Host không hợp lệ.');
  const protocol=isHttps(req)?'https:':'http:';
  const u=new URL(protocol+'//'+host);
  if(['localhost','127.0.0.1','[::1]'].includes(u.hostname)){
    const entries=Object.entries(networkInterfaces()).filter(([name])=>!/virtual|vethernet|vmware|loopback|docker|wsl/i.test(name))
      .sort(([a],[b])=>Number(/wi-?fi|wlan/i.test(b))-Number(/wi-?fi|wlan/i.test(a)));
    const ips=entries.flatMap(([,list])=>list).filter(net=>net.family==='IPv4'&&!net.internal);
    if(ips.length)u.hostname=ips[0].address;
  }
  return u.origin;
}
const handle=async(req,res)=>{
  try{const url=new URL(req.url,'http://localhost'),p=url.pathname,post=req.method==='POST';
    res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Referrer-Policy','same-origin');
    if(p==='/healthz'&&!post)return json(res,200,{ok:true,db:store.kind});
    if(p.startsWith('/api/')){
      if(post&&!checkOrigin(req))fail('Origin không hợp lệ.',403);
      let id=await store.fromToken(token(req));const b=post?await body(req):{};
      if(p==='/api/me'&&!post)return json(res,200,await store.profile(id));
      if(post&&['/api/guest','/api/register','/api/login','/api/logout'].includes(p)){
        limit(req,'auth',45);
        if(p==='/api/logout'){if(id)rooms.leaveUser(id);await store.revoke(token(req));res.setHeader('Set-Cookie',cookie(req,'',0));return json(res,200,await store.profile(null));}
        const name=String(b.name||'Tay quạt').trim().slice(0,24)||'Tay quạt',username=String(b.username||'').trim().toLowerCase();
        if(p==='/api/guest'&&id)return json(res,200,await store.profile(id));
        if(p==='/api/guest')id=await store.guest(name);
        if(p==='/api/register')id=await store.register(id,username,b.password,name);
        if(p==='/api/login'){const next=await store.login(username,b.password);if(id&&id!==next)rooms.leaveUser(id);id=next;}
        await store.revoke(token(req));res.setHeader('Set-Cookie',cookie(req,await store.session(id),30*86400));return json(res,200,await store.profile(id));
      }
      if(!id)fail('Hãy chọn biệt danh để tiếp tục.',401);
      if(p==='/api/history'&&!post)return json(res,200,{matches:await store.history(id)});
      if(p==='/api/practice'&&post){limit(req,'practice',80);await store.botResult(id,b);return json(res,200,{ok:true,profile:await store.profile(id)});}
      if(p==='/api/wheel/spin'&&post){limit(req,'wheel',35);return json(res,200,await store.spinWheel(id));}
      if(p==='/api/quests/claim'&&post){limit(req,'quests',30);return json(res,200,{ok:true,profile:await store.claimQuest(id,b.questId)});}
      if(post&&['/api/shop/buy','/api/shop/equip'].includes(p))return json(res,200,await store.shop(id,b.itemId,p.endsWith('buy')));
      if(p==='/api/shop/unequip'&&post)return json(res,200,await store.unequip(id,b.slot));
      if(p==='/api/shop/equip-set'&&post)return json(res,200,await store.equipSet(id,b.itemIds));
      if(p==='/api/rooms'&&post)return json(res,200,await rooms.create(id,b.mapId));
      if(p==='/api/rooms/leave'&&post){rooms.leaveUser(id);return json(res,200,{});}
      if(/^\/api\/rooms\/[A-F0-9]{6}\/join$/.test(p)&&post)return json(res,200,await rooms.join(id,p.split('/')[3]));
      if((p==='/api/qr'||p==='/api/invite')&&!post){const code=url.searchParams.get('room');if(rooms.member(id)?.code!==code)fail('Không tìm thấy phòng.',404);
        const link=inviteOrigin(req)+'/?room='+code;
        if(p==='/api/invite')return json(res,200,{link});
        const img=await QRCode.toBuffer(link,{width:220,margin:2});res.writeHead(200,{'Content-Type':'image/png','Cache-Control':'no-store'});return res.end(img);}
      fail('Không tìm thấy.',404);
    }
    if(req.method!=='GET'&&req.method!=='HEAD')fail('Method not allowed.',405);
    if(p==='/offline.html'){
      const bytes=await offlineGame();res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Content-Disposition':'attachment; filename="Quat-Mo-Offline.html"','Content-Length':bytes.length});res.end(req.method==='HEAD'?undefined:bytes);return;
    }
    if(p==='/vendor/phaser.mjs'){
      const bytes=await readFile(path.join(base,'node_modules/phaser/dist/phaser.esm.min.js'));
      res.writeHead(200,{'Content-Type':'text/javascript','Cache-Control':'no-cache'});res.end(req.method==='HEAD'?undefined:bytes);return;
    }
    const shared=p.startsWith('/shared/'),dir=path.join(base,shared?'shared':'public');const f=path.resolve(dir,'.'+decodeURIComponent(shared?p.slice(7):p==='/'?'/index.html':p));
    if(!f.startsWith(dir+path.sep))fail('Không tìm thấy.',404);
    try{if(!(await stat(f)).isFile())fail('Không tìm thấy.',404);const data=await readFile(f);res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-cache'});res.end(req.method==='HEAD'?undefined:data);}catch{fail('Không tìm thấy.',404);}
  }catch(e){if(!res.headersSent)json(res,e.status||500,{error:e.status?e.message:'Máy chủ gặp lỗi.'});if(!e.status)console.error(e);}
};
const srv=process.env.TLS_CERT&&process.env.TLS_KEY
  ?createHttpsServer({cert:await readFile(process.env.TLS_CERT),key:await readFile(process.env.TLS_KEY)},handle)
  :http.createServer(handle);
srv.on('upgrade',async(req,socket,head)=>{try{const u=new URL(req.url,'http://localhost'),id=await store.fromToken(token(req));if(!id||!checkOrigin(req)||u.pathname!=='/ws')return socket.destroy();rooms.upgrade(req,socket,head,id,u.searchParams.get('room'));}catch{socket.destroy();}});
srv.listen(Number(process.env.PORT||4173),process.env.HOST||'0.0.0.0',()=>console.log('Quạt Mo · http://localhost:'+srv.address().port+' · DB: '+store.kind));
function stop(){rooms.close();srv.close(async()=>{await store.close();process.exit(0);});}
process.on('SIGINT',stop);process.on('SIGTERM',stop);
