const C='amapp-s1',F=['./','index.html','manifest.webmanifest','ic-192.png','ic-512.png','ic-mask.png'];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||/\.(bin|json)$/.test(u.pathname))return;
const k=e.request.mode==='navigate'?'./':e.request;e.respondWith(caches.open(C).then(async c=>{const o=await c.match(k,{ignoreSearch:true}),n=fetch(e.request.mode==='navigate'?new Request('./',{cache:'no-store'}):e.request).then(r=>{if(r.ok)c.put(k,r.clone());else if(o)throw 0;return r});n.catch(()=>{});if(!o)return n;return Promise.race([n,new Promise(f=>setTimeout(f,3000,o))]).catch(()=>o)}))});
