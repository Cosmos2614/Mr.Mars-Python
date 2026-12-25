// Exercise the shipped WebAssembly worker with a fixed, public test case.
// Never evaluate model output or accept visitor input in CI.
const {chromium}=require('playwright')
const fs=require('node:fs')
const http=require('node:http')
const {execFileSync}=require('node:child_process')
const os=require('node:os')
const path=require('node:path')
const assert=require('node:assert/strict')
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'mars-ci-'))
const weights=process.env.MARS_MODEL||path.join(temp,'model.gguf')
const worker=fs.readFileSync('tutor-cpu.mjs','utf8')
const url=worker.match(/const url='(https:\/\/huggingface.co\/Qwen\/[^']+)'/)[1]
const server=http.createServer((req,res)=>{
 if(req.url==='/')return res.end('<!doctype html><title>Tutor</title>')
 if(req.url==='/tutor-cpu.mjs'){
  res.setHeader('Content-Type','text/javascript')
  return res.end(worker.replace(url,'http://127.0.0.1:'+server.address().port+'/model.gguf'))
 }
 const file=new Map([['/model.gguf',weights],['/vendor/wllama/index.mjs','vendor/wllama/index.mjs'],['/vendor/wllama/wllama.wasm','vendor/wllama/wllama.wasm']]).get(req.url)
 if(!file){res.writeHead(404);return res.end()}
 res.setHeader('Content-Length',fs.statSync(file).size)
 res.setHeader('Content-Type',file.endsWith('.mjs')?'text/javascript':file.endsWith('.wasm')?'application/wasm':'application/octet-stream')
 if(req.method==='HEAD')return res.end()
 fs.createReadStream(file).pipe(res)
})
async function run(){
 if(!process.env.MARS_MODEL)execFileSync('curl',['-fsSL','--retry','2',url,'-o',weights])
 assert.equal(execFileSync('sha256sum',[weights],{encoding:'utf8'}).split(' ')[0],'1d9614638d18024d0fbb36575a15f1302a3adf044df10345688ec4f6e1c4ff32')
 const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/chromium'})
 try{
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  const page=await browser.newPage()
  await page.goto('http://127.0.0.1:'+server.address().port)
  const answer=await page.evaluate(async()=>{
   const worker=new Worker('./tutor-cpu.mjs',{type:'module'})
   function send(message){
    return new Promise((resolve,reject)=>{
     worker.onerror=()=>reject(Error('Worker error'))
     worker.onmessage=({data})=>{
      if(data.failed)reject(Error('Inference failed'))
      if(data.ready||data.choices)resolve(data)
     }
     worker.postMessage(message)
    })
   }
   await send({type:'load'})
   const result=await send({type:'ask',messages:[
    {role:'system',content:'Escribe código Python 3 con print y explica brevemente en español. Para retos da una pista.'},
    {role:'user',content:'¿Cómo invierto la palabra planeta sin usar un bucle?'}
   ]})
   return result.choices[0].message.content
  })
  console.log(JSON.stringify(answer))
  assert.match(answer,/print\s*\(/)
  assert.match(answer,/::\s*-1|reversed\s*\(/)
 }finally{await browser.close()}
}
run().catch(error=>{console.error(error);process.exitCode=1}).finally(()=>{server.close();fs.rmSync(temp,{recursive:true,force:true})})
