const assert=require('node:assert/strict')
const vm=require('node:vm')
const fs=require('node:fs')
const {lessons}=JSON.parse(fs.readFileSync('index.html','utf8').match(/id="data".*?>(.*?)<\/script>/s)[1])
const code=fs.readFileSync('consola.js','utf8').replace("await import('./webllm.mjs')","web")
async function check(gpu){
 const calls=[]
 const generate=messages=>{
  calls.push(messages)
  return {choices:[{message:{content:'Respuesta '+calls.length}}]}
 }
 class Worker{
  postMessage(data){
   const result=data.type==='load'?{ready:true}:generate(data.messages)
   queueMicrotask(()=>this.onmessage({data:result}))
  }
  terminate(){}
 }
 const ctx=vm.createContext({Worker,clearTimeout,setTimeout,
  navigator:{deviceMemory:8,gpu:gpu?{requestAdapter:()=>({features:new Set()})}:null},
  web:{CreateMLCEngine:async()=>({chat:{completions:{create:({messages})=>generate(messages)}},async unload(){}})}
 })
 vm.runInContext(code,ctx)
 const fields={},el=s=>fields[s]??={}
 const reset=ctx.setupTutor({querySelector:el},lessons,()=>48)
 const q=el('#tutor-query'),out=el('.mentor-output')
 q.value='¿Cómo intercalo dos secuencias sin perder sus sobrantes?'
 assert.equal(ctx.lookupTutor(lessons,q.value),null)
 await el('.ai-send').onclick()
 assert.match(out.textContent,/Activar IA|Preguntar en línea/)
 await el('.ai-load').onclick()
 await new Promise(resolve=>setImmediate(resolve))
 assert.equal(out.textContent,'Respuesta 1')
 assert.equal(calls[0].at(-1).content,q.value)
 q.value='range'
 await el('.ai-send').onclick()
 assert.equal(out.textContent,'Respuesta 2')
 assert.equal(calls[1].at(-2).content,'Respuesta 1')
 el('#draft').value='x = 47 ** 2'
 q.value='Revisa mi código'
 await el('.ai-send').onclick()
 assert.ok(calls[2].at(-1).content.includes(el('#draft').value))
 el('.ai-clear').onclick()
 q.value='¿Cómo se redondea una fracción?'
 await el('.ai-send').onclick()
 assert.equal(calls[3].length,2)
 reset(true)
}
Promise.all([check(true),check(false)]).then(()=>console.log('Generation routing OK'))
