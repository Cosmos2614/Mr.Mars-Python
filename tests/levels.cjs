const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
const ctx=vm.createContext({self:{}})
const drills=vm.runInContext(fs.readFileSync('consola.js','utf8')+';drills',ctx)
vm.runInContext(fs.readFileSync('practica-worker.js','utf8'),ctx)
const {bank,lessons,modules,highlights}=JSON.parse(fs.readFileSync('index.html','utf8').match(/id="data".*?>(.*?)<\/script>/s)[1])
assert.equal(lessons.length,32)
assert.equal(bank.length,lessons.length)
assert.equal(drills.length,lessons.length*2)
assert.equal(modules.length*4,lessons.length)
for(let i=24;i<32;i++){
 assert.equal(bank[i].length,8)
 for(const [p,t,q,options,answer,why] of bank[i]){
  assert.ok(highlights[p+'|'+t],t)
  assert.ok(q&&why&&options[answer])
  assert.equal(new Set(options).size,3)
 }
 for(const j of [i,i+32]){
  const [id,goal,hint,expected,starter,solution]=drills[j]
  assert.equal(id,j)
  const result=ctx.preview(solution,[])
  assert.equal(result.output.trim(),expected,JSON.stringify({j,result}))
  assert.notEqual(ctx.preview(starter,[]).output.trim(),expected)
 }
}
console.log('New levels OK')
for(const [i,inputs] of [[34,[]],[37,[]],[39,['3','9','7']]]){
 const [,,,expected,,solution]=drills[i]
 assert.equal(ctx.preview(solution,inputs).output.trim(),expected)
}
assert.equal(bank.flat().length,256)
for(const [page,topic] of bank.flat()){
 assert.ok(page>=1&&page<=262)
 assert.ok(highlights[page+'|'+topic]?.length)
}
for(const [i, rows] of bank.entries()){
 assert.equal(rows.length,8)
 for(const [page,topic,question,options,right,why,hint] of rows){
  assert.ok(topic && question && why)
  assert.equal(new Set(options).size,3)
  assert.ok(Number.isInteger(right) && right>=0 && right<options.length)
  assert.ok(page>=1 && page<=262)
  if(hint!==undefined)assert.equal(typeof hint,'string')
 }
 if(i<16)assert.ok(rows[7][6]?.length>0)
}
