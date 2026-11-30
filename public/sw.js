const PREFIX='quatmo-shell-',CACHE=PREFIX+'2.1.0';
const files=['/','/app.css','/app.mjs','/lobby.mjs','/shared/engine.mjs','/court-art.mjs','/court-sound.mjs','/court.css','/court.mjs','/festival.jpg','/map-dinh.jpg','/map-noel.jpg','/map-denlong.jpg','/map-phaohoa.jpg','/map-tramsen.jpg','/map-dinhmay.jpg','/map-nuilua.jpg','/map-bienngoc.jpg','/map-rungtre.jpg','/map-cungtrang.jpg','/map-hoangthanh.jpg','/map-rungdao.jpg','/map-thapset.jpg','/map-samac.jpg','/map-thienha.jpg','/icon.svg','/icon-180.png','/icon-192.png','/icon-512.png','/game.webmanifest','/body.ttf','/headline.ttf','/vendor/phaser.mjs'];

self.addEventListener('install',event=>{
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE).then(c=>c.addAll(files)));
});

self.addEventListener('activate',event=>{
  event.waitUntil(
    caches.keys()
      .then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k))))
      .then(()=>self.clients.claim())
  );
});

self.addEventListener('fetch',event=>{
  const u=new URL(event.request.url);
  if(event.request.method!=='GET'||u.origin!==location.origin||!files.includes(u.pathname))return;
  // Network-first so every deploy updates immediately; cache is fallback for offline play
  event.respondWith(
    fetch(event.request,{cache:'no-cache'}).then(res=>{
      if(res&&res.ok){
        const copy=res.clone();
        caches.open(CACHE).then(c=>c.put(event.request.mode==='navigate'?'/':u.pathname,copy)).catch(()=>{});
      }
      return res;
    }).catch(async()=>{
      const c=await caches.open(CACHE);
      return (await c.match(event.request.mode==='navigate'?'/':u.pathname))||Response.error();
    })
  );
});
