(()=>{
 const os=document.querySelector('#offline-os')
 if(os)os.onchange=()=>{
  const debian=os.value==='debian'
  const link=document.querySelector('#download-course')
  link.href=debian?'mr-mars-python_1.0.0_all.deb':'MrMars-Offline.zip'
  link.textContent=debian?'Descargar para Debian (.deb)':'Descargar para Windows (.zip)'
  document.querySelector('#offline-help').textContent=debian
   ?'Instala con sudo apt install ./mr-mars-python_1.0.0_all.deb y abre Python con Mr.Mars desde el menú.'
   :'Extrae el ZIP y ejecuta Abrir-curso.py con Python 3.'
 }

 const dialog=document.querySelector('#install-dialog')
 const guide=document.querySelector('#install-guide')
 const install=document.querySelector('#install-now')
 const state=document.querySelector('#offline-state')
 const standalone=matchMedia('(display-mode: standalone)')
 let promptEvent
 function update(installed=standalone.matches){
  guide.querySelector('span').textContent=installed?'Estado de la aplicación':'Instalar aplicación'
  document.querySelector('#install-steps').hidden=installed
  install.hidden=!promptEvent||installed
 }
 guide.onclick=()=>dialog.showModal()
 dialog.querySelector('.dismiss').onclick=()=>dialog.close()
 window.addEventListener('beforeinstallprompt',event=>{
  event.preventDefault()
  promptEvent=event
  update()
 })
 window.addEventListener('appinstalled',()=>update(true))
 install.onclick=async()=>{
  if(!promptEvent)return
  const event=promptEvent
  promptEvent=null
  install.hidden=true
  await event.prompt()
  if((await event.userChoice).outcome==='accepted')dialog.close()
 }
 update()
 function openShortcut(){
  if(document.querySelector('#win').open)return
  if(location.hash==='#consola')openShell(false)
  if(location.hash==='#libro')document.querySelector('[data-act="book"]').click()
  if(location.hash==='#instalar')dialog.showModal()
 }
 openShortcut()
 window.addEventListener('hashchange',openShortcut)
 async function prepare(){
  try{
   const reg=await navigator.serviceWorker.register('./sw.js')
   if(!reg.active&&reg.installing){
    const worker=reg.installing
    await new Promise((resolve,reject)=>{
     function check(){
      if(worker.state==='activated')resolve()
      if(worker.state==='redundant')reject(Error('Install failed'))
     }
     worker.addEventListener('statechange',check)
     check()
    })
   }
   await navigator.serviceWorker.ready
   state.textContent='Ya puedes abrir las lecciones, el libro y la práctica rápida sin conexión.'
   state.classList.add('ready')
  }catch{
   state.textContent='No se pudo guardar la aplicación. Comprueba la conexión y el espacio disponible o descarga el ZIP.'
  }
 }
 prepare()
})()
