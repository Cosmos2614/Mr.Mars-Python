// @wllama/wllama 2.3.7, single-thread WASM. The vendored build uses self.location.href
// in place of document.baseURI so it can resolve URLs in this dedicated worker.
import {Wllama} from './vendor/wllama/index.mjs'
const url='https://huggingface.co/Qwen/Qwen2.5-Coder-0.5B-Instruct-GGUF/resolve/main/qwen2.5-coder-0.5b-instruct-q4_k_m.gguf'
let model,controller
self.onmessage=async ({data})=>{
 try{
  if(data.type==='interrupt')return controller?.abort()
  if(data.type==='load'){
   model=new Wllama({'single-thread/wllama.wasm':new URL('./vendor/wllama/wllama.wasm',import.meta.url).href})
   let previous=-1
   await model.loadModelFromUrl(url,{n_ctx:2048,n_threads:1,n_batch:128,
    progressCallback:({loaded,total})=>{
     const progress=Math.floor(100*loaded/total)
     if(Number.isFinite(progress)&&progress!==previous)postMessage({progress:previous=progress})
    }
   })
   postMessage({ready:true})
   return
  }
  controller=new AbortController()
  const prompt=data.messages.map(({role,content})=>'<|im_start|>'+role+'\n'+content.replaceAll('<|','< |')+'<|im_end|>\n').join('')+'<|im_start|>assistant\n'
  const limit=192
  let count=0
  const prefix='Ejemplo en Python 3\n```python\n'
  const content=prefix+await model.createCompletion(prompt+prefix,{nPredict:limit,sampling:{temp:0},useCache:false,abortSignal:controller.signal,
   onNewToken:(_token,_piece,text)=>{if(++count%4===0)postMessage({partial:prefix+text})}
  })
  postMessage({choices:[{message:{content},finish_reason:count>=limit?'length':'stop'}]})
 }catch(e){console.warn(e.message);postMessage({failed:true})}
}
