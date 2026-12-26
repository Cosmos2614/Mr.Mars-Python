// @wllama/wllama 2.3.7, single-thread WASM. The vendored build uses self.location.href
// in place of document.baseURI so it can resolve URLs in this dedicated worker.
import {Wllama} from './vendor/wllama/index.mjs'
const modelDirectory=new URL('./models/qwen-coder/',import.meta.url)
const modelSize=491400064
const partSize=80*1024*1024
async function downloadModel(){
 const cache=await caches.open('mr-mars-qwen-ebb2015').catch(()=>null)
 const parts=[]
 let loaded=0
 while(loaded<modelSize){
  const url=new URL('part-'+String(parts.length).padStart(2,'0'),modelDirectory).href
  const expected=Math.min(partSize,modelSize-loaded)
  let part=await (await cache?.match(url))?.blob()
  if(part?.size!==expected){
   const response=await fetch(url)
   if(!response.ok)throw Error('No se pudo descargar una parte del modelo.')
   part=await response.blob()
   if(part.size!==expected)throw Error('Descarga del modelo incompleta.')
   if(cache)await cache.put(url,new Response(part)).catch(()=>{})
  }
  parts.push(part)
  loaded+=part.size
  postMessage({progress:Math.floor(100*loaded/modelSize)})
 }
 return new File(parts,'qwen2.5-coder-0.5b-instruct-q4_k_m.gguf')
}
let model,controller
self.onmessage=async ({data})=>{
 try{
  if(data.type==='interrupt')return controller?.abort()
  if(data.type==='load'){
   model=new Wllama({'single-thread/wllama.wasm':new URL('./vendor/wllama/wllama.wasm',import.meta.url).href})
   const weights=await downloadModel()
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
 }catch(e){console.warn(e.message);postMessage({failed:true})}
}
