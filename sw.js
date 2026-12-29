const C='mi2027-v2',F=['./','index.html','app.js','manifest.json','icon-180.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mi2027-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
/* prima la rete, poi la copia salvata se offline o se la rete impiega più di 3 secondi */
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==self.location.origin)return;
e.respondWith((async()=>{const c=await caches.open(C),hit=await c.match(r,{ignoreSearch:true}),net=fetch(r,{cache:'no-cache'}).then(x=>{if(x.ok)e.waitUntil(c.put(r,x.clone()));return x});
if(!hit)return net;
return Promise.race([net.then(x=>x.ok?x:hit,()=>hit),new Promise(s=>setTimeout(()=>s(hit),3000))])})())});
