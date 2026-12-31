// Page : réseau d'abord. Images, sons, polices et textes : copie locale d'abord.
const V='?v=26',C='amine-26';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','l/en.json'+V,'three.js','t/day1.webp','t/night1.webp','t/relief1.webp','t/clouds1.webp','icon-192.png','f/readex-latin.woff2','f/readex-arabic.woff2','f/amiri.woff2','f/alegreya.woff2'])).then(()=>self.skipWaiting())));
// les textes déjà chargés et les images de la planète (t/, jamais modifiées sans changer de nom) passent dans la nouvelle copie, le reste est effacé
self.addEventListener('activate',e=>e.waitUntil((async()=>{const n=await caches.open(C);for(const k of await caches.keys())if(k!==C){const o=await caches.open(k);for(const r of await o.keys())if(r.url.includes('/l/')&&r.url.endsWith(V)||r.url.includes('/amine/t/'))await n.put(r,await o.match(r));await caches.delete(k)}await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 // seule la page de l'appli est gardée sous « ./ » (pas la page de confidentialité ni les liens partagés)
 const nav=e.request.mode==='navigate',home=new URL('./',self.registration.scope).pathname,put=r=>{if(r.status===200&&(!nav||u.pathname===home)){const c=r.clone();caches.open(C).then(x=>x.put(nav?'./':e.request,c))}return r};
 e.respondWith(nav?fetch(e.request.url,{cache:'no-cache'}).then(put).catch(()=>caches.match('./')):caches.match(e.request).then(r=>r||fetch(e.request).then(put)))});
self.addEventListener('push',e=>{const d=e.data?.json()||{};e.waitUntil(self.registration.showNotification('Amine',{body:d.body,tag:d.tag,icon:'icon-192.png',badge:'badge.png',vibrate:[25],data:{url:d.url||'./'}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=new URL(e.notification.data?.url||'./',self.registration.scope).href;e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(w=>{const c=w[0];if(c)return c.navigate(u).then(x=>(x||c).focus()).catch(()=>c.focus());return self.clients.openWindow(u)}))});
