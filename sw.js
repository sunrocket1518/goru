// 이사 안내: 저장해 둔 옛 화면을 지우고, 열려 있는 탭을 안내 화면으로 바꿔요 (m=숫자는 브라우저 캐시를 피하려는 표시)
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())await caches.delete(k);await self.clients.claim();const cs=await self.clients.matchAll({type:'window'});await Promise.all(cs.map(c=>{const u=new URL(c.url);u.searchParams.set('m',Date.now());return c.navigate(u.href).catch(()=>{})}));await self.registration.unregister()})()));
