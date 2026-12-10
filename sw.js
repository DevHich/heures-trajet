/* Service worker : l'appli marche sans réseau.
   Changez VERSION à chaque mise à jour de index.html pour vider l'ancien cache. */
var VERSION='heures-trajet-v2';
var FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png','apple-touch-icon.png'];

self.addEventListener('install',function(e){
  e.waitUntil(caches.open(VERSION).then(function(c){return c.addAll(FILES);}).then(function(){return self.skipWaiting();}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.filter(function(k){return k!==VERSION;}).map(function(k){return caches.delete(k);}));
  }).then(function(){return self.clients.claim();}));
});
/* Réseau d'abord (pour recevoir les mises à jour), cache en secours hors connexion. */
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET') return;
  e.respondWith(
    fetch(e.request).then(function(res){
      var copy=res.clone();
      caches.open(VERSION).then(function(c){c.put(e.request,copy);});
      return res;
    }).catch(function(){
      return caches.match(e.request).then(function(r){return r||caches.match('index.html');});
    })
  );
});
