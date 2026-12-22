// 이사 안내: 저장해 둔 옛 화면을 지우고, 열려 있는 탭을 새로 고쳐 안내 화면을 보여 줘요
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())await caches.delete(k);await self.clients.claim();const cs=await self.clients.matchAll({type:'window'});await Promise.all(cs.map(c=>c.navigate(c.url).catch(()=>{})));await self.registration.unregister()})()));
