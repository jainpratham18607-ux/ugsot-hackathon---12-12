/* Squad Pass app: offline cache. Pages: network first (fresh), fall back to cache. Photos/scripts: cache first.
   Never touches live sync (ntfy.sh), email, or the /testing folders. */
const V='sp-app-v1',CORE=['./','index.html','manifest.webmanifest','world/bl-prices.js','world/bl-photos.js','app/icon-192.png','app/icon-512.png','app/apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const skip=u=>/ntfy\.sh|emailjs|wa\.me|bucketlistt\.com/.test(u.host)||/\/testing2?\//.test(u.pathname);
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(skip(u))return;
  const same=u.origin===location.origin,cdn=/unpkg\.com|jsdelivr\.net/.test(u.host);if(!same&&!cdn)return;
  if(r.mode==='navigate'||(same&&/\.html?$|\/$/.test(u.pathname))){
    e.respondWith((async()=>{const c=await caches.open(V);try{const net=await Promise.race([fetch(r),new Promise((_,j)=>setTimeout(()=>j('slow'),4000))]);if(net&&net.ok)c.put(r,net.clone());return net}
      catch(_){return (await c.match(r,{ignoreSearch:true}))||(await c.match('index.html'))||Response.error()}})());return}
  e.respondWith((async()=>{const c=await caches.open(V),hit=await c.match(r,{ignoreSearch:same});
    const fresh=fetch(r).then(n=>{if(n&&(n.ok||n.type==='opaque'))c.put(r,n.clone());return n}).catch(()=>null);
    if(hit){if(same&&/\.js$/.test(u.pathname))e.waitUntil(fresh);return hit}return (await fresh)||Response.error()})());
});
