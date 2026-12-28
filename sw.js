const C='dojo-v3';
const F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
// rede primeiro; sem internet, usa a cópia salva
self.addEventListener('fetch',e=>{
  // só guarda arquivos do próprio app, nunca dados do banco
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{
    if(r.ok){const copia=r.clone();caches.open(C).then(c=>c.put(e.request,copia));}
    return r;
  }).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
