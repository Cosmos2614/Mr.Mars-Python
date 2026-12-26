// @wllama/wllama 2.3.7, single-thread WASM. The vendored build uses self.location.href
// in place of document.baseURI so it can resolve URLs in this dedicated worker.
import {Wllama} from './vendor/wllama/index.mjs'
const modelDirectory=new URL('./models/qwen-coder/',import.meta.url)
const modelSize=491400064
const partSize=80*1024*1024
const chunkSize=8*1024*1024
const modelCache='mr-mars-qwen-ebb2015'
const hubRevision='https://huggingface.co/Ian26/Qwen_2.5_Coder_0.5B/resolve/fc2cea7d222fdadcc2648e226efc12de85f8b68b/'
const variants={fp16:1266425728,q4_k_m:491400064,q2_k:415182720}

async function fetchChunk(url,start,end,total){
 let failure
 for(let attempt=1;attempt<=3;attempt++){
  const abort=new AbortController()
  const timer=setTimeout(()=>abort.abort(),60000)
  try{
   const response=await fetch(url,{
    headers:{Range:'bytes='+start+'-'+end},signal:abort.signal,cache:'no-store'
   })
   if(response.status===206){
    if(response.headers.get('Content-Range')!=='bytes '+start+'-'+end+'/'+total){
     await response.body?.cancel()
     throw Error('El servidor devolvió un tramo incorrecto.')
    }
    const blob=await response.blob()
    if(blob.size!==end-start+1)throw Error('El tramo llegó incompleto.')
    return {blob,complete:false}
   }
   if(response.status===200&&start===0){
    const blob=await response.blob()
    if(blob.size===total)return {blob,complete:true}
    throw Error('El archivo llegó incompleto.')
   }
   await response.body?.cancel()
   throw Error('El servidor devolvió HTTP '+response.status+'.')
  }catch(error){
   failure=abort.signal.aborted?'La conexión tardó demasiado.':
    error instanceof TypeError?'Se interrumpió la conexión.':error.message
  }finally{clearTimeout(timer)}
  if(attempt<3){
   postMessage({stage:'Reintentando tramo ('+(attempt+1)+'/3)… '+failure})
   await new Promise(resolve=>setTimeout(resolve,750*attempt))
  }
 }
 throw Error(failure)
}

async function downloadModel(variant){
 if(variant&&!Object.hasOwn(variants,variant))throw Error('Variante del modelo desconocida.')
 const filename='qwen2.5-coder-0.5b-instruct-'+(variant||'q4_k_m')+'.gguf'
 const total=variant?variants[variant]:modelSize
 const segmentSize=variant?total:partSize
 const cache=await globalThis.caches?.open(modelCache).catch(()=>null)
 const parts=[]
 let loaded=0
 let cacheWarning=!cache
 const progress=()=>{
  postMessage({progress:Math.floor(100*loaded/total),loaded,total,cacheWarning})
 }
 const read=async key=>{
  try{return await (await cache?.match(key))?.blob()}
  catch{cacheWarning=true}
 }
 const save=async(key,blob)=>{
  try{await cache?.put(key,new Response(blob))}
  catch{cacheWarning=true}
 }
 progress()
 for(let partIndex=0,offset=0;offset<total;partIndex++,offset+=segmentSize){
  const url=variant?new URL(filename,hubRevision).href:new URL('part-'+String(partIndex).padStart(2,'0'),modelDirectory).href
  const size=Math.min(segmentSize,total-offset)
  const stored=await read(url)
  if(stored?.size===size){
   parts.push(stored)
   loaded+=size
   progress()
   continue
  }
  for(let start=0;start<size;start+=chunkSize){
   const end=Math.min(start+chunkSize,size)-1
   const key=url+'?chunk='+start
   let blob=await read(key)
   if(blob?.size!==end-start+1){
    const result=await fetchChunk(url,start,end,size)
    blob=result.blob
    await save(result.complete?url:key,blob)
    if(result.complete){
     parts.push(blob)
     loaded+=size
     progress()
     break
    }
   }
   parts.push(blob)
   loaded+=blob.size
   progress()
  }
 }
 return new File(parts,filename)
}
let model,controller
self.onmessage=async ({data})=>{
 try{
  if(data.type==='interrupt')return controller?.abort()
  if(data.type==='load'){
   let weights
   try{weights=await downloadModel(data.variant??'q4_k_m')}
   catch(error){postMessage({failed:true,message:'Descarga interrumpida. '+error.message+' Vuelve a activar la IA para recuperar lo guardado.'});return}
   postMessage({stage:'Descarga completa · Iniciando Qwen en memoria…'})
   model=new Wllama({'single-thread/wllama.wasm':new URL('./vendor/wllama/wllama.wasm',import.meta.url).href})
   await model.loadModel([weights],{n_ctx:2048,n_threads:1,n_batch:128})
   postMessage({ready:true})
   return
  }
  controller=new AbortController()
  const prompt=data.messages.map(({role,content})=>'<|im_start|>'+role+'\n'+content.replaceAll('<|','< |')+'<|im_end|>\n').join('')+'<|im_start|>assistant\n'
  const limit=192
  let count=0
  const content=await model.createCompletion(prompt,{nPredict:limit,sampling:{temp:0},useCache:false,abortSignal:controller.signal,
   onNewToken:(_token,_piece,text)=>{if(++count%4===0)postMessage({partial:text})}
  })
  postMessage({choices:[{message:{content},finish_reason:count>=limit?'length':'stop'}]})
 }catch(e){
  console.warn(e.message)
  postMessage({failed:true,message:data.type==='load'?'El modelo se descargó, pero el navegador no pudo iniciarlo. Prueba a cerrar otras pestañas o sigue usando las fichas.':undefined})
 }
}
