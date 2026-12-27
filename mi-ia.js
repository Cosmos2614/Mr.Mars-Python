'use strict'

const byId=id=>document.getElementById(id)
const form=byId('own-ai-form')
const connection=byId('ai-connection')
const session=byId('ai-session')
const endpoint=byId('ai-endpoint')
const questionField=byId('own-question')
const submit=byId('own-submit')
const status=byId('own-ai-status')
const answer=byId('own-answer')
const shareProgress=byId('share-progress')
const localUrl='http://127.0.0.1:8766/tutor'

function refreshProgressPreview(){
 const summary=readCourseProgressSummary()
 shareProgress.disabled=!summary
 if(!summary)shareProgress.checked=false
 byId('share-preview').textContent=summary?'Resumen que puedes compartir: '+summary:
  'Aún no hay progreso guardado en este navegador.'
 return summary
}
refreshProgressPreview()
window.addEventListener('storage',event=>{
 if(event.key===courseProgressKey||event.key===null)refreshProgressPreview()
})

function showConnection(){
 const local=connection.value==='local'
 byId('local-fields').hidden=!local
 byId('remote-fields').hidden=local
 session.required=local
 endpoint.required=!local
 status.textContent=''
 answer.hidden=true
}
connection.addEventListener('change',showConnection)

function remoteUrl(value){
 try{
  const url=new URL(value)
  if(url.protocol==='https:'&&!url.username&&!url.password&&!url.search&&!url.hash)return url.href
 }catch{}
 return ''
}

form.addEventListener('submit',async event=>{
 event.preventDefault()
 if(submit.disabled)return
 const local=connection.value==='local'
 const question=questionField.value.trim()
 const url=local?localUrl:remoteUrl(endpoint.value)
 if(!question){questionField.focus();return}
 if(location.protocol==='file:'){
  status.textContent='Abre el curso desde GitHub Pages o con Abrir-curso.py para conectar un modelo.'
  return
 }
 if(!url){
  status.textContent='Introduce una URL HTTPS sin credenciales, parámetros ni fragmentos.'
  endpoint.focus()
  return
 }
 const summary=refreshProgressPreview()
 const message=shareProgress.checked&&summary?question+'\n\nMi progreso en Mr.Mars Python: '+summary:question
 if(message.length>800){
  status.textContent='Acorta la pregunta o desmarca el progreso para enviar hasta 800 caracteres.'
  return
 }
 const headers={'Content-Type':'application/json'}
 if(local){
  const code=session.value.trim()
  if(!/^[A-Za-z0-9_-]{32}$/.test(code)){
   status.textContent='Pega el código de sesión que muestra el conector en la terminal.'
   session.focus()
   return
  }
  headers['X-MrMars-Session']=code
 }
 const controller=new AbortController()
 const timeout=setTimeout(()=>controller.abort(),50000)
 status.textContent='Esperando al modelo…'
 answer.hidden=true
 submit.disabled=connection.disabled=true
 try{
  const response=await fetch(url,{
   method:'POST',headers,body:JSON.stringify({question:message}),signal:controller.signal,
   credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer',
  })
  const data=await response.json().catch(()=>null)
  if(!response.ok){
   status.textContent=local&&typeof data?.error==='string'?data.error:'El servidor devolvió HTTP '+response.status+'.'
   return
  }
  if(typeof data?.answer!=='string'||!data.answer.trim()){
   status.textContent='El servidor respondió, pero no devolvió texto en el campo «answer».'
   return
  }
  answer.textContent=data.answer
  answer.hidden=false
  status.textContent=local&&typeof data.model==='string'?'Respuesta de '+data.model:'Respuesta recibida'
 }catch{
  status.textContent=controller.signal.aborted?'El modelo tardó demasiado y se canceló la espera.':
   local?'No pude conectar. Revisa que el conector esté abierto y que hayas permitido el acceso local.':
    'No pude conectar. Revisa la URL y los permisos CORS de tu servidor.'
 }finally{
  clearTimeout(timeout)
  submit.disabled=connection.disabled=false
 }
})
