// Service worker: aplikasi tetap bisa dibuka tanpa internet.
// Naikkan angka versi di bawah jika ingin memaksa cache lama dibuang.
const V='rin-v23';
const CORE=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// Hanya simpan respons sukses; jangan timpa cache bagus dengan 404/500.
const save=(r,res)=>{if(res&&(res.ok||res.type==='opaque')){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp)).catch(()=>{})}return res};
const off=r=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?caches.match('./index.html'):Response.error()));
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(u.origin===location.origin){
    // Online: ambil versi terbaru (lewati cache HTTP). Gagal/lambat/error server: pakai cache.
    e.respondWith(Promise.race([fetch(u.href,{cache:'no-cache'}).then(res=>res.ok?save(r,res):Promise.reject(res.status)),new Promise((_,j)=>setTimeout(j,4000))]).catch(()=>off(r)));
  }else if(/fonts\.(googleapis|gstatic)\.com$/.test(u.host)){
    e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>save(r,res))));
  }
});
