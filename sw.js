const C='att-v5',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
oninstall=e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting()));
onactivate=e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('att-v10')&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim()));
onfetch=e=>e.respondWith(caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)));
