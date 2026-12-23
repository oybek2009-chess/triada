const prefix='triada:'+self.registration.scope+':', key=prefix+'portfolio4-studio'
const assets=['index.html','studio.js','studio.css','triada.svg','icon32.png','manifest.webmanifest','icon180.png','icon192.png','icon512.png'].map(path=>new URL(path,self.registration.scope).href)
self.addEventListener('install',event=>event.waitUntil(caches.open(key).then(cache=>cache.addAll(assets.map(url=>new Request(url,{cache:"reload"})))).then(()=>self.skipWaiting())))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const name of await caches.keys()) if(name.startsWith(prefix)&&name!==key) await caches.delete(name)
 await clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url)
 url.search=''
 const path=url.href===self.registration.scope?assets[0]:url.href
 if(path.startsWith(self.registration.scope+'img/')&&path.endsWith('.webp')){
 event.respondWith((async()=>{
 const cache=await caches.open(key)
 const saved=await cache.match(path)
 if(saved)return saved
 try{
 const img=await fetch(event.request)
 if(img.ok){await cache.put(path,img.clone());return img}
 }catch{}
 return new Response('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><text x="200" y="200" text-anchor="middle" font-size="22">TRIADA / OFLAYN</text></svg>',{headers:{'Content-Type':'image/svg+xml'}})
 })())
 return
 }
 if(event.request.method!=='GET'||!assets.includes(path))return
 event.respondWith((async()=>{
 const cache=await caches.open(key)
 if(self.navigator.onLine===false){const saved=await cache.match(path);if(saved)return saved}
 try{
 const response=await fetch(path,{cache:'no-cache',signal:AbortSignal.timeout(4000)})
 if(response.ok){await cache.put(path,response.clone());return response}
 return await cache.match(path)||response
 }catch{return await cache.match(path)||Response.error()}
 })())
})
