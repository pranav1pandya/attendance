const C='att-v13',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
oninstall=e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting()));
onactivate=e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('att-')&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim()));
// Newest files when online (3 second limit), saved copy when offline.
onfetch=e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith(caches.open(C).then(async c=>{const x=new AbortController(),t=setTimeout(()=>x.abort(),3000);
try{const n=await fetch(r.url,{cache:'no-cache',signal:x.signal});if(!n.ok)throw 0;await c.put(r,n.clone());return n}
catch(err){return await c.match(r,{ignoreSearch:true})||Response.error()}finally{clearTimeout(t)}}))};
