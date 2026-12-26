// Change the version whenever the files in the offline course change.
const prefix='mr-mars-python-course-'
const version=prefix+'19'
const root=self.registration.scope
const assets=['index.html','estilos.css','curso.js','consola.js','app.js','app.webmanifest',
 'mars-192.png','mars-512.png','marte.png','practica-worker.js','pythonlearn.pdf','libro-texto.json',
 ...Array.from({length:38},(_,i)=>'lectura-'+String(i+1).padStart(2,'0')+'.json')]
const paths=new Set(assets.map(name=>new URL(name,root).href))
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(version)
 await cache.addAll([...paths].map(url=>new Request(url,{cache:'reload'})))
 // Activate only after the new offline files are fully available.
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==version)await caches.delete(key)
 await self.clients.claim()
})()))
async function local(req,url){
 const cached=await (await caches.open(version)).match(url)
 if(!cached)return fetch(req)
 const range=req.headers.get('Range')
 if(!range)return cached
 const match=/^bytes=(\d+)-(\d*)$/.exec(range)
 if(!match)return cached
 const data=await cached.blob()
 const start=Number(match[1]),end=Math.min(Number(match[2]||data.size-1),data.size-1)
 if(start>end)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+data.size}})
 return new Response(data.slice(start,end+1),{status:206,headers:{
  'Content-Range':'bytes '+start+'-'+end+'/'+data.size,'Accept-Ranges':'bytes',
  'Content-Length':String(end-start+1),'Content-Type':data.type
 }})
}
self.addEventListener('fetch',event=>{
 const req=event.request
 if(req.method!=='GET'||!req.url.startsWith(root))return
 const url=new URL(req.url)
 url.search=''
 url.hash=''
 if(url.href===root)url.pathname+='index.html'
 if(paths.has(url.href))event.respondWith(local(req,url.href))
})
