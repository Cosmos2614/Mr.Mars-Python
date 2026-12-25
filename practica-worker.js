// Isolated practice worker. Only the teaching subset is interpreted here.
// Tokens are data. No JS evaluation, dynamic imports, DOM, or network calls.
function preview(source,inputs=[]){
 let output='',line=1,budget=40000,capacity=350000,read=0
 const fail=(kind,message)=>{throw {kind,message,line}}
 const unsupported=()=>fail('Python 3','Esta operación requiere la consola completa.')
 const syntax=()=>fail('SyntaxError','Revisa las comillas, los paréntesis y los operadores.')
 const bad=()=>fail('TypeError','Revisa los tipos y los argumentos de la operación.')
 const limit=()=>fail('Límite','El programa supera el límite de la vista rápida. Revisa los bucles y el tamaño de los datos.')
 function charge(n=1){capacity-=n;if(capacity<0||--budget<0||!Number.isFinite(n))limit()}
 const isMap=x=>x instanceof Map, seq=x=>Array.isArray(x)||typeof x==='string'||x instanceof Uint8Array
 const float=x=>new Number(x)
 const numeric=x=>typeof x==='number'||x instanceof Number
 function truth(v){return isMap(v)?v.size>0:seq(v)?v.length>0:numeric(v)?!!Number(v):!!v}
 function show(v,repr=false){
  charge()
  if(v===null)return 'None'
  if(typeof v==='boolean')return v?'True':'False'
  if(typeof v==='string'){charge(v.length);return repr?"'"+v.replaceAll('\\','\\\\').replaceAll("'","\\'").replaceAll('\n','\\n')+"'":v}
  if(numeric(v))return String(v)+(v instanceof Number&&Number.isInteger(+v)?'.0':'')
  if(Array.isArray(v))return (v.tuple?'(':'[')+v.map(x=>show(x,true)).join(', ')+(v.tuple?(v.length===1?',)':')'):']')
  if(isMap(v))return '{'+[...v].map(([k,x])=>show(k,true)+': '+show(x,true)).join(', ')+'}'
  unsupported()
 }
 function items(v){if(isMap(v))return [...v.keys()];if(seq(v))return v;bad()}
 function binary(a,op,b){
  charge()
  if(op==='in')return isMap(b)?b.has(a):seq(b)?b.includes(a):bad()
  if(op==='=='||op==='!='){
   const same=numeric(a)&&numeric(b)?+a===+b:a===b||(Array.isArray(a)&&Array.isArray(b)&&show(a)===show(b))
   return op==='=='?same:!same
  }
  if(op==='+'&&typeof a==='string'&&typeof b==='string'){charge(a.length+b.length);return a+b}
  if(op==='+'&&Array.isArray(a)&&Array.isArray(b)){charge(a.length+b.length);return a.concat(b)}
  if(op==='*'&&typeof b==='string'&&numeric(a))return binary(b,op,a)
  if(op==='*'&&typeof a==='string'&&Number.isInteger(b)){charge(a.length*Math.max(0,b));return a.repeat(Math.max(0,b))}
  if(!numeric(a)||!numeric(b))bad()
  const real=a instanceof Number||b instanceof Number||op==='/'
  a=+a;b=+b
  if(b===0&&['/','//','%'].includes(op))fail('ZeroDivisionError','No puedes dividir entre cero.')
  const fn=new Map([['+',()=>a+b],['-',()=>a-b],['*',()=>a*b],['/',()=>a/b],['//',()=>Math.floor(a/b)],['%',()=>a-Math.floor(a/b)*b],['**',()=>a**b],['<',()=>a<b],['>',()=>a>b],['<=',()=>a<=b],['>=',()=>a>=b]]).get(op)
  if(!fn)unsupported()
  const n=fn()
  if(typeof n==='boolean')return n
  if(!Number.isFinite(n)||Math.abs(n)>Number.MAX_SAFE_INTEGER)unsupported()
  return real?float(n):n
 }
 function lookup(o,i){
  if(isMap(o)){if(!o.has(i))fail('KeyError','No existe la clave '+show(i,true)+'.');return o.get(i)}
  if(!seq(o)||!Number.isInteger(i))bad()
  if(i<0)i+=o.length
  if(i<0||i>=o.length)fail('IndexError','La posición está fuera de la secuencia. Recuerda que los índices empiezan en 0.')
  return o[i]
 }
 function fromJSON(v){
  charge()
  if(Array.isArray(v))return v.map(fromJSON)
  if(v&&typeof v==='object')return new Map(Object.entries(v).map(([k,x])=>[k,fromJSON(x)]))
  return v
 }
 const asModule=obj=>({attrs:new Map(Object.entries(obj))})
 const tuple=a=>Object.assign(a,{tuple:true})
 function member(o,k){
  if(o?.attrs instanceof Map&&o.attrs.has(k))return o.attrs.get(k)
  if(typeof o==='string'){
   const methods=new Map([
    ['strip',()=>o.trim()],['lower',()=>o.toLowerCase()],['upper',()=>o.toUpperCase()],
    ['split',([s])=>s===undefined?(o.trim()?o.trim().split(/\s+/):[]):o.split(s)],
    ['splitlines',()=>o.split(/\r?\n/)],['join',([xs])=>{if(!Array.isArray(xs)||xs.some(x=>typeof x!=='string'))bad();charge(o.length*xs.length+xs.reduce((a,x)=>a+x.length,0));return xs.join(o)}],
    ['encode',([enc='utf-8'])=>enc==='utf-8'?new TextEncoder().encode(o):unsupported()]
   ])
   if(methods.has(k))return methods.get(k)
  }
  if(o instanceof Uint8Array&&k==='decode')return ([enc='utf-8'])=>enc==='utf-8'?new TextDecoder().decode(o):unsupported()
  if(Array.isArray(o)&&!o.tuple&&k==='append')return ([v])=>{o.push(v);return null}
  if(isMap(o)){
   if(k==='items')return ()=>[...o.entries()].map(tuple)
   if(k==='get')return ([i,d=null])=>o.has(i)?o.get(i):d
   if(k==='values')return ()=>[...o.values()]
   if(k==='keys')return ()=>[...o.keys()]
  }
  unsupported()
 }
 const modules=new Map([
  ['math',asModule({ceil:([n])=>Math.ceil(n),floor:([n])=>Math.floor(n),sqrt:([n])=>n<0?fail('ValueError','Raíz de un valor negativo.'):float(Math.sqrt(n)),hypot:a=>float(Math.hypot(...a)),pi:Math.PI})],
  ['unittest',asModule({TestCase:()=>asModule({assertEqual:([a,b])=>{if(!binary(a,'==',b))fail('AssertionError','Los valores son distintos.');return null}})})],
  ['re',asModule({findall:([pat,text])=>{
   const re=new Map([['\\d+',/\d+/g],['[A-Z]',/[A-Z]/g],['M\\d+',/M\d+/g],['\\bM\\d{2}\\b',/\bM\d{2}\b/g],['M\\d{2}',/M\d{2}/g],['\\d',/\d/g],['[a-z]',/[a-z]/g]]).get(pat)
   return re?text.match(re)||[]:unsupported()
  }})],
  ['io',asModule({StringIO:([text])=>{const lines=text.match(/[^\n]*\n|[^\n]+$/g)||[];return Object.assign(lines,asModule({read:()=>lines.splice(0).join(''),readline:()=>lines.shift()||''}))}})],
  ['urllib.parse',asModule({urlparse:([s])=>{const u=new URL(s);return asModule({path:u.pathname,query:u.search.slice(1),netloc:u.host,scheme:u.protocol.slice(0,-1)})},parse_qs:([s])=>{const m=new Map();for(const [k,v] of new URLSearchParams(s)){if(!m.has(k))m.set(k,[]);m.get(k).push(v)}return m}})],
  ['json',asModule({loads:([s])=>fromJSON(JSON.parse(s)),dumps:([v])=>JSON.stringify(v,(key,x)=>{charge(typeof x==='string'?x.length:1);return isMap(x)?Object.fromEntries(x):x})})]
 ])
 const global=new Map(Object.entries({
  True:true,False:false,None:null,__name__:'__main__',
  print:(a,kw)=>{if([...kw.keys()].some(k=>!['sep','end'].includes(k)))unsupported();const sep=kw.get('sep')??' ',end=kw.get('end')??'\n';if(typeof sep!=='string'||typeof end!=='string')bad();charge(sep.length*a.length);output+=a.map(x=>show(x)).join(sep)+end;if(output.length>14000)limit();return null},
  input:([prompt=''])=>{if(read>=inputs.length)throw {kind:'input',message:show(prompt),line};return inputs[read++]},
  str:([x])=>show(x),float:([x])=>Number.isFinite(+x)?float(+x):fail('ValueError','Se esperaba un número.'),
  int:([x])=>{if(typeof x==='string'&&!/^[+-]?\d+$/.test(x.trim()))fail('ValueError','No se puede convertir ese texto en un entero.');if(!Number.isFinite(+x))bad();return Math.trunc(+x)},
  bool:([x])=>truth(x),
  round:([n,d=0])=>{if(!numeric(n)||!Number.isInteger(d)||Math.abs(d)>10)unsupported();const factor=10**d,x=n*factor,low=Math.floor(x);return (x-low===.5&&low%2===0?low:Math.round(x))/factor},
  len:([x])=>isMap(x)?x.size:seq(x)?x.length:bad(),
  list:([x=[]])=>Array.from(items(x)),sum:([x])=>Array.from(items(x)).reduce((a,b)=>binary(a,'+',b),0),
  abs:([x])=>Math.abs(x),min:a=>Math.min(...(a.length===1?items(a[0]):a)),max:a=>Math.max(...(a.length===1?items(a[0]):a)),
  range:a=>{
   if(!a.length||a.length>3||!a.every(Number.isInteger))bad()
   const [start,stop,step=1]=a.length===1?[0,a[0]]:a
   if(!step)fail('ValueError','El paso de range no puede ser cero.')
   const n=Math.max(0,Math.ceil((stop-start)/step));charge(n)
   return Array.from({length:n},(_,i)=>start+i*step)
  }
 }))
 // Group each bracket pair before parsing expressions, retaining line numbers.
 const lex=/[frb]?(?:"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|#[^\n]*|\n|[ \t]+|[\p{L}_][\p{L}_0-9]*|\d+(?:\.\d+)?|==|!=|<=|>=|\/\/|\*\*|\+=|-=|\*=|./gu
 const pairs=new Map([['(',')'],['[',']'],['{','}']])
 function tokenize(){
  const lines=[],stack=[]
  let indent=0,t=[],start=1
  for(const [w] of (source.replaceAll('\r','')+'\n').matchAll(lex)){
   if(w.startsWith('#'))continue
   if(w==='\n'){
    if(!stack.length){if(t.length)lines.push({t,indent,start});t=[];indent=0;start=line+1}
    line++;continue
   }
   if(/^[ \t]/.test(w)){if(!t.length&&!stack.length)indent=w.replaceAll('\t','    ').length;continue}
   if(pairs.has(w)){stack.push(t);const part={brace:w,t:[]};t.push(part);t=part.t;continue}
   if([')',']','}'].includes(w)){t=stack.pop();if(!t||pairs.get(t.at(-1).brace)!==w)syntax();continue}
   line+=w.split('\n').length-1
   t.push(w)
  }
  if(stack.length){line=start;syntax()}
  return lines
 }
 function split(t,sep=','){
  if(!t.length)return []
  const parts=[[]]
  for(const w of t){if(w===sep)parts.push([]);else parts.at(-1).push(w)}
  if(!parts.at(-1).length)parts.pop()
  return parts
 }
 function string(w,env){
  const prefix=/^[frb]/.test(w)?w[0]:''
  const s=w.slice(prefix.length),n=s.startsWith(s[0].repeat(3))?3:1
  if(s.length<2*n||s.at(-1)!==s[0])syntax()
  let text=s.slice(n,-n)
  if(prefix==='r')return text
  text=text.replace(/\\([ntr\\"'])/g,(_,v)=>v==='n'?'\n':v==='t'?'\t':v==='r'?'\r':v)
  if(prefix==='b')return new TextEncoder().encode(text)
  if(prefix==='f')text=text.replace(/\{([^{}]*)\}/g,(_,key)=>{if(!env.has(key))unsupported();return show(env.get(key))})
  return text
 }
 const name=w=>typeof w==='string'&&/^[\p{L}_][\p{L}_0-9]*$/u.test(w)
 function assign(t,v,env){
  if(t.includes(',')){
   const targets=split(t)
   if(targets.length!==items(v).length)fail('ValueError','El número de variables y de valores no coincide.')
   targets.forEach((tok,i)=>assign(tok,v[i],env));return
  }
  if(!name(t[0]))syntax()
  if(t.length===1){env.set(t[0],v);return}
  if(t.length===3&&t[1]==='.'&&name(t[2])){
   const obj=env.get(t[0]);if(!obj?.instance)unsupported();obj.attrs.set(t[2],v);return
  }
  if(t.length===2&&t[1]?.brace==='['){
   const obj=env.get(t[0]),i=expr(t[1].t,env)
   if(isMap(obj)){obj.set(i,v);return}
   if(Array.isArray(obj)&&!obj.tuple){lookup(obj,i);obj[i<0?i+obj.length:i]=v;return}
  }
  unsupported()
 }
 function comprehension(t,env){
  const f=t.indexOf('for'),k=t.indexOf('in',f),j=t.indexOf('if',k)
  if(k<f)syntax()
  const values=items(expr(t.slice(k+1,j<0?undefined:j),env)),out=[],scope=new Map(env)
  for(const v of values){
   charge();assign(t.slice(f+1,k),v,scope)
   if(j<0||truth(expr(t.slice(j+1),scope)))out.push(expr(t.slice(0,f),scope))
  }
  return out
 }
 function expr(t,env){
  charge(t.length)
  if(!t.length)syntax()
  if(t.includes(','))return tuple(split(t).map(p=>expr(p,env)))
  for(const op of ['or','and']){
   const i=t.indexOf(op)
   if(i>=0){const v=expr(t.slice(0,i),env);return truth(v)===(op==='or')?v:expr(t.slice(i+1),env)}
  }
  if(t[0]==='not')return !truth(expr(t.slice(1),env))
  const comparisons=['<','>','<=','>=','==','!=','in']
  const ops=t.flatMap((w,i)=>comparisons.includes(w)?[i]:[])
  if(ops.length){
   let a=expr(t.slice(0,ops[0]),env)
   for(let j=0;j<ops.length;j++){const b=expr(t.slice(ops[j]+1,ops[j+1]),env);if(!binary(a,t[ops[j]],b))return false;a=b}
   return true
  }
  for(const level of [['+','-'],['*','/','//','%']]){
   for(let i=t.length-1;i>0;i--)if(level.includes(t[i])&&!['+','-','*','/','%','//','**'].includes(t[i-1]))return binary(expr(t.slice(0,i),env),t[i],expr(t.slice(i+1),env))
  }
  if(t[0]==='-'||t[0]==='+')return binary(t[0]==='-'?-1:1,'*',expr(t.slice(1),env))
  const exp=t.indexOf('**');if(exp>0)return binary(expr(t.slice(0,exp),env),'**',expr(t.slice(exp+1),env))
  const w=t[0]
  let v
  if(w.brace==='(')v=w.t.length?expr(w.t,env):tuple([])
  else if(w.brace==='[')v=w.t.includes('for')?comprehension(w.t,env):split(w.t).map(p=>expr(p,env))
  else if(w.brace==='{')v=new Map(split(w.t).map(p=>{const i=p.indexOf(':');if(i<1)unsupported();return [expr(p.slice(0,i),env),expr(p.slice(i+1),env)]}))
  else if(/^[frb]?['"]/.test(w))v=string(w,env)
  else if(/^\d/.test(w))v=w.includes('.')?float(+w):+w
  else if(env.has(w))v=env.get(w)
  else if(name(w))fail('NameError','«'+w+'» no está definido. Revisa el nombre y el orden de las instrucciones.')
  else syntax()
  for(let i=1;i<t.length;i++){
   const p=t[i]
   if(p==='.')v=member(v,t[++i])
   else if(p.brace==='['){
    const c=p.t.indexOf(':')
    if(c>=0){if(!seq(v)||p.t.lastIndexOf(':')!==c)unsupported();v=v.slice(c?expr(p.t.slice(0,c),env):0,c+1<p.t.length?expr(p.t.slice(c+1),env):undefined)}
    else v=lookup(v,expr(p.t,env))
   }else if(p.brace==='('){
    if(typeof v!=='function')bad()
    const args=[],kw=new Map()
    if(p.t.includes('for'))args.push(comprehension(p.t,env))
    else for(const a of split(p.t)){if(a[1]==='=')kw.set(a[0],expr(a.slice(2),env));else args.push(expr(a,env))}
    if(kw.size&&v!==global.get('print')&&!v.attrs)unsupported()
    const before=line
    v=v(args,kw);line=before
    if(seq(v))charge(v.length)
   }else syntax()
  }
  return v
 }
 function tree(lines){
  let pos=0
  function group(depth){
   const out=[]
   while(pos<lines.length&&lines[pos].indent>=depth){
    const row=lines[pos++]
    line=row.start
    if(row.indent!==depth)fail('IndentationError','Alinea esta línea con su bloque.')
    if(['if','elif','else','for','while','def','class','try','except','with'].includes(row.t[0])){
     if(row.t.pop()!==':')fail('SyntaxError','Termina la cabecera del bloque con dos puntos.')
     if(!(lines[pos]?.indent>depth)){
      line=lines[pos]?.start??row.start
      fail('IndentationError','Añade una línea con sangría debajo de la cabecera.')
     }
     row.body=group(lines[pos].indent)
    }
    out.push(row)
   }
   return out
  }
  return group(0)
 }
 function define(row,scope){
  if(row.t[2]?.brace!=='(')syntax()
  const params=split(row.t[2].t)
  const fn=(args,kw)=>{
   charge(scope.size)
   const env=new Map(scope)
   if(args.length>params.length)bad()
   params.forEach((p,i)=>{
    const val=i<args.length?args[i]:kw.has(p[0])?kw.get(p[0]):p[1]==='='?expr(p.slice(2),scope):bad()
    env.set(p[0],val)
   })
   const r=block(row.body,env)
   return r?r.value:null
  }
  const doc=row.body[0]?.t[0]
  fn.attrs=new Map([['__doc__',typeof doc==='string'&&/^['"]/.test(doc)?string(doc,scope):null]])
  return fn
 }
 function block(rows,env){
  for(let i=0;i<rows.length;i++){
   charge()
   const row=rows[i],{t,body}=row,w=t[0]
   line=row.start
   if(w==='def'){env.set(t[1],define(row,env));continue}
   if(w==='class'){
    env.set(t[1],(args,kw)=>{
     const obj={attrs:new Map(),instance:true}
     for(const method of body){
      if(method.t[0]!=='def')unsupported()
      const fn=define(method,env)
      obj.attrs.set(method.t[1],(a,k)=>fn([obj,...a],k))
     }
     obj.attrs.get('__init__')?.(args,kw)
     return obj
    });continue
   }
   if(w==='return')return {value:t.length>1?expr(t.slice(1),env):null}
   if(w==='pass')continue
   if(w==='break'||w==='continue')return {control:w}
   if(w==='if'){
    let taken=false
    do{
     const branch=rows[i]
     if(!taken&&(branch.t[0]==='else'||truth(expr(branch.t.slice(1),env)))){
      taken=true
      const r=block(branch.body,env);if(r)return r
     }
     if(!['elif','else'].includes(rows[i+1]?.t[0]))break
     i++
    }while(true)
    continue
   }
   if(w==='for'||w==='while'){
    const k=t.indexOf('in')
    if(w==='for'&&k<2)syntax()
    const iterator=w==='for'?items(expr(t.slice(k+1),env))[Symbol.iterator]():null
    while(true){
     line=row.start;charge()
     if(iterator){const step=iterator.next();if(step.done)break;assign(t.slice(1,k),step.value,env)}
     else if(!truth(expr(t.slice(1),env)))break
     const r=block(body,env)
     if(r?.control==='break')break
     if(r&&!r.control)return r
    }
    continue
   }
   if(w==='try'){
    const handler=rows[++i]
    if(handler?.t[0]!=='except')syntax()
    try{const r=block(body,env);if(r)return r}
    catch(e){if(!e.kind?.endsWith('Error')||handler.t[1]&&handler.t[1]!==e.kind)throw e;const r=block(handler.body,env);if(r)return r}
    continue
   }
   if(w==='with'){
    const k=t.indexOf('as');if(k<0)unsupported()
    env.set(t[k+1],expr(t.slice(1,k),env))
    const r=block(body,env);if(r)return r
    continue
   }
   if(w==='import'||w==='from'){
    const k=t.indexOf('import'),m=modules.get(w==='import'?t[1]:t.slice(1,k).join(''))
    if(!m)unsupported()
    if(w==='import')env.set(t[2]==='as'?t[3]:t[1],m)
    else env.set(t[k+1],member(m,t[k+1]))
    continue
   }
   const k=t.findIndex(v=>['=','+=','-=','*='].includes(v))
   if(k>=0){
    const target=t.slice(0,k),value=expr(t.slice(k+1),env)
    assign(target,t[k]==='='?value:binary(expr(target,env),t[k][0],value),env)
   }else expr(t,env)
  }
 }
 try{
  if(source.length>8000)limit()
  const result=block(tree(tokenize()),global)
  if(result)syntax()
  return {output}
 }catch(e){
  const error=e.kind?e:{kind:'Python 3',message:'Prueba este código en la consola completa.',line}
  return {output,error}
 }
}
self.onmessage=({data})=>self.postMessage(preview(data.source,data.inputs))
