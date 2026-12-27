import assert from 'node:assert/strict'
import vm from 'node:vm'
import fs from 'node:fs'
import worker from '../cloudflare/tutor.mjs'
const origin='https://cosmos2614.github.io',url='https://mr-mars-tutor.example.workers.dev/tutor'
const requests=[]
const landing=await worker.fetch(new Request(new URL('/',url)),{})
assert.equal(landing.status,404)
assert.match(landing.headers.get('content-type'),/application\/json/)
let allowed=true
const env={
 LIMIT:{limit:async()=>({success:allowed})},
 AI:{run:async(model,{messages})=>{requests.push(messages);return {response:'Respuesta simulada'}}}
}
function send(body,from=origin){
 const payload=JSON.stringify(body)
 return worker.fetch(new Request(url,{method:'POST',headers:{Origin:from,'Content-Type':'application/json','Content-Length':String(Buffer.byteLength(payload))},body:payload}),env)
}
assert.equal((await worker.fetch(new Request(url,{method:'OPTIONS',headers:{Origin:origin}}),env)).status,204)
assert.equal((await send({question:'a'},'https://example.org')).status,403)
assert.equal((await send({question:'x'.repeat(801)})).status,400)
assert.equal((await send({question:'x'.repeat(9999)})).status,413)
assert.equal((await send({question:'a',code:'x'.repeat(601)})).status,400)
assert.equal(requests.length,0)
const ctx=vm.createContext({navigator:{deviceMemory:1},AbortController,clearTimeout,setTimeout,
 fetch:(endpoint,opts)=>{assert.equal(endpoint,url);return send(JSON.parse(opts.body))}})
vm.runInContext(fs.readFileSync('consola.js','utf8').replace(/^const cloudEndpoint=.*$/m,"const cloudEndpoint='"+url+"'"),ctx)
const els={},get=k=>els[k]??={}
const reset=ctx.setupTutor({querySelector:get},[],()=>48)
get('#draft').value='x'.repeat(1000)
get('#tutor-query').value='pregunta nueva'
await get('.cloud-send').onclick()
assert.equal(get('.mentor-output').textContent,'Respuesta simulada')
assert.equal(requests[0].at(-1).content,'pregunta nueva')
get('.cloud-code').checked=true
await get('.cloud-send').onclick()
assert.equal(requests[1].at(-1).content.split('\n').at(-1).length,600)
assert.equal(get('.cloud-code').checked,false)
allowed=false
await get('.cloud-send').onclick()
assert.match(get('.mentor-label').textContent,/Límite/)
assert.equal(requests.length,2)
reset(true)
console.log('Cloud contract OK')
