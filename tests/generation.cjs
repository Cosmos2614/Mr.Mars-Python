const assert=require('node:assert/strict')
const vm=require('node:vm')
const fs=require('node:fs')
const {lessons}=JSON.parse(fs.readFileSync('index.html','utf8').match(/id="data".*?>(.*?)<\/script>/s)[1])
const code=fs.readFileSync('consola.js','utf8')
async function check(){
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
 const ctx=vm.createContext({Worker,clearTimeout,setTimeout,navigator:{deviceMemory:8}})
 vm.runInContext(code,ctx)
 const fields={},el=s=>fields[s]??={}
 vm.runInContext(fs.readFileSync('course-progress.js','utf8'),ctx)
 const progress=ctx.courseProgressSummary(Array(8).fill(2147483648),2,lessons.map(lesson=>lesson[0]))
 assert.match(progress,/8 de 256 preguntas correctas/)
 assert.match(progress,/1 de 32 lecciones completas/)
 assert.match(progress,/Para continuar: lección 3/)
 assert.match(ctx.courseProgressSummary(Array(8).fill(4294967295),31),/Curso terminado/)
 assert.equal(ctx.courseProgressSummary(Array(4).fill(0),-1),'')
 const reset=ctx.setupTutor({querySelector:el},lessons,()=>64,undefined,false,()=>progress)
 el('.qwen-progress').checked=true
 const q=el('#tutor-query'),out=el('.mentor-output')
 q.value='¿Qué lección sigue?'
 await el('.ai-send').onclick()
 assert.equal(out.textContent,progress)
 assert.equal(calls.length,0)
 q.value='¿Qué falla en este código?\nfor i in range(1, 4):\n    print(i)'
 await el('.ai-send').onclick()
 assert.match(out.textContent,/No veo fallos de sangría ni de dos puntos/)
 assert.equal(calls.length,0)
 q.value='for i in range(3)'
 await el('.ai-send').onclick()
 assert.match(out.textContent,/Falta «:»/)
 assert.match(out.textContent,/for i in range\(3\):/)
 q.value='¿Qué falla en este código?\nfor i in range(3):\nprint(i)'
 await el('.ai-send').onclick()
 assert.match(out.textContent,/IndentationError en la línea 2/)
 assert.match(out.textContent,/for i in range\(3\):\n    print\(i\)/)
 assert.equal(calls.length,0)
 el('.ai-clear').onclick()
 q.value='¿Cómo intercalo dos secuencias sin perder sus sobrantes?'
 assert.equal(ctx.lookupTutor(lessons,q.value),null)
 await el('.ai-send').onclick()
 assert.match(out.textContent,/activar la IA experimental/i)
 await el('.ai-load').onclick()
 await new Promise(resolve=>setImmediate(resolve))
 assert.equal(out.textContent,'Respuesta 1')
 assert.equal(calls[0].at(-1).content,q.value)
 assert.ok(calls[0][0].content.includes(progress))
 q.value='range'
 await el('.ai-send').onclick()
 assert.equal(out.textContent,'Respuesta 2')
 assert.equal(calls[1].at(-2).content,'Respuesta 1')
 el('#draft').value='x = 47 ** 2'
 q.value='Revisa mi código'
 await el('.ai-send').onclick()
 assert.ok(calls[2].at(-1).content.includes(el('#draft').value))
 el('.qwen-progress').checked=false
 el('.qwen-progress').onchange()
 q.value='¿Cómo se redondea una fracción?'
 await el('.ai-send').onclick()
 assert.equal(calls[3].length,2)
 assert.match(calls[3][0].content,/Solo ayudas con programación/)
 assert.ok(!calls[3][0].content.includes(progress))
 q.value='¿Quién ganó el mundial?'
 await el('.ai-send').onclick()
 assert.equal(calls.length,4)
 assert.match(out.textContent,/tutor de programación/)
 q.value='¿Por qué?'
 await el('.ai-send').onclick()
 assert.equal(calls.length,5)
 assert.equal(calls[4][1].content,'¿Cómo se redondea una fracción?')
 reset(true)
}
check().then(()=>console.log('Generation routing OK'))
