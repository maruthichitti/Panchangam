'use strict';
const CACHE_NAME='telugu-panchangam-v4.0.0';
const ASSETS=['./','./index.html','./manifest.json','./icons/icon-192.png','./icons/icon-512.png','./icons/apple-touch-icon.png'];
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.addAll(ASSETS)));
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  for(const key of await caches.keys())if(key.startsWith('telugu-panchangam-')&&key!==CACHE_NAME)await caches.delete(key);
  await self.clients.claim();
 })());
});
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope))return;
 // HTML is self-contained, so a new page and its new calendar data update together.
 if(req.mode==='navigate'){
  event.respondWith((async()=>{
   try{
    const response=await fetch(req);
    if(response.ok&&(url.pathname===new URL('./',self.registration.scope).pathname||url.pathname===new URL('./index.html',self.registration.scope).pathname)){
     try { const cache=await caches.open(CACHE_NAME); await cache.put(new URL('./index.html',self.registration.scope).href,response.clone()); } catch (_) {}
    }
    return response;
   }catch{
    const cache=await caches.open(CACHE_NAME);
    return (await cache.match(new URL('./index.html',self.registration.scope).href))||(await cache.match('./'))||new Response('Offline',{status:503});
   }
  })());return;
 }
 if(ASSETS.some(asset=>new URL(asset,self.registration.scope).href===url.href)){
  event.respondWith((async()=>{
   const cache=await caches.open(CACHE_NAME);
   return (await cache.match(req))||fetch(req);
  })());
 }
});
