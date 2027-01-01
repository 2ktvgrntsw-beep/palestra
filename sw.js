// Rete prima, con copia locale se manca o tarda oltre 3 secondi. La cache ha un prefisso proprio:
// l'origine github.io è condivisa con le altre app dello stesso account.
const PREFISSO='palestra-',CACHE=PREFISSO+'v29',FILE=['./','index.html','manifest.webmanifest','icona-180.png','icona-192.png','icona-512.png','font/barlow-latin-400-normal.woff2','font/barlow-latin-500-normal.woff2','font/barlow-latin-600-normal.woff2','font/barlow-condensed-latin-600-normal.woff2'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILE)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith(PREFISSO)&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  const locale=()=>caches.open(CACHE).then(c=>c.match(e.request,{ignoreSearch:true}));
  const rete=fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(CACHE).then(q=>q.put(e.request,c)))}return r});
  const attesa=new Promise(ok=>setTimeout(ok,3000)).then(locale).then(r=>r||rete);
  e.respondWith(Promise.race([rete,attesa]).catch(()=>locale().then(r=>r||Response.error())));
});
