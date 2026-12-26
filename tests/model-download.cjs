const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')

const source = fs.readFileSync('tutor-cpu.mjs', 'utf8')
  .split('let model,controller')[0]
  .replace(/^import .*$/m, '')
  .replace('import.meta.url', '"https://course.example/tutor-cpu.mjs"')
  .replace('491400064', '18')
  .replace('80*1024*1024', '10')
  .replace('8*1024*1024', '4')

const saved = new Map()
const requests = []
let disconnect = true
const data = 'abcdefghijklmnopqr'
const context = vm.createContext({
  URL, Response, File, TypeError, AbortController,
  caches:{open:async()=>({
    match:async key=>saved.get(key)?.clone(),
    put:async(key,response)=>saved.set(key,response),
  })},
  postMessage(){},
  setTimeout:(callback,delay)=>delay<60000?setTimeout(callback,0):null,
  clearTimeout,
  async fetch(url,{headers}){
    const part = Number(url.slice(-2))
    const [,from,to] = headers.Range.match(/^bytes=(\d+)-(\d+)$/).map(Number)
    requests.push([part,from,to])
    if(part===0&&from===4&&disconnect)throw new TypeError('network')
    const bytes=data.slice(part*10,part*10+10)
    return new Response(bytes.slice(from,to+1),{
      status:206,headers:{'Content-Range':`bytes ${from}-${to}/${bytes.length}`},
    })
  },
})
vm.runInContext(source,context)

async function main(){
  await assert.rejects(context.downloadModel(),/Se interrumpió la conexión/)
  assert.deepEqual(requests,[[0,0,3],[0,4,7],[0,4,7],[0,4,7]])
  requests.length=0
  disconnect=false
  const model=await context.downloadModel()
  assert.equal(await model.text(),data)
  assert.deepEqual(requests,[[0,4,7],[0,8,9],[1,0,3],[1,4,7]])
  requests.length=0
  assert.equal(await (await context.downloadModel()).text(),data)
  assert.deepEqual(requests,[])
  console.log('Reintento, reanudación, reconstrucción y caché del modelo verificados')
}
main().catch(error=>{console.error(error);process.exitCode=1})
