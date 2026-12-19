const CACHE='serpientes-escaleras-v1';
const FILES=['./','./index.html','./manifest.json','./privacidad.html','./icon-192.png','./icon-512.png','./icon-192-maskable.png','./icon-512-maskable.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.allSettled(FILES.map(f=>c.add(f)))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);const pagina=e.request.mode==='navigate'||u.pathname.endsWith('.html')||u.pathname.endsWith('manifest.json');
if(pagina){e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)))}
else{e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))}});
