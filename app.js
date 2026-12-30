(()=>{
 const releaseUrl='https://github.com/Cosmos2614/Mr.Mars-Python/releases/download/v1.2.11/'
 const os=document.querySelector('#offline-os')
 if(os)os.onchange=()=>{
  const english=document.documentElement.lang==='en'
  const downloads={
   windows:['MrMars-Offline.zip','Descargar para Windows (.zip)','Extrae el ZIP y ejecuta Abrir-curso.py con Python 3.'],
   debian:['mr-mars-python_1.2.11_all.deb','Descargar para Debian (.deb)','Instala con sudo apt install ./mr-mars-python_1.2.11_all.deb y abre Python con Mr.Mars desde el menú.'],
   arch:['mr-mars-python-1.2.11-1-any.pkg.tar.zst','Descargar para Arch Linux','Instala con sudo pacman -U ./mr-mars-python-1.2.11-1-any.pkg.tar.zst y abre Python con Mr.Mars desde el menú.']
  }
  const [file,label,help]=downloads[os.value]
  const link=document.querySelector('#download-course')
  link.href=os.value==='windows'?file:releaseUrl+file
  const englishDownloads={
   windows:['Download for Windows (.zip)','Extract the ZIP and run Abrir-curso.py with Python 3.'],
   debian:['Download for Debian (.deb)','Install with sudo apt install ./'+file+' and open Python with Mr.Mars from the menu.'],
   arch:['Download for Arch Linux','Install with sudo pacman -U ./'+file+' and open Python with Mr.Mars from the menu.']
  }
  const [caption,instructions]=english?englishDownloads[os.value]:[label,help]
  link.textContent=caption
  document.querySelector('#offline-help').textContent=instructions
 }

 const dialog=document.querySelector('#install-dialog')
 const guide=document.querySelector('#install-guide')
 const install=document.querySelector('#install-now')
 const state=document.querySelector('#offline-state')
 const standalone=matchMedia('(display-mode: standalone)')
 let promptEvent
 function update(installed=standalone.matches){
  guide.querySelector('span').textContent=document.documentElement.lang==='en'
   ?(installed?'App status':'Install app'):(installed?'Estado de la aplicación':'Instalar aplicación')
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
 os?.onchange()
 document.addEventListener('course-language-change',()=>{
  update()
  os?.onchange()
 })
 async function openShortcut(){
  await progressReady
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
   state.textContent=languageText('Ya puedes abrir las lecciones, el libro y la práctica rápida sin conexión.','Lessons, the book and quick practice are now available offline.')
   state.dataset.es='Ya puedes abrir las lecciones, el libro y la práctica rápida sin conexión.'
   state.dataset.en='Lessons, the book and quick practice are now available offline.'
   state.classList.add('ready')
  }catch{
   state.textContent=languageText('No se pudo guardar la aplicación. Comprueba la conexión y el espacio disponible o descarga el ZIP.','The app could not be saved. Check your connection and free space, or download the ZIP.')
   state.dataset.es='No se pudo guardar la aplicación. Comprueba la conexión y el espacio disponible o descarga el ZIP.'
   state.dataset.en='The app could not be saved. Check your connection and free space, or download the ZIP.'
  }
 }
 prepare()
})()
