// Change the version whenever the files in the offline course change.
const prefix='mr-mars-python-course-'
const version=prefix+'68'
const root=self.registration.scope
const assets=['index.html','faq.html','faq-en.html','course-progress.js','LICENSE-FAQ-PYTHON.txt','estilos.css','tema.css','tema.js','privacidad.js','privacidad.html','curso.js','curso-en.js','i18n.js','explicaciones.js','consola.js','app.js','app.webmanifest',
 'animaciones.js','vendor/aos/aos.js','vendor/aos/aos.css','vendor/lottie/lottie.min.js','vendor/canvas-confetti/confetti.js',
 'vendor/motion/motion.js','vendor/auto-animate/auto-animate.js','vendor/codemirror/codemirror.js','vendor/codemirror/codemirror.css','vendor/codemirror/python.js',
 'vendor/prism/prism-core.min.js','vendor/prism/prism-python.min.js','mars-192.png','mars-512.png','marte.webp','practica-worker.js','pythonlearn.pdf','libro-texto.json',
 ...Array.from({length:38},(_,i)=>'lectura-'+String(i+1).padStart(2,'0')+'.json')]
const paths=new Set(assets.map(name=>new URL(name,root).href))
const pythonCache='mr-mars-pyodide-0.27.7-1'
const pythonPaths=new Set(['python-worker.js', ...[
 'pyodide.js','pyodide.asm.js','pyodide.asm.wasm','python_stdlib.zip','pyodide-lock.json',
 'sqlite3-1.0.0-cp312-cp312-pyodide_2024_0_wasm32.whl',
].map(name=>'vendor/pyodide/'+name)].map(name=>new URL(name,root).href))
self.addEventListener('message',event=>{
 if(event.data?.type!=='save-python'||!event.ports[0])return
 event.waitUntil((async()=>{
  try{
   const cache=await caches.open(pythonCache)
   await cache.addAll([...pythonPaths])
   event.ports[0].postMessage({ok:true})
  }catch{event.ports[0].postMessage({ok:false})}
 })())
})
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
 if(pythonPaths.has(url.href)){
  event.respondWith((async()=>await (await caches.open(pythonCache)).match(url.href)??fetch(req))())
  return
 }
 if(paths.has(url.href))event.respondWith(local(req,url.href))
})
