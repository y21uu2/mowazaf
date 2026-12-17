const CORE='mowazaf-core-v3', AUD='mowazaf-audio-v3';
const CORE_FILES=['mowazaf2.html','manifest.json','audiolist.json'];
self.addEventListener('install',e=>{e.waitUntil((async()=>{
  const c=await caches.open(CORE);
  for(const f of CORE_FILES){try{await c.add(new Request(f,{cache:'reload'}))}catch(_){}}
  await self.skipWaiting();
})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
  for(const k of await caches.keys()) if(k!==CORE&&k!==AUD) await caches.delete(k);
  await self.clients.claim();
  prefetchAll();
})())});
async function prefetchAll(){
  let list=[]; try{const r=await caches.open(CORE).then(c=>c.match('audiolist.json')); list=(await r.json()).files}catch(_){return}
  const c=await caches.open(AUD);
  for(let i=0;i<list.length;i+=6){
    await Promise.all(list.slice(i,i+6).map(async f=>{
      const u=new URL(f,self.registration.scope).href;
      if(await c.match(u)) return;
      try{const res=await fetch(u); if(res.ok) await c.put(u,res)}catch(_){}
    }));
  }
}
async function cacheFirst(req,key){
  const c=await caches.open(AUD);
  const hit=await c.match(key); if(hit) return hit;
  try{const res=await fetch(req); if(res.ok) c.put(key,res.clone()); return res}
  catch(_){return new Response('',{status:504,statusText:'offline'})}
}
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET') return;
  const u=new URL(req.url);
  if(u.origin!==location.origin) return;
  if(req.mode==='navigate'){
    const key=u.origin+u.pathname;
    e.respondWith((async()=>{
      try{
        const res=await fetch(req);
        if(res.ok){const c=await caches.open(CORE); c.put(key,res.clone())}
        return res;
      }catch(_){
        const c=await caches.open(CORE);
        return (await c.match(key))||(await c.match(u.origin+self.registration.scope+'mowazaf2.html'))||new Response('',{status:504});
      }
    })());
    return;
  }
  const key=u.origin+u.pathname;
  if(/\.(mp3|m4a|wav)$/i.test(u.pathname)){ e.respondWith(cacheFirst(req,key)); return; }
  if(/\.(json|css|js|png|webp|svg|html)$/i.test(u.pathname)){
    e.respondWith((async()=>{
      const c=await caches.open(CORE); const hit=await c.match(key);
      if(hit) return hit;
      try{const res=await fetch(req); if(res.ok) c.put(key,res.clone()); return res}catch(_){return new Response('',{status:504})}
    })());
  }
});
self.addEventListener('message',e=>{ if(e.data&&e.data.type==='prefetch') prefetchAll(); });
