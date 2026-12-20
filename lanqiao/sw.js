/* 蓝桥杯复习站离线缓存：network-first。
   联网时优先拉最新 index.html/data.js 并更新缓存；断网时回退到上次缓存，
   章节/题面/讲解/闪卡可继续看，判题（Judge0）仍需联网。
   只缓存本站同源 GET，绝不缓存判题请求。 */
const CACHE='lq-cache-v5';
const CORE=['./','index.html','data.js','manifest.webmanifest','icon.svg'];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()).catch(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  const url=new URL(e.request.url);
  if(e.request.method!=='GET'||url.origin!==self.location.origin)return;
  e.respondWith(
    fetch(e.request).then(r=>{
      if(r&&r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));}
      return r;
    }).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||caches.match('index.html')))
  );
});
