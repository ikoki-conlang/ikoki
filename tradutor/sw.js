// ikoki offline: a rede vem primeiro, para as correcoes chegarem; sem rede, usa a copia guardada.
const C='ikoki-tradutor-1',A=['./','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ikoki-tradutor-')&&x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!='GET'||u.origin!=location.origin)return;
 const pagina=r.mode=='navigate',base=new URL('./',self.registration.scope).pathname;
 if(pagina&&u.pathname!=base&&u.pathname!=base+'index.html')return;
 const chave=pagina?'./':r;
 const guarda=()=>caches.open(C).then(c=>c.match(chave,{ignoreSearch:true}));
 const rede=fetch(r).then(async x=>{if(x.ok&&pagina){const c=await caches.open(C);await c.put('./',x.clone())}return x});
 e.waitUntil(rede.catch(()=>{}));
 if(!pagina){e.respondWith(guarda().then(g=>g||rede));return}
 e.respondWith((async()=>{
  const lenta=new Promise(ok=>setTimeout(ok,4000));
  try{const x=await Promise.race([rede,lenta]);if(x)return x}catch{}
  return await guarda()||rede;
 })());
});
