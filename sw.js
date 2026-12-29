const C='logbook-v35',FILES=['./','index.html','manifest.json','plane-logo.png'];
self.oninstall=e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))))};
self.onactivate=e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('logbook-')&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim()));
self.onfetch=e=>{if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))
e.respondWith(caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))};
