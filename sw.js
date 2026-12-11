var C="curling-v5",F=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.keys().then(function(keys){
  var legacy=keys.some(function(k){return /^curling-v[1-4]$/.test(k)});
  return caches.open(C).then(function(c){return c.addAll(F.map(function(f){return new Request(f,{cache:"reload"})}))})
    .then(function(){if(legacy)return self.skipWaiting()});
}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}));self.clients.claim()});
self.addEventListener("fetch",function(e){e.respondWith(caches.match(e.request).then(function(r){return r||fetch(e.request)}))});
self.addEventListener("message",function(e){if(e.data&&e.data.type==="SKIP_WAITING")e.waitUntil(self.skipWaiting())});
