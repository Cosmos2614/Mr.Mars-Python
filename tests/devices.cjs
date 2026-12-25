const assert=require('node:assert/strict')
const vm=require('node:vm')
const fs=require('node:fs')
const code=fs.readFileSync('consola.js','utf8').replace("await import('./webllm.mjs')","web")
async function check(memory,gpu,expected,fail=false){
 let workers=0,ended=0,probes=0
 class Worker{
  constructor(){workers++}
  postMessage(){queueMicrotask(()=>this.onmessage({data:fail?{failed:true}:{ready:true}}))}
  terminate(){ended++}
 }
 const ctx=vm.createContext({Worker,clearTimeout,setTimeout,
  navigator:{deviceMemory:memory,gpu:{requestAdapter(){
   probes++
   if(gpu==='blocked')throw Error()
   return gpu?{features:new Set()}:null
  }}},
  web:{async CreateMLCEngine(){
   if(gpu==='broken')throw Error()
   return {async unload(){}}
  }}
 })
 vm.runInContext(code,ctx)
 const fields={},el=s=>fields[s]??={}
 const reset=ctx.setupTutor({querySelector:el},[],()=>0)
 await el('.ai-load').onclick()
 assert.match(el('.ai-status').textContent,expected)
 assert.equal(probes,memory<=2?0:1)
 assert.equal(workers,expected.source==='CPU'||fail?1:0)
 reset(true)
 assert.equal(ended,workers)
}
;(async()=>{
 await check(2,true,/poca memoria/)
 await check(8,true,/WebGPU/)
 await check(4,null,/CPU/)
 await check(undefined,'blocked',/CPU/)
 await check(8,'broken',/CPU/)
 await check(4,null,/Fichas/,true)
 console.log('Devices OK')
})()
