const CACHE="studio-dsa-v6";
self.addEventListener("install",e=>{
  // Precarica la copia fresca (niente cache HTTP vecchia) e attiva subito.
  e.waitUntil(
    caches.open(CACHE)
      .then(c=>c.addAll(["./","index.html","manifest.json","icon.svg","icon-192.png","icon-512.png"]
        .map(u=>new Request(u,{cache:"reload"}))))
      .then(()=>self.skipWaiting())
  );
});
self.addEventListener("activate",e=>{
  // Cancella tutte le cache vecchie e prendi il controllo delle pagine aperte:
  // la pagina si ricarica da sola una volta (controllerchange in index.html).
  e.waitUntil(
    caches.keys()
      .then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k))))
      .then(()=>self.clients.claim())
  );
});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  const url=new URL(e.request.url);
  const navigazione=e.request.mode==="navigate"||
    url.pathname.endsWith("/")||url.pathname.endsWith("/index.html");
  if(navigazione){
    // Network-first per pagina/index: mai servire l'index vecchio se c'è rete.
    // La copia in cache serve solo offline.
    e.respondWith(
      fetch(e.request,{cache:"no-store"}).then(r=>{
        if(r&&r.ok&&url.origin===self.location.origin){
          const copia=r.clone();
          caches.open(CACHE).then(c=>c.put("index.html",copia)).catch(()=>{});
        }
        return r;
      }).catch(()=>caches.match("index.html",{ignoreSearch:true}))
    );
    return;
  }
  // Altri file: rete prima, cache solo come riserva offline.
  // In cache solo risposte buone della stessa origine (niente API Firebase/Gemini).
  e.respondWith(
    fetch(e.request).then(r=>{
      if(r&&r.ok&&url.origin===self.location.origin){
        const copia=r.clone();
        caches.open(CACHE).then(c=>c.put(e.request,copia)).catch(()=>{});
      }
      return r;
    }).catch(()=>caches.match(e.request,{ignoreSearch:true}))
  );
});
