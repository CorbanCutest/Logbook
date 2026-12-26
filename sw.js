const C='logbook-v13',FILES=['./','index.html','manifest.json'];
self.oninstall=e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));
self.onfetch=e=>{if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))
e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))};
