const PREFIX='quatmo-shell-',CACHE=PREFIX+'1.7.0';
const files=['/','/app.css','/app.mjs','/lobby.mjs','/shared/engine.mjs','/court-art.mjs','/court-sound.mjs','/court.css','/court.mjs','/festival.jpg','/map-dinh.jpg','/map-noel.jpg','/map-denlong.jpg','/map-phaohoa.jpg','/map-tramsen.jpg','/map-dinhmay.jpg','/icon.svg','/icon-180.png','/icon-192.png','/icon-512.png','/game.webmanifest','/body.ttf','/headline.ttf'];
files.push('/vendor/phaser.mjs');
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(files))));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
  const u=new URL(event.request.url);
  if(event.request.method!=='GET'||u.origin!==location.origin||!files.includes(u.pathname))return;
  event.respondWith(caches.open(CACHE).then(async c=>{
    if(event.request.mode==='navigate')return (await c.match('/'))||fetch(event.request);
    return (await c.match(u.pathname))||fetch(event.request);
  }));
});
