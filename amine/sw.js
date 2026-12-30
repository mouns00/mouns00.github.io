// Page : réseau d'abord. Images, sons et polices : copie locale d'abord.
const C='amine-15';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','three.js','day.webp','night.webp','maps.webp','sky.webp','logo.webp','icon-192.png','f/readex-latin.woff2','f/readex-arabic.woff2','f/amiri.woff2','f/corm.woff2'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const put=r=>{if(r.ok&&r.status===200){const c=r.clone();caches.open(C).then(x=>x.put(e.request.mode==='navigate'?'./':e.request,c))}return r};
 e.respondWith(e.request.mode==='navigate'?fetch(e.request.url,{cache:'no-cache'}).then(put).catch(()=>caches.match('./')):caches.match(e.request).then(r=>r||fetch(e.request).then(put)))});
self.addEventListener('push',e=>{const d=e.data?.json()||{};e.waitUntil(self.registration.showNotification('Amine',{body:d.body,tag:d.tag,icon:'icon-192.png',badge:'icon-192.png',vibrate:[25],data:{url:d.url||'./'}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=new URL(e.notification.data?.url||'./',self.registration.scope).href;e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(w=>{const c=w[0];if(c)return c.navigate(u).then(x=>(x||c).focus()).catch(()=>c.focus());return self.clients.openWindow(u)}))});
