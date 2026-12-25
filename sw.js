const V='family-v9',FONT='https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;600&family=Noto+Naskh+Arabic&family=Noto+Kufi+Arabic&family=Amiri&family=Lalezar&family=Mirza&family=Aref+Ruqaa&family=Rakkas&family=Markazi+Text&family=Cairo&family=Tajawal&family=Harmattan&display=swap',FILES=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png','./icon-maskable.png'];
// نصب: فایل‌های برنامه + فونت‌ها را برای کار آفلاین ذخیره می‌کند
self.addEventListener('install',e=>{e.waitUntil((async()=>{
  const c=await caches.open(V);await c.addAll(FILES);
  try{const r=await fetch(FONT),css=await r.clone().text();await c.put(FONT,r);
    const urls=[...new Set((css.match(/url\((https:[^)]+)\)/g)||[]).map(u=>u.slice(4,-1)))];
    await Promise.all(urls.map(u=>fetch(u).then(x=>c.put(u,x)).catch(()=>{})))}catch(err){}
  self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// شبکه اول: همیشه نسخه‌ی جدید؛ بدون اینترنت از کش
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(res=>{
    if(res&&(res.ok||res.type==='opaque')){const cp=res.clone();caches.open(V).then(c=>c.put(e.request,cp))}
    return res;
  }).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./index.html'))));
});
