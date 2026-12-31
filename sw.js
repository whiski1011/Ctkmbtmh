const C='ctkm-6e99ab0b6a',F=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ctkm-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;const hit=()=>caches.open(C).then(c=>r.mode==='navigate'?c.match('./'):c.match(r));e.respondWith(r.mode==='navigate'?fetch(r,{cache:'no-cache'}).then(x=>x.ok?x:hit()).catch(hit):hit().then(x=>x||fetch(r)))});
