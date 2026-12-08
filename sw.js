// SAS service worker. Scope: this site root only (/sas/).
const V="sas-v4",CORE=["./","index.html","manifest.webmanifest","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","art/hero.jpg","art/robot.png","art/ic-check.svg","art/ic-star.svg","art/ic-target.svg","books/cover-openstax.png","icons/logo-w.png","icons/logo-n.png","js/courses2.js","css/tokens.css","css/base.css","css/layout.css","css/components.css","js/main.js","js/config.js","js/i18n.js","js/data.js","js/ui.js","js/forms.js","js/content.js","js/pages/shared.js","js/pages/home.js","js/pages/life.js","js/pages/workspace.js","js/pages/learning.js","js/pages/knowledge.js","js/pages/ai.js","js/pages/analytics.js","js/pages/settings.js"];
const CDN=["https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>Promise.all([...CORE.map(u=>c.add(u).catch(()=>0)),...CDN.map(u=>fetch(u,{mode:"no-cors"}).then(r=>c.put(u,r)).catch(()=>0))])))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("sas-")&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
 if(u.hostname.endsWith("supabase.co"))return; // data always live, never cached by the worker
 if(u.origin!==location.origin){e.respondWith(caches.match(r).then(h=>h||fetch(r).then(x=>{const k=x.clone();caches.open(V).then(c=>c.put(r,k));return x}).catch(()=>h)));return}
 // same-origin: network first with 3s timeout, then cache (fast offline start)
 const net=fetch(r).then(x=>{if(x.ok){const k=x.clone();caches.open(V).then(c=>c.put(r,k))}return x});
 const wait=new Promise(res=>setTimeout(()=>res(null),3000));
 e.respondWith(Promise.race([net.catch(()=>null),wait]).then(x=>x||caches.match(r,{ignoreSearch:true}).then(h=>h||net.catch(()=>caches.match(r.mode==="navigate"?"index.html":r)))))});
