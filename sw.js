var CACHE='ramadan-v12';
var ASSETS=['./','./index.html','./app.css','./ramadan.js','./data.js','./manifest.webmanifest','./adhan.mp3','./adhan-ali.mp3','./mosque-azhar.webp','./mosque-sultan.webp','./mosque-amr.webp','./mosque-hussein.webp','./mosque-rifai.webp','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
var REMOTE_SOUNDS=[
  'https://archive.org/download/hanyelbaik1971_hotmail_201307/%25D8%25A3%25D8%25B0%25D8%25A7%25D9%2586%20%25D8%25A7%25D9%2584%25D8%25B4%25D9%258A%25D8%25AE%20%25D8%25B9%25D9%2584%25D9%258A%20%25D9%2585%25D8%25AD%25D9%2585%25D9%2588%25D8%25AF.mp3',
  'https://upload.wikimedia.org/wikipedia/commons/7/7d/The_Adhan_-_Muslim_Call_to_Prayer_-_Aaqib_Azeez.mp3'
];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){
    return c.addAll(ASSETS).then(function(){
      return Promise.all(REMOTE_SOUNDS.map(function(u){
        return fetch(u,{mode:'no-cors'}).then(function(r){return c.put(u,r)}).catch(function(){});
      }));
    });
  }).then(function(){return self.skipWaiting()}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==CACHE}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}));
});
self.addEventListener('fetch',function(e){
  var req=e.request;
  if(req.method!=='GET') return;
  var url=new URL(req.url);
  if(url.hostname==='api.aladhan.com'){
    e.respondWith(fetch(req).then(function(r){
      var copy=r.clone();
      caches.open(CACHE).then(function(c){c.put(req,copy)});
      return r;
    }).catch(function(){return caches.match(req)}));
    return;
  }
  if(url.origin!==location.origin){
    if(REMOTE_SOUNDS.indexOf(req.url)>=0){
      e.respondWith(caches.match(req).then(function(hit){return hit||fetch(req)}));
    }
    return;
  }
  e.respondWith(caches.match(req).then(function(hit){
    if(hit) return hit;
    return fetch(req).then(function(r){
      var copy=r.clone();
      caches.open(CACHE).then(function(c){c.put(req,copy)});
      return r;
    }).catch(function(){
      if(req.mode==='navigate') return caches.match('./index.html');
    });
  }));
});

self.addEventListener('periodicsync',function(e){
  if(e.tag!=='wird-reminder') return;
  e.waitUntil(self.registration.showNotification('ورد القرآن',{body:'افتح تطبيق رمضان وكمّل ورد النهاردة',icon:'./icon-192.png',badge:'./icon-192.png',tag:'wird',dir:'rtl',lang:'ar'}));
});
self.addEventListener('notificationclick',function(e){
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type:'window'}).then(function(cs){
    for(var i=0;i<cs.length;i++){ if('focus' in cs[i]) return cs[i].focus() }
    if(self.clients.openWindow) return self.clients.openWindow('./#wird');
  }));
});
