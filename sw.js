/* 한 번 연 폰은 인터넷이 없어도 다시 열리게 한다. 저장소(script.google.com) 답은 절대 담아 두지 않는다 */
const C='ifap-2f86464510',MY=['./','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(MY)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!=='ifap-font').map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
 if(u.host==='cdn.jsdelivr.net'){e.respondWith(caches.open('ifap-font').then(async c=>await c.match(e.request)||fetch(e.request).then(r=>{if(r.ok||r.type==='opaque')c.put(e.request,r.clone());return r;})));return;}
 if(u.origin!==location.origin)return;
 e.respondWith((async()=>{const c=await caches.open(C),key=e.request.mode==='navigate'?'./':e.request,old=await c.match(key);/* 브라우저가 10분쯤 옛 화면을 들고 있으므로 늘 새것인지 물어본다(2026-12-29) */const net=fetch(new Request(key==='./'?'./':e.request.url,{cache:'no-cache',credentials:'same-origin'})).then(r=>{if(r.ok)c.put(key,r.clone());return r;});if(!old)return net;return Promise.race([net.catch(()=>old),new Promise(y=>setTimeout(()=>y(old),3000))]);})());});
