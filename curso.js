'use strict';
const $=selector=>document.querySelector(selector);
const {lessons,modules,bank,pages,icons,pdf,highlights,bookPages,extensions,bookText}=JSON.parse($('#data').textContent);
const [appendixPage,chapters]=JSON.parse($('#book-index').textContent);
const dlg=$('#win'),key=courseProgressKey;
const esc=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const pad=n=>String(n).padStart(2,'0');
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
// Una pregunta existente por lección conserva su identificador de progreso.
const writtenQuestions=[
 [5,'Escribe el texto que resulta de sumar las cadenas "2" y "3".',['23','"23"',"'23'"]],
 [7,'¿Qué texto se imprime con print("Base", end=" ") y luego print("lista")?',['Base lista']],
 [5,null,['14']],
 [7,null,['False']],
 [5,null,['[6, 8]'],true],
 [5,null,['0']],
 [7,'Escribe la condición que activa la alerta cuando t vale 20 o más.',['t >= 20','20 <= t'],true],
 [5,null,['continue'],true],
 [7,null,['7']],
 [7,null,['Aurora','"Aurora"',"'Aurora'"]],
 [5,null,['0']],
 [5,null,['[]'],true],
 [7,'Con datos = [14, 17], ¿qué excepción produce datos[2]?',['IndexError']],
 [5,'Después de from math import floor, escribe la llamada para redondear 3.9 hacia abajo.',['floor(3.9)'],true],
 [5,'Escribe la letra del modo de apertura de un archivo para solo lectura.',['r',"'r'",'"r"'],true],
 [7,'¿Qué función de re devuelve coincidencias con un método start()?',['re.finditer','finditer','re.finditer()','finditer()'],true],
 [7,'¿Cuál es el máximo de bytes que puede devolver recv(64) en una llamada?',['64','64 bytes']],
 [7,null,['example.org']],
 [7,null,['name'],true],
 [5,null,['2','dos','two']],
 [7,null,['2','dos','two']],
 [5,'¿Cómo se llama la cadena que va al principio de una función para documentarla?',['docstring','cadena de documentación','documentation string']],
 [5,null,['12']],
 [5,null,['description'],true],
 [5,'Escribe la expresión con / que divide la suma 11 entre las dos muestras.',['11 / 2'],true],
 [7,'Con las variables cantidad y record, ¿qué comparación actualiza el líder solo si la cantidad es mayor?',['cantidad > record','record < cantidad'],true],
 [7,null,['5','cinco','five']],
 [7,'Con fila f y columna c, escribe la condición de la diagonal principal.',['f == c','c == f'],true],
 [5,'Escribe la condición con x que acepta una señal de 7 o más.',['x >= 7','7 <= x'],true],
 [5,null,['True']],
 [7,null,['4','cuatro','four']],
 [5,null,['0']],
]
function writtenQuestion(lessonIndex,questionIndex){
 const entry=writtenQuestions[lessonIndex]
 return entry?.[0]===questionIndex?entry:null
}
function sameWritten(input,entry){
 const clean=entry[3]
  ? value=>(value.match(/"[^"\\]*"|'[^'\\]*'|>=|<=|==|[\w]+|[^\s]/g)??[]).map(token=>token.startsWith("'")?JSON.stringify(token.slice(1,-1)):token).join(' ')
  : value=>normalize(value).replace(/\s+/g,' ')
 return entry[2].some(expected=>clean(input)===clean(expected))
}
function writtenForm(value='',done=false){
 return '<form class="written-answer"><label data-en="Write a short answer" for="written-value">Escribe una respuesta corta</label><div><input id="written-value" type="text" required maxlength="160" spellcheck="false" autocapitalize="off" autocomplete="off" value="'+esc(value)+'" '+(done?'readonly':'')+'>'+(done?'':'<button type="submit" data-en="Check">Comprobar</button>')+'</div></form>'
}
const levels=['Inicial','Intermedio','Avanzado','Difícil','Experto']
const tier=m=>m<6?Math.floor(m/2):m-3
const difficulty=m=>levels[tier(m)]
const englishLevels=['Beginner','Intermediate','Advanced','Difficult','Expert']
const difficultyLabel=m=>languageText(difficulty(m),englishLevels[tier(m)])
let selectedTier=-1
const picker=document.createElement('div')
picker.className='level-filter'
picker.setAttribute('role','group')
picker.setAttribute('aria-label','Filtrar por dificultad')
picker.innerHTML=['Todos',...levels].map((name,i)=>'<button data-act="tier" data-i="'+(i-1)+'" data-en="'+(['All',...englishLevels][i])+'">'+name+'</button>').join('')
$('.filters').before(picker)
const terms=lessons.map(([title,,body,code],i)=>normalize([difficulty(Math.floor(i/4)),modules[Math.floor(i/4)],title,body,code,...englishLessons[i],...bank[i].flatMap(([p,name,q])=>[p,name,q])].join(' ')));
let mistakes=new Set(),marks=Array(8).fill(0),page=1,last=-1,view='',pending=false,expanded=new Set(),idx=0,step=0,leaf=1,answer=-1,review=false,back=false,zoom=false;
function validate(d,replace=false){
 if(!d||d.course!==key||!Array.isArray(d.marks)||![4,8].includes(d.marks.length)||!d.marks.every(n=>Number.isInteger(n)&&n>=0&&n<=4294967295)||!Number.isInteger(d.page)||d.page<1||d.page>bookPages||!Number.isInteger(d.last)||d.last< -1||d.last>=lessons.length)throw Error('Datos inválidos');
 if(d.mistakes!==undefined&&(!Array.isArray(d.mistakes)||d.mistakes.length>256||!d.mistakes.every(n=>Number.isInteger(n)&&n>=0&&n<256)))throw Error();
 if(replace){marks=Array(8).fill(0);mistakes.clear()}
 for(const n of d.mistakes||[])mistakes.add(n)
 marks=marks.map((m,i)=>(m|(d.marks[i]||0))>>>0);page=d.edition==='py4e-es'?d.page:1;last=d.last
}
const serialize=(savedAt)=>JSON.stringify({course:key,edition:'py4e-es',marks,page,last,mistakes:[...mistakes],savedAt})
const backupDatabase=openProgressBackup()
let savedVersion=0,progressUnsaved=false
const storageToast=$('#alert')
let warningShown=false,warningTimer
function dismissStorageToast(){
 if(storageToast.matches(':hover, :focus-within')){
  warningTimer=setTimeout(dismissStorageToast,2000)
  return
 }
 storageToast.hidden=true
}
function placeStorageToast(){
 const parent=dlg.open?dlg:document.body
 if(storageToast.parentElement!==parent)parent.append(storageToast)
}
function reflectStorage(){
 if(!progressUnsaved){
  warningShown=false
  clearTimeout(warningTimer)
  storageToast.hidden=true
 }else if(!warningShown){
  warningShown=true
  placeStorageToast()
  storageToast.hidden=false
  warningTimer=setTimeout(dismissStorageToast,10000)
 }
 $('#alert span').textContent=languageText(
  'El navegador ha bloqueado el guardado. Conserva una copia antes de cerrar.',
  'The browser blocked saving. Download a copy before closing.')
 $('#alert button').textContent=languageText('Exportar progreso','Export progress')
 const status=$('.transfer .storage-status')
 if(status)status.textContent=progressUnsaved
  ?languageText('El progreso solo está disponible en esta sesión. Descarga una copia antes de cerrar.','Progress is available for this session. Download a copy before closing.')
  :languageText('Guardado automático en este dispositivo.','Automatically saved on this device.')
}
function save(){
 const version=savedVersion=Math.max(Date.now(),savedVersion+1)
 const snapshot=serialize(version)
 let localSaved=false
 try{localStorage.setItem(key,snapshot);localSaved=true}catch{}
 if(localSaved){progressUnsaved=false;reflectStorage()}
 accessProgressBackup(backupDatabase,snapshot).then(
  ()=>{if(version===savedVersion){progressUnsaved=false;reflectStorage()}},
  ()=>{if(version===savedVersion&&!localSaved){progressUnsaved=true;reflectStorage()}},
 )
}
function restoreSnapshot(snapshot){
 if(!snapshot)return false
 try{
  const data=JSON.parse(snapshot)
  const version=Number.isSafeInteger(data.savedAt)?data.savedAt:0
  if(version<savedVersion)return false
  validate(data,true)
  savedVersion=version
  return true
 }catch{return false}
}
try{restoreSnapshot(localStorage.getItem(key))}catch{}
const progressReady=accessProgressBackup(backupDatabase).then(snapshot=>{
 if(restoreSnapshot(snapshot))home()
},()=>{})
const has=(i,s)=>!!(marks[s]&(1<<i));
const score=i=>marks.filter((_,s)=>has(i,s)).length;
const count=()=>lessons.filter((_,i)=>score(i)===8).length;
const solved=()=>lessons.reduce((t,_,i)=>t+score(i),0);
const first=()=>lessons.findIndex((_,i)=>score(i)<8);
const perModule=m=>[0,1,2,3].filter(j=>score(4*m+j)===8).length;
const startLabel=()=>count()===lessons.length?languageText('Repasar curso','Review course'):
 solved()||last>=0?languageText('Continuar curso','Continue course'):languageText('Empezar curso','Start course');
const englishModules=['Python basics','Collections and control flow','Functions and objects','Errors, modules and files','Connections and data','Databases and projects','Data lab','Algorithms and final project']
const moduleTitle=(name,index)=>languageText(name,englishModules[index]||name)
const lessonTitle=i=>languageText(lessons[i][0],englishLessons[i][0])
function displayedQuestion(lessonIndex,questionIndex){
 const original=bank[lessonIndex][questionIndex]
 const translation=englishQuestions[lessonIndex]?.[questionIndex]
 if(courseLanguage!=='en'||!translation)return original
 const [topic,question,options,explanation,hint]=translation
 return [original[0],topic,question,options,original[4],explanation,hint]
}
function displayedPrompt(lessonIndex,questionIndex,question){
 const override=writtenQuestion(lessonIndex,questionIndex)?.[1]
 return languageText(override??question,englishWrittenPrompts[lessonIndex]?.[questionIndex]??override??question)
}
function nextLesson(){return last>=0&&score(last)<8?last:Math.max(0,first())}
function pickModule(){expanded=new Set([Math.floor(nextLesson()/4)])}
expanded=new Set([0]);
const readingLabel=p=>p?languageText('Pág. ','p. ')+p:languageText('Contenido extra','Extra material');
function renderChapterRoute(){
 const sectionList=items=>items.map(({title,page,children})=>
  '<li><button data-act="book-page" data-i="'+page+'"><span>'+esc(title)+'</span><small>Pág. '+page+'</small></button>'+
  (children.length?'<ul>'+sectionList(children)+'</ul>':'')+'</li>').join('')
 $('#chapter-list').innerHTML=chapters.map(([title,page,sections],index)=>{
  const end=chapters[index+1]?.[1]??appendixPage
  const topics=[]
  const parents=[]
  for(const [depth,name,start] of sections){
   const node={title:name,page:start,children:[]}
   ;(parents[depth-2]?.children??topics).push(node)
   parents[depth-1]=node
   parents.length=depth
  }
  const exercises=bank.flatMap((questions,lessonIndex)=>{
   if(extensions.includes(lessonIndex))return []
   const steps=questions.flatMap(([p],stepIndex)=>p>=page&&p<end?[stepIndex]:[])
   if(!steps.length)return []
   const target=steps.find(stepIndex=>!has(lessonIndex,stepIndex))??steps[0]
   return '<li><button data-act="chapter-quiz" data-i="'+(lessonIndex*8+target)+'"><span>'+esc(lessons[lessonIndex][0])+'</span></button></li>'
  }).join('')
  return '<details class="book-chapter" name="book-chapter"><summary>'+ (index+1)+'. '+esc(title)+'</summary>'+
   '<ul class="chapter-topics">'+sectionList(topics)+'</ul>'+
   (exercises?'<h4>Preguntas del curso relacionadas</h4><ul class="chapter-exercises">'+exercises+'</ul>':'<p class="chapter-empty">Lectura del libro.</p>')+'</details>'
 }).join('')+'<details class="book-chapter"><summary>Contenido extra del curso</summary><ul class="chapter-exercises">'+
 extensions.map(i=>'<li><button data-act="lesson" data-i="'+i+'">'+esc(lessonTitle(i))+'</button></li>').join('')+'</ul></details>'
}
function fillProgress(bar,value){
 bar.value=value
 bar.style.setProperty('--filled',100*value/bar.max+'%')
}
function renderCourseMap(){
 const map=$('#course-planets')
 const next=count()===lessons.length?-1:nextLesson()
 map.innerHTML=lessons.map((_,i)=>{
  const progress=score(i)
  const title=lessonTitle(i)
  return '<li class="route-tone-'+Math.floor(i/4)+'"><button data-act="lesson" data-i="'+i+'" '+(i===next?'aria-current="step"':'')+
   ' aria-label="'+esc(title)+', '+progress+' de 8 aciertos"><span class="planet" aria-hidden="true">'+
   (progress===8?'✓':i+1)+'</span><span>'+esc(title)+'</span></button></li>'
 }).join('')
}
$('.course-map').addEventListener('toggle',event=>{
 if(!event.target.open)return
 const track=$('#course-planets')
 const next=track.querySelector('[aria-current]')
 if(next)track.scrollLeft=next.getBoundingClientRect().left-track.getBoundingClientRect().left+track.scrollLeft
})
const moduleList=$('#modules')
const moduleEntries=new Map()
const motionPreference=matchMedia('(prefers-reduced-motion: reduce)')
let animatedModules,answerAnimation,meterAnimation

function updateModuleMotion(){
 if(motionPreference.matches){
  animatedModules?.disable()
  answerAnimation?.cancel()
  meterAnimation?.cancel()
 }else if(animatedModules){
  animatedModules.enable()
 }else{
  animatedModules=globalThis.autoAnimate?.(moduleList,{duration:220,easing:'ease-out'})
 }
}

function renderModuleList(html){
 const template=document.createElement('template')
 template.innerHTML=html
 const keys=new Set()
 let position=moduleList.firstElementChild
 for(const incoming of template.content.children){
  const key=incoming.querySelector('[data-act="module"]')?.dataset.i??'results'
  keys.add(key)
  let current=moduleEntries.get(key)
  if(current){
   current.className=incoming.className
   if(current.innerHTML!==incoming.innerHTML)current.innerHTML=incoming.innerHTML
  }else{
   current=incoming.cloneNode(true)
   moduleEntries.set(key,current)
  }
  if(current!==position)moduleList.insertBefore(current,position)
  position=current.nextElementSibling
 }
 for(const [key,element] of moduleEntries){
  if(keys.has(key))continue
  element.inert=true
  element.querySelectorAll('[data-act]').forEach(button=>button.removeAttribute('data-act'))
  element.remove()
  moduleEntries.delete(key)
 }
 moduleList.querySelectorAll('progress').forEach(bar=>fillProgress(bar,bar.value))
}

function animateAnswerPanel(feedback){
 answerAnimation?.cancel()
 if(motionPreference.matches||!globalThis.Motion?.animate)return
 feedback.classList.add('motion-feedback')
 const correct=feedback.classList.contains('answer-success')
 const motion=correct
  ?['translateY(38px) scale(.98)','translateY(-5px)','translateY(0) scale(1)']
  :['translateY(32px)','translateX(-4px)','translateX(3px)','translateX(0)']
 answerAnimation=globalThis.Motion.animate(feedback,{
  opacity:[0,1,1],transform:motion,
 },{duration:correct ? .46 : .38,ease:[.16,1,.3,1]})
}

function home(){
 renderCourseMap()
 picker.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.i)===selectedTier)))
 updateReview();
 $('.launch').textContent=startLabel()+' →';
 const next=nextLesson()
 $('.launch').setAttribute('aria-describedby','hero-next');
 $('#hero-next').textContent=count()===lessons.length?languageText('Vuelve a cualquier lección para repasar.','Revisit any lesson to review.'):
  languageText('Lección ','Lesson ')+(next+1)+' · '+lessonTitle(next);
 const resume=$('#study-resume')
 if(resume){
  resume.querySelector('strong').textContent=lessonTitle(next)
  resume.querySelector('small').textContent=count()===lessons.length?languageText('Curso completo','Course complete'):(languageText('Lección ','Lesson ')+(next+1)+' · '+score(next)+' '+languageText('de 8 aciertos','of 8 correct'))
  resume.querySelector('button').textContent=startLabel()
 }
 fillProgress($('.meter progress'),solved());$('.meter span').textContent=Math.round(100*solved()/256)+'% '+languageText('completado','complete');
 const q=normalize($('#query').value);let html='',n=0;
 $('[data-act="pending"]').setAttribute('aria-pressed',String(pending));
 modules.forEach((name,m)=>{
  if(selectedTier!==-1&&tier(m)!==selectedTier)return;
  const ids=[0,1,2,3].map(j=>m*4+j).filter(i=>(!pending||score(i)<8)&&q.split(/\s+/).every(w=>terms[i].includes(w)));
  if(!ids.length)return;
  n+=ids.length;
  const open=expanded.has(m);
  const completed=perModule(m)
  const current=count()!==lessons.length&&Math.floor(next/4)===m
  html+='<article class="module route-tone-'+m+(current?' module-current':'')+'"><h3>'+
   '<button data-act="module" data-i="'+m+'" aria-expanded="'+open+'">'+
   '<span class="module-planet" aria-hidden="true"><img alt="" src="'+icons[m]+'">'+(completed===4?'<b>✓</b>':'')+'</span>'+
   '<span>'+pad(m+1)+'. '+esc(moduleTitle(name,m))+(current?' <small class="route-current">'+languageText('En curso','In progress')+'</small>':'')+
   '<em class="difficulty tier-'+tier(m)+'">'+difficultyLabel(m)+'</em></span>'+
   '<small>'+completed+' / 4</small>'+(open?'⌃':'⌄')+'</button></h3>'+
   '<progress class="animated-meter module-meter" aria-label="Lecciones completadas en '+esc(name)+'" max="4" value="'+completed+
   '"></progress>';
  html+='<div class="module-fold" '+(open?'':'inert')+'><div><ol>'+ids.map(i=>'<li><button data-act="lesson" data-i="'+i+'"><span class="dot '+(score(i)===8?'checked':'')+'">'+(score(i)===8?'✓':'')+'</span>'+esc(lessonTitle(i))+(courseLanguage==='en'&&!englishQuestions[i]?'<small class="quiz-language-tag" title="Quiz in Spanish">ES</small>':'')+'<small class="row-info">'+score(i)+'/8</small>›</button></li>').join('')+'</ol></div></div>';
  html+='</article>'
 });
 renderModuleList(((selectedTier!==-1||pending||q)?'<div class="results" role="status">'+(n===0?languageText('Sin coincidencias','No matches'):n===1?languageText('1 lección','1 lesson'):n+languageText(' lecciones',' lessons'))+'<button data-act="clear">'+languageText('Quitar filtros','Clear filters')+'</button></div>':'')+html)
}
function filter(){expanded=new Set(selectedTier!==-1||pending||normalize($('#query').value)?modules.map((_,i)=>i):[0]);home()}
$('#query').oninput=filter;
function show(type,title,html){
 view=type;dlg.className=type;dlg.setAttribute('aria-label',title);
 dlg.firstElementChild.innerHTML='<div class="dialog-top"><span>'+esc(title)+'</span>'+languagePicker+'<button aria-label="Cerrar" data-i18n-label="nav.close" class="close" data-act="close">✕</button></div>'+html;
 translateLabels(dlg)
 dlg.querySelectorAll('code.language-python').forEach(code=>globalThis.Prism?.highlightElement(code))
 if(!dlg.open)dlg.showModal();
 if(progressUnsaved)placeStorageToast()
 document.body.style.overflow='hidden';dlg.scrollTop=0;$('.close').focus({preventScroll:true})
}
let fromExercise=false,stopConsole;
const lessonTitles=lessons.map(([title])=>title)
const tutorProgress=()=>courseProgressSummary(marks,last,lessonTitles)
function openShell(from){
 fromExercise=from;
 show('lab',languageText('Consola de Python 3','Python 3 console'),'<div id="lab-root"></div>');
 stopConsole=mountPractice($('#lab-root'),lessons,from?idx:last,'',tutorProgress);
}
function closeView(){
 if(view==='lab'){stopConsole?.();stopConsole=null}
 if(view==='lab'&&fromExercise){fromExercise=false;study();$('.quiz').scrollIntoView({block:'nearest'});return}
 if(view==='reader'&&back){leaf=page;back=false;study();return}
 dlg.close();view='';document.body.style.overflow=''
 if(location.hash.startsWith('#leccion/'))history.replaceState(null,'','#curso')
 placeStorageToast()
 home()
}
dlg.oncancel=e=>{e.preventDefault();closeView()};
let textMode=matchMedia('(max-width:730px)').matches
let textRequest
let largeBookText=false
function book(n,from=false){
 back=from;zoom=false;
 const original = pdf
   ? '<button data-act="pdf">Descargar PDF original</button>'
   : '<a href="pythonlearn.pdf" target="_blank" rel="noopener">PDF</a>';
 show('reader','Python para todos','<p class="lesson-language-note only-english" lang="en">This reader uses the Spanish edition. <a href="https://www.py4e.com/book" target="_blank" rel="noopener">Read the English edition on Python for Everybody</a>.</p><div class="book-head"><span>Charles R. Severance · '+bookPages+' páginas</span><div>'+(from?'<button data-act="close">‹ Lección</button>':'')+original+'</div></div><div class="reader-format"><button data-act="format" aria-pressed="false">Texto adaptable</button></div><div class="paper" tabindex="0"><div class="book-sheet"><img alt=""></div><div class="book-text" lang="es" hidden></div></div><div class="tools"><button data-act="prev" aria-label="Página anterior">‹</button><label><input id="page" type="number" min="1" max="'+bookPages+'" aria-label="Página"> / '+bookPages+'</label><button data-act="next" aria-label="Página siguiente">›</button><button data-act="zoom"></button><select aria-label="Índice del libro"><option value="">Índice</option><option value="1">Portada</option>'+lessons.filter(([,p])=>p).map(([name,p])=>'<option value="'+p+'">'+esc(name)+' · pág. '+p+'</option>').join('')+'<option value="258">Índice analítico</option></select></div>');
 $('#page').onchange=e=>go(+e.target.value||page);$('#page').onkeydown=e=>{if(e.key==='Enter')e.target.blur()};
 $('.tools select').onchange=e=>{if(e.target.value)go(+e.target.value);e.target.value=''};go(n)
}
const clamp=n=>Math.min(bookPages,Math.max(1,Math.floor(n)));
const chunks=new Map()
function highlightPage(img,n,topic){
 if(!img.complete||!img.naturalWidth)return
 const view=img.parentElement,old=view.querySelector('.book-highlight')
 if(old)old.remove()
 if(n!==bank[idx][step][0])return
 const marks=highlights[String(n)+'|'+topic]
 if(!marks?.length)return
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
 svg.classList.add('book-highlight');svg.setAttribute('viewBox','0 0 100 100')
 svg.setAttribute('aria-hidden','true')
 svg.setAttribute('preserveAspectRatio','none')
 svg.style.aspectRatio=img.naturalWidth+' / '+img.naturalHeight
 for(const [x,y,w,h] of marks){
  const r=document.createElementNS(svg.namespaceURI,'rect')
  r.setAttribute('x',x);r.setAttribute('y',y);r.setAttribute('width',w);r.setAttribute('height',h)
  r.setAttribute('rx','.55');svg.append(r)
 }
 view.append(svg)
}
async function showPage(img,n){
 img.alt='Página '+n
 img.dataset.page=String(n)
 if(pages.length){img.src=pages[n-1];return}
 const part=Math.floor((n-1)/7)
 if(!chunks.has(part))chunks.set(part,fetch('lectura-'+pad(part+1)+'.json').then(res=>{if(!res.ok)throw Error();return res.json()}))
 img.removeAttribute('src')
 try{
  const pictures=await chunks.get(part)
  if(img.dataset.page===String(n))img.src=pictures[(n-1)%7]
 }catch{chunks.delete(part);if(img.dataset.page===String(n))img.alt='No se pudo cargar la página. Vuelve a intentarlo o descarga el PDF.'}
}
async function showBookText(panel,n){
 panel.textContent='Cargando texto…'
 try{
  textRequest??=bookText?Promise.resolve(bookText):fetch('libro-texto.json').then(res=>{
   if(!res.ok)throw Error()
   return res.json()
  })
  const blocks=(await textRequest)[n-1]
  if(!panel.isConnected||panel.hidden||page!==n)return
  const [reading,topic]=bank[idx][step]
  const marks=back&&reading===n?highlights[n+'|'+topic]??[]:[]
  panel.replaceChildren()
  for(const [code,lines] of blocks){
   const block=document.createElement(code?'pre':'p')
   for(const [index,[line,y,x,right]] of lines.entries()){
    const joinsNext=!code&&/\p{L}-$/u.test(line)&&/^\p{Ll}/u.test(lines[index+1]?.[0]??'')
    const content=joinsNext?line.slice(0,-1):line
    const underlined=marks.some(([left,top,width])=>Math.abs(y-top)<.65&&right>left&&x<left+width)
    if(underlined){
     const mark=document.createElement('u')
     mark.textContent=content
     block.append(mark)
    }else block.append(content)
    if(index<lines.length-1&&!joinsNext)block.append(code?'\n':' ')
   }
   panel.append(block)
  }
  if(!blocks.length)panel.textContent='Esta página solo se puede ver en la vista «Página original».'
 }catch{
  textRequest=null
  if(panel.isConnected&&page===n)panel.textContent='No se pudo cargar el texto. Prueba «Página original».'
 }
}
function go(n){
 page=clamp(n);save();$('#page').value=page;
 const img=$('.paper img');
 img.parentElement.querySelector('.book-highlight')?.remove()
 img.parentElement.classList.toggle('zoom',zoom)
 if(back)img.onload=()=>{
  highlightPage(img,n,bank[idx][step][1])
  const first=$('.paper .book-highlight rect')
  if(first)first.scrollIntoView({block:'center',inline:'nearest'})
 };
 const panel=$('.book-text')
 const format=$('[data-act="format"]')
 format.setAttribute('aria-pressed',String(textMode))
 format.textContent=textMode?'Página original':'Texto adaptable'
 img.parentElement.hidden=textMode
 panel.hidden=!textMode
 updateBookZoom()
 if(textMode)showBookText(panel,page)
 else showPage(img,page)
 $('.paper').scrollTo(0,0);
 $('[data-act="prev"]').disabled=page===1;$('[data-act="next"]').disabled=page===bookPages
}
function updateBookZoom(){
 const larger=textMode?largeBookText:zoom
 $('.book-text').classList.toggle('large-text',largeBookText)
 const button=$('[data-act="zoom"]')
 button.textContent=larger?'A−':'A+'
 button.setAttribute('aria-label',(larger?'Reducir ':'Ampliar ')+(textMode?'el texto':'la página'))
}
let answerStreak=0,streakLesson=-1
const streakQuestions=new Set()
function lessonPath(index){
 const slug=normalize(lessons[index][0]).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
 return '#leccion/'+pad(index+1)+'-'+slug
}
function lesson(i,question){
 if(location.hash!==lessonPath(i))history.replaceState(null,'',lessonPath(i))
 if(streakLesson!==i){answerStreak=0;streakQuestions.clear();streakLesson=i}
 idx=i;last=i;save();review=score(i)===8;expanded.add(Math.floor(i/4));task(question??(review?0:bank[i].findIndex((_,j)=>!has(i,j))))
}
function task(j){
 const continuing=view==='classroom'
 step=j;answer=-1;leaf=bank[idx][j][0];study()
 if(continuing||j>0)requestAnimationFrame(()=>{
  $('.question-title')?.focus({preventScroll:true})
  $('.study-notes .quiz')?.scrollIntoView({block:'nearest'})
 })
}
function pagePanel(n){
 if(!n||!$('.page-window'))return;
 leaf=clamp(n);const [p,topic]=bank[idx][step];

 $('.leafbar').innerHTML='<button data-act="left" aria-label="Página anterior" '+(leaf===1?'disabled':'')+'>‹</button><span>Pág. '+leaf+' <span>de '+bookPages+'</span></span><button data-act="right" aria-label="Página siguiente" '+(leaf===bookPages?'disabled':'')+'>›</button>'+(leaf!==p?'<button class="sync-page" data-act="sync">Volver a pág. '+p+'</button>':'')+'<button class="expand-page" data-act="expand" aria-label="Ampliar página">Ampliar</button>';
 const img=$('.page-window img');$('.page-window .book-highlight')?.remove();img.onload=()=>highlightPage(img,leaf,topic);showPage(img,leaf);$('.page-window').scrollTo(0,0)
}
const classroomTitle=()=>languageText('Lección ','Lesson ')+pad(idx+1)+languageText(' de 32 · ',' of 32 · ')+
 difficultyLabel(Math.floor(idx/4))+' · '+score(idx)+languageText('/8 aciertos','/8 correct')
function refreshStudyText(){
 $('.lesson-language-note').hidden=courseLanguage!=='en'||Boolean(englishQuestions[idx])
 const translation=englishWalkthroughs[idx]
 const [walkthrough,,,tip]=lessonExplanations[idx]
 $('.study-notes h2').textContent=lessonTitle(idx)
 $('.lesson-intro').textContent=languageText(lessons[idx][2],englishLessons[idx][1])
 const guide=lessonPracticeGuides[idx]
 const [objective,trace,experiment,check]=guide[courseLanguage]??guide.es
 $('.lesson-objective span').textContent=objective
 $('.lesson-trace p').textContent=trace
 $('.lesson-experiment').textContent=experiment
 $('.lesson-check p').textContent=check
 $('.lesson-walkthrough').textContent=languageText(walkthrough,translation?.[0]??walkthrough)
 $('.lesson-tip').textContent=languageText(tip,translation?.[1]??tip)
 for(const selector of ['.lesson-walkthrough','.lesson-tip']){
  $(selector).lang=courseLanguage==='en'&&translation?'en':'es'
 }
 $('.study-label span').textContent=languageText('Pregunta ','Question ')+(step+1)+languageText(' de 8',' of 8')
}
function study(){
 const [title,,desc,code]=lessons[idx];
 const [walkthrough,example,expected,tip]=lessonExplanations[idx]
 const firstCommand=idx===0?`<section class="first-command">
  <h3 data-en="Your first line in Python">Tu primera línea en Python</h3>
  <pre><code class="language-python">print('Hola')</code></pre>
  <p data-en="print shows the text inside the quotes. This line displays Hola.">print muestra el texto entre comillas. Esta línea muestra Hola.</p>
 </section>`:''
 const explanation='<details class="lesson-explanation"><summary data-en="Step-by-step explanation">Explicación paso a paso</summary>'+
  '<p class="lesson-walkthrough">'+esc(walkthrough)+'</p>'+
  '<div class="lesson-example-title"><h3 data-i18n="study.example">Ejemplo en Python</h3>'+
  '<button type="button" class="reading-jump" data-act="copy" data-i18n="study.copy">Copiar ejemplo</button></div>'+
  '<pre><code class="language-python">'+esc(example)+'</code></pre>'+
  '<div class="lesson-trace"><h3 data-i18n="study.trace">Cómo se ejecuta</h3><p></p></div>'+
  '<h3 data-en="Expected output">Salida esperada</h3><pre><samp>'+esc(expected)+'</samp></pre><p class="lesson-tip">'+esc(tip)+'</p>'+
  '<section class="lesson-try"><h3 data-i18n="study.try">Prueba un cambio</h3>'+
  '<p class="lesson-experiment"></p>'+
  '<details class="lesson-check"><summary data-i18n="study.check">Comprobar mi predicción</summary><p></p></details></section></details>'

 const reading=bank[idx][step][0];
 const bookPanel=reading?'<section class="book-side" aria-label="Lectura del libro"><div class="leafbar"></div><div class="page-window" tabindex="0"><img width="960" height="1358" alt=""></div><button class="original-page" data-act="expand">Abrir lector ampliado</button></section>':'';
 show('classroom',classroomTitle(),'<div class="study-grid"><div class="content study-notes"><h2>'+esc(title)+'</h2><a class="lesson-share" href="'+lessonPath(idx)+'" data-act="share-lesson" data-en="Copy lesson link">Copiar enlace de la lección</a><p class="lesson-language-note" lang="en" hidden>The quiz and some explanations for this lesson are in Spanish. The introduction and practice guide are available in English.</p><p class="lesson-intro">'+esc(desc)+'</p><p class="lesson-objective"><strong data-i18n="study.objective">Objetivo</strong> <span></span></p>'+firstCommand+'<button type="button" class="reading-jump" data-act="questions" data-en="Jump to questions">Ir a las preguntas</button>'+explanation+(!reading?'<p class="extension-note" data-en="Extra course material · No assigned page in the book.">Contenido extra del curso · Sin página asignada en el libro.</p>':(extensions.includes(idx)?'<p class="extension-note" data-en="Suggested reading for this exercise.">Lectura previa del libro para este ejercicio.</p>':'')+'<button class="reading-jump" data-act="reading" data-en="Read the Spanish book · page '+reading+'">Ver lectura · página '+reading+'</button>')+'<div class="study-label"><strong data-en="Lesson topics">Temario</strong><span>Pregunta '+(step+1)+' de 8</span></div><progress class="animated-meter lesson-meter" aria-label="Aciertos de la lección" max="8" value="0"></progress><div class="topic-list"></div><div class="quiz">'+(step===3?'<div class="snippet"><div>Python 3 <button data-act="copy" data-en="Copy">Copiar</button></div><pre><code class="language-python">'+esc(code)+'</code></pre></div>':'')+'<h3 tabindex="-1" class="question-title">'+esc(bank[idx][step][2])+'</h3><div class="options"></div><div class="explain" role="status"></div></div></div>'+bookPanel+'</div>');
 if(step===3&&drills.some(d=>d[0]===idx)){
  const labButton=document.createElement('button');labButton.className='try-shell';labButton.dataset.act='challenge';labButton.textContent=languageText('Practicar en la consola','Practice in the console');
  $('.snippet').after(labButton);
 }
 refreshStudyText()
 if(reading)pagePanel(leaf)
 const bar=$('.lesson-meter');bar.classList.add('meter-initial');renderQuiz();bar.getBoundingClientRect();bar.classList.remove('meter-initial')
 const extraSection={20:'#profundizar-sql',30:'#profundizar-busqueda'}[idx]
 if(extraSection){
  const link=document.createElement('a')
  link.href=extraSection
  link.className='reading-jump'
  link.textContent='Practicar este tema con un ejemplo más largo'
  link.onclick=()=>{closeView();$(extraSection).open=true}
  $('.study-label').before(link)
 }
}
const upcoming=()=>review?(step===7?-1:step+1):[1,2,3,4,5,6,7].map(k=>(step+k)%8).find(j=>!has(idx,j))??-1;
function lessonFeedback(correct){
 if(!correct)answerStreak=0
 if(!correct||streakQuestions.has(step))return false
 streakQuestions.add(step)
 return ++answerStreak===3
}
function renderQuiz(submitted=false,streakReached=false,moveFocus=true){
 const [p,name,q,choices,k,why,hint]=displayedQuestion(idx,step),ok=answer===k;
 const questionTitle=$('.question-title')
 questionTitle.textContent=displayedPrompt(idx,step,q)
 $('.quiz').lang=courseLanguage==='en'&&englishQuestions[idx]?'en':'es';
 const meter=$('.lesson-meter')
 const previousScore=meter.value
 fillProgress(meter,score(idx))
 $('.dialog-top span').textContent=classroomTitle();
 $('.topic-list').innerHTML=bank[idx].map(([n,t],j)=>'<button class="topic" data-act="task" data-i="'+j+'" '+(step===j?'aria-current="step"':'')+'><span class="'+(has(idx,j)?'earned':'')+'">'+(has(idx,j)?'✓':j+1)+'</span><span>'+esc(displayedQuestion(idx,j)[1])+'</span><small>'+readingLabel(n)+'</small></button>').join('');
 const written=writtenQuestion(idx,step)
 $('.options').innerHTML=written?writtenForm($('#written-value')?.value,ok):choices.map((opt,j)=>'<button data-act="answer" data-i="'+j+'" class="'+(j===answer?ok?'yes':'no':'')+'" '+(ok?'disabled':'')+'><b>'+'ABC'[j]+'</b><span>'+esc(opt)+'</span></button>').join('');
 const feedback=$('.explain')
 feedback.className='explain'+(answer<0?'':ok?' answer-panel answer-success':' answer-panel answer-error')
 feedback.innerHTML=answer<0?'':ok
  ?'<p class="feedback"><span class="answer-check" aria-hidden="true">✓</span> <strong data-en="Correct! ">¡Correcto! </strong>'+esc(why)+'</p>'+
   (streakReached?'<p class="answer-streak" data-en=" 3 in a row!"><span aria-hidden="true">🚀</span> ¡3 seguidas!</p>':'')+
   '<progress class="animated-meter feedback-meter" aria-label="Aciertos de la lección" max="8" value="'+score(idx)+'"></progress>'+
   '<button class="forward" data-act="forward" data-i18n="quiz.continue">Continuar</button>'
  :'<p class="feedback"><strong data-en="Review your answer.">Revisa tu respuesta.</strong> '+esc(why)+'</p>'+(hint&&hint!==why?'<p>'+esc(hint)+'</p>':'')+
   '<button class="forward" data-act="retry" data-i18n="quiz.continue">Continuar</button>';
 translateLabels($('.options'))
 if(answer>=0){
  if(!ok){
   feedback.classList.add('try-again')
   if(written){
    $('#written-value').setAttribute('aria-invalid','true')
    const example=document.createElement('details')
    example.className='answer-example'
    const summary=document.createElement('summary')
    summary.textContent=languageText('Ver respuesta y explicación','Show answer and explanation')
    const body=document.createElement('p')
    const code=document.createElement('code')
    code.textContent=written[2][0]
    body.append(code,' · '+why)
    example.append(summary,body)
    feedback.append(example)
   }
   if(p){
   const link=document.createElement('button')
   link.type='button'
   link.className='reading-jump'
   link.textContent=languageText('Ver la página '+p+' del libro','Open page '+p+' of the Spanish book')
   link.dataset.act='reading'
   feedback.append(link)
   }
   const help=document.createElement('button')
   help.type='button'
   help.className='reading-jump'
   help.dataset.act='lesson-help'
   help.textContent=languageText('Abrir tutor de la lección','Open lesson tutor')
   feedback.append(help)
  }else{
   const feedbackMeter=feedback.querySelector('.feedback-meter')
   fillProgress(feedbackMeter,previousScore)
   feedbackMeter.getBoundingClientRect()
   fillProgress(feedbackMeter,score(idx))
   if(submitted&&score(idx)>previousScore&&!motionPreference.matches){
    if(globalThis.Motion?.animate){
     meterAnimation?.cancel()
     meterAnimation=globalThis.Motion.animate(feedbackMeter,{
      scaleY:[1,1.35,1],boxShadow:['0 0 0 #b6ffb500','0 0 16px #b6ffb5','0 0 0 #b6ffb500'],
     },{duration:.55,delay:.30,ease:'easeOut'})
    }else feedbackMeter.classList.add('meter-hit')
   }
  }
  translateLabels(feedback)
  if(submitted)animateAnswerPanel(feedback)
  const target=$('.explain .forward')
  if(moveFocus){
   target?.focus({preventScroll:true})
   feedback.scrollIntoView({block:'center',behavior:'instant'})
  }
 }else $('.explain').classList.remove('try-again')
}
function progress(){
 const complete=count()===lessons.length
 const title=complete?languageText('¡Misión cumplida!','Mission complete!'):Math.round(100*solved()/256)+'% '+languageText('completado','complete')
 const badges=[
  [solved()>0,'Primer acierto','First correct answer','✓'],
  [count()>0,'Primera lección','First lesson','🚀'],
  [modules.some((_,i)=>perModule(i)===4),'Primer módulo','First module','🪐'],
 ].filter(([earned])=>earned).map(([,es,en,icon])=>'<li><span aria-hidden="true">'+icon+'</span> '+languageText(es,en)+'</li>').join('')
 const milestones=badges?'<h3 data-en="Badges">Insignias</h3><ul class="progress-badges">'+badges+'</ul>':''
 const certificate=complete?'<button class="resume" data-act="certificate" data-en="Print completion certificate">Imprimir certificado del curso</button>':''
 const modulesList=modules.map((name,i)=>'<button class="summary" data-act="jump" data-i="'+i+'">'+esc(moduleTitle(name,i))+'<small>'+perModule(i)+' / 4</small>›</button>').join('')
 const reset=solved()?'<button class="reset" data-act="reset" data-en="Reset progress">Reiniciar progreso</button>':''
 show('panel',courseMessage('nav.progress'),'<div class="content stats"><h2>'+title+'</h2><p>'+languageText('Llevas ','You have ')+solved()+languageText(' de 256 preguntas correctas y ',' of 256 correct answers and ')+count()+languageText(' de 32 lecciones completas.',' of 32 lessons complete.')+'</p>'+
  '<h3 data-en="Progress backup">Copia de progreso</h3><div class="transfer"><p class="storage-status" role="status"></p><div><button data-act="export" data-en="Export">Exportar</button><label data-en="Import">Importar<input type="file" accept=".json,application/json" aria-label="Importar progreso"></label></div><p role="status">Exporta una copia para llevarla a otro dispositivo. Importar combina los aciertos de ambas versiones. Los fallos se retiran al acertar en una ronda de repaso.</p></div>'+
  milestones+modulesList+certificate+'<button class="resume" data-act="start">'+startLabel()+' →</button>'+reset+'</div>');
 reflectStorage()
 $('.transfer input').onchange=async e=>{
  const f=e.target.files[0];if(!f)return;
  try{if(f.size>4096)throw Error();validate(JSON.parse(await f.text()));save();pickModule();home();progress();$('.transfer p:not(.storage-status)').textContent='Progreso combinado. Se han conservado todos tus aciertos.'}
  catch{$('.transfer p:not(.storage-status)').textContent='Archivo no válido. Selecciona un progreso de Mr.Mars.'}
 }
}
const pool=bank.flatMap((rows,i)=>rows.map((_,j)=>i*8+j))
let round=[],turn=0,replies=[],reviewing=false
const card=id=>bank[Math.floor(id/8)][id%8]
function updateReview(){
 const btn=$('[data-act="errors"]')
 btn.textContent=languageText('Repasar fallos · ','Review mistakes · ')+mistakes.size
 btn.disabled=!mistakes.size
 $('#checkpoint').textContent=solved()+languageText(' aciertos',' correct')
}
function remember(id,ok,exam=false){
 const i=Math.floor(id/8),j=id%8
 const wasComplete=score(i)===8
 if(ok){
  marks[j]=(marks[j]|(1<<i))>>>0
  if(exam)mistakes.delete(id)
 }else mistakes.add(id)
 save();updateReview()
 fillProgress($('.meter progress'),solved())
 if(ok&&!wasComplete&&score(i)===8)queueMicrotask(()=>{
  const feedback=$('.classroom .explain, .round-feedback')
  if(!feedback)return
  const badge=document.createElement('p')
  badge.className='lesson-complete'
  badge.setAttribute('role','status')
  badge.innerHTML='<span class="completion-scene" aria-hidden="true"><span class="launch-pad"></span><span class="completion-rocket">🚀</span>'+
   '<span class="completion-stars"><i>✦</i><i>✧</i><i>✦</i><i>✧</i><i>✦</i></span></span>'+
   '<span>'+languageText('Lección completada · ','Lesson complete · ')+score(i)+languageText(' de 8 aciertos',' of 8 correct')+'</span>'
  feedback.insertBefore(badge,feedback.querySelector('.forward'))
  badge.scrollIntoView({block:'nearest',behavior:'instant'})
  playLessonLaunch(badge.querySelector('.completion-scene'))
 })
}
function startRound(errors){
 reviewing=errors
 const list=errors?[...mistakes]:pool.slice()
 if(!list.length)return
 for(let i=list.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[list[i],list[j]]=[list[j],list[i]]
 }
 round=list.slice(0,10);replies=[];turn=0;showCard()
}
function showCard(){
 const id=round[turn],i=Math.floor(id/8),j=id%8
 const [pg,topic,q,opts,right,why]=displayedQuestion(i,j),choice=replies[turn],done=choice!==undefined
 const written=writtenQuestion(i,j)
 const optionList=written?writtenForm(done?$('#written-value')?.value:'',done):opts.map((item,k)=>'<button data-act="pick" data-i="'+k+'" '+(done?'disabled':'')+' class="'+(done?(k===right?'yes':choice===k?'no':''):'')+'"><b>'+'ABC'[k]+'</b><span>'+esc(item)+'</span></button>').join('')
 const result=done?'<div role="status" class="round-feedback '+(choice===right?'':'answer-shake')+'"><b>'+(choice===right?'<span class="answer-check" aria-hidden="true">✓</span> '+languageText('¡Correcto!','Correct!'):written?languageText('Respuesta esperada. ','Expected answer. ')+esc(written[2][0])+'.':languageText('La respuesta es la ','The answer is ')+'ABC'[right]+'.')+'</b> '+esc(why)+'</div><button data-act="advance" class="forward">'+(turn+1===round.length?languageText('Ver resultado','See results'):languageText('Siguiente pregunta →','Next question →'))+'</button>':''
 const snippet=j===3?'<pre><code class="language-python">'+esc(lessons[i][3])+'</code></pre>':''
 show('panel round',reviewing?languageText('Repasar fallos','Review mistakes'):languageText('Prueba rápida','Quick quiz'),'<div class="content">'+(courseLanguage==='en'&&!englishQuestions[i]?'<p class="lesson-language-note" lang="en">This question is in Spanish.</p>':'')+'<div class="round-line"><span>'+(turn+1)+languageText(' de ',' of ')+round.length+'</span><span>'+readingLabel(pg)+'</span></div><progress max="'+round.length+'" value="'+(turn+Number(done))+'"></progress><p class="round-sub">'+esc(lessonTitle(i))+' · '+esc(topic)+'</p>'+snippet+'<h3>'+esc(displayedPrompt(i,j,q))+'</h3><div class="options">'+optionList+'</div>'+result+'</div>')
 if(done){$('.round .forward').focus({preventScroll:true});$('.round-feedback').scrollIntoView({block:'nearest'})}
}
dlg.addEventListener('submit',event=>{
 if(!event.target.matches('.written-answer'))return
 event.preventDefault()
 const field=event.target.querySelector('input'),input=field.value.trim()
 if(!input||field.readOnly)return
 const inLesson=view==='classroom'
 const id=inLesson?idx*8+step:round[turn]
 const entry=writtenQuestion(Math.floor(id/8),id%8)
 if(!entry)return
 const right=card(id)[4],ok=sameWritten(input,entry)
 remember(id,ok,!inLesson)
 if(inLesson){answer=ok?right:3;renderQuiz(true,lessonFeedback(ok))}
 else{replies[turn]=ok?right:-1;showCard()}
})
function endRound(){
 const bad=round.filter((id,t)=>replies[t]!==card(id)[4])
 const recap=bad.map(id=>'<button class="summary" data-act="revisit" data-i="'+id+'">'+esc(displayedQuestion(Math.floor(id/8),id%8)[1])+'<small>'+readingLabel(card(id)[0])+'</small> →</button>').join('')
 show('panel round',languageText('Resultado','Results'),'<div class="content"><h2>'+(round.length-bad.length)+languageText(' de ',' of ')+round.length+languageText(' aciertos',' correct')+'</h2><p>'+(bad.length?languageText('Vuelve a las lecciones para revisar estas preguntas.','Revisit the lessons to review these questions.'):languageText('¡Ronda completada sin errores!','Perfect round!'))+'</p>'+recap+'<div class="round-buttons">'+(mistakes.size?'<button data-act="errors" class="resume">Repasar fallos · '+mistakes.size+'</button>':'')+'<button data-act="round" class="read" data-en="Another quiz">Otra prueba</button></div></div>')
}

const headerLayout=matchMedia('(max-width:860px)')
const headerLanguage=$('header [data-language]')
function moveHeaderLanguage(){
 if(headerLayout.matches)$('header .links').append(headerLanguage)
 else $('header [data-act="progress"]').before(headerLanguage)
}
moveHeaderLanguage()
headerLayout.addEventListener('change',moveHeaderLanguage)
function toggleMenu(show){$('.links').classList.toggle('shown',show);$('.hamb').setAttribute('aria-expanded',String(show))}
document.addEventListener('keydown',event=>{
 if(event.key==='Escape'&&$('.links').classList.contains('shown')){
  toggleMenu(false)
  $('.hamb').focus()
 }
})
document.addEventListener('click',async e=>{
 const button=e.target.closest('[data-act]'),act=button?.dataset.act,i=Number(button?.dataset.i);
 if(act==='share-lesson')e.preventDefault();
 if(act!=='menu')toggleMenu(false);
 if(act&&act!=='menu')await progressReady;
 if(e.target===dlg){closeView();return}
 switch(act){
 case 'free':openShell(false);$('.free').click();break;
 case 'round':startRound(false);break;
 case 'errors':startRound(true);break;
 case 'pick':if(replies[turn]===undefined){replies.push(i);remember(round[turn],i===card(round[turn])[4],true);showCard()}break;
 case 'advance':if(++turn===round.length)endRound();else showCard();break;
 case 'revisit':lesson(Math.floor(i/8));task(i%8);break;
 case 'tutor':openShell(false);$('.jump-tutor').click();break;
 case 'lesson-help':openShell(true);$('.jump-tutor').click();break;
 case 'project':openShell(false);$('#exercisePick').value=String(i);$('.extra').click();break;
 case 'deep-practice':{
  const source=button.closest('details').querySelector('.deep-code').content.textContent
  openShell(false)
  $('.free').click()
  const editor=$('#draft')
  editor.value=source
  editor.dispatchEvent(new Event('input',{bubbles:true}))
  if(i===0)$('.full-tab').click()
  break
 }
 case 'final-mission':{
  openShell(false)
  $('.free').click()
  const editor=$('#draft')
  editor.value=[
   'def informe(lecturas):',
   '    # 1. Conserva las lecturas mayores o iguales a cero.',
   '    validas = []',
   '    # 2. Devuelve un resumen, o "Sin datos" si no hay lecturas válidas.',
   '    return "Por completar"',
   '',
   'print(informe([4, -1, 0, 7]))',
   'print(informe([-3, -1]))',
   'print(informe([0]))',
  ].join('\n')
  editor.dispatchEvent(new Event('input',{bubbles:true}))
  break
 }
 case 'nav-console':
 case 'practice':openShell(false);break;
 case 'challenge':openShell(true);break;
 case 'menu':toggleMenu(!$('.links').classList.contains('shown'));break;
 case 'start':lesson(nextLesson());break;
 case 'nav-book':
 case 'book':book(page);break;
 case 'book-page':book(i);break;
 case 'chapter-quiz':{
  const lessonIndex=Math.floor(i/8),chapter=button.closest('.book-chapter')
  const chapterIndex=Array.from($('#chapter-list').children).indexOf(chapter)
  const start=chapters[chapterIndex][1],end=chapters[chapterIndex+1]?.[1]??appendixPage
  const next=bank[lessonIndex].findIndex(([p],j)=>p>=start&&p<end&&!has(lessonIndex,j))
  lesson(lessonIndex,next>=0?next:i%8)
  break
 }
 case 'module':{
  const open=!expanded.has(i)
  if(open)expanded.add(i);else expanded.delete(i)
  const button=$('[data-act="module"][data-i="'+i+'"]')
  button.setAttribute('aria-expanded',String(open))
  button.lastChild.textContent=open?'⌃':'⌄'
  button.closest('.module').querySelector('.module-fold').inert=!open
  break
 }
 case 'tier':selectedTier=i;filter();break;
 case 'jump':selectedTier=-1;pending=false;$('#query').value='';expanded=new Set([i]);closeView();$('#curso').scrollIntoView();break;
 case 'pending':pending=!pending;filter();break;
 case 'clear':selectedTier=-1;pending=false;$('#query').value='';filter();break;
 case 'close':closeView();break;
 case 'lesson':lesson(i);break;
 case 'share-lesson':{
  try{
   await navigator.clipboard.writeText(button.href)
   button.textContent=languageText('Enlace copiado','Link copied')
  }catch{
   const range=document.createRange(),selection=getSelection()
   button.textContent=button.href
   range.selectNodeContents(button)
   selection.removeAllRanges()
   selection.addRange(range)
  }
  break
 }
 case 'questions':$('.question-title').focus({preventScroll:true});$('.question-title').scrollIntoView({block:'start'});break;
 case 'task':task(i);break;
 case 'expand':book(leaf,true);break;
 case 'prev':go(page-1);break;
 case 'next':go(page+1);break;
 case 'left':pagePanel(leaf-1);break;
 case 'right':pagePanel(leaf+1);break;
 case 'reading':
  if(bank[idx][step][0])book(bank[idx][step][0],true);
  break;
 case 'sync':pagePanel(bank[idx][step][0]);break;
 case 'zoom':
  if(textMode){largeBookText=!largeBookText;updateBookZoom()}
  else{zoom=!zoom;go(page)}
  break;
 case 'format':textMode=!textMode;go(page);break;
 case 'pdf':$('#pdf').click();break;
 case 'answer':{
  answer=i
  const ok=i===bank[idx][step][4]
  remember(idx*8+step,ok)
  renderQuiz(true,lessonFeedback(ok))
  break
 }
 case 'retry':
  answer=-1
  renderQuiz()
  ;($('.written-answer input')||$('.options button'))?.focus()
  break;
 case 'forward':if(upcoming()>=0)task(upcoming());else if(idx<lessons.length-1&&(score(idx+1)<8||review))lesson(idx+1);else if(first()>=0)lesson(first());else progress();break;
 case 'progress':progress();break;
 case 'certificate':
  if(count()!==lessons.length)break
  show('certificate','Mr.Mars Python','<div class="content certificate-sheet"><h2 data-en="Certificate of completion">Certificado de finalización</h2>'+
   '<p data-en="Complete course · 32 lessons · 256 correct answers">Curso completo · 32 lecciones · 256 aciertos</p>'+
   '<label><span data-en="Name on the certificate">Nombre en el certificado</span> <input type="text" maxlength="80"></label>'+
   '<button data-act="print-certificate" data-en="Print">Imprimir</button></div>')
  break;
 case 'print-certificate':window.print();break;
 case 'backup':progress();$('[data-act="export"]').focus();break;
 case 'reset':if(confirm('¿Borrar todo tu progreso de esta copia?')){marks=Array(8).fill(0);mistakes.clear();last=-1;page=1;save();pickModule();home();progress()}break;
 case 'export':{
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([serialize()],{type:'application/json'}));a.download='Mi-progreso-MrMars.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);
 const scope=button.closest('dialog')||document.body;
 let notice=scope.querySelector('.export-notice');
 if(!notice){
  notice=document.createElement('p');notice.className='export-notice';notice.setAttribute('role','status');
  button.after(notice);
 }
 notice.textContent=languageText('Progreso exportado','Progress exported');
 break}
 case 'copy':{
  const code=button.closest('.snippet, .lesson-explanation').querySelector('pre code')
  try{
   await navigator.clipboard.writeText(code.textContent)
   button.textContent=languageText('Copiado','Copied')
  }catch{
   const selection=getSelection(),range=document.createRange()
   range.selectNodeContents(code)
   selection.removeAllRanges()
   selection.addRange(range)
   button.textContent=languageText('Código seleccionado','Code selected')
  }
  break
 }
 }
});
document.addEventListener('keydown',e=>{if(view==='reader'&&!e.target.matches('select,input')){if(e.key==='ArrowRight')go(page+1);if(e.key==='ArrowLeft')go(page-1)}});
$('#pdf').href=pdf?URL.createObjectURL(new Blob([Uint8Array.from(atob(pdf),c=>c.charCodeAt(0))],{type:'application/pdf'})):'pythonlearn.pdf';
const vid=$('video'),trip=$('.trip'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
let scheduled=false;
function refresh(){
 scheduled=false;
 const y=trip.getBoundingClientRect().top;
 const active=['#practicar','#curso'].find(id=>$(id).getBoundingClientRect().top<innerHeight*.45)??'#inicio';
 $('.links').querySelectorAll('a').forEach(link=>{
  if(link.getAttribute('href')===active)link.setAttribute('aria-current','location');
  else link.removeAttribute('aria-current');
 });
 if(vid.duration&&!reduced.matches&&!vid.seeking&&y>-trip.offsetHeight){
 const t=Math.min(vid.duration-.035,Math.max(0,-y/trip.offsetHeight*vid.duration));
 if(Math.abs(vid.currentTime-t)>.025)vid.currentTime=t;
 }
}
const connection=navigator.connection
if(vid.dataset.src&&!reduced.matches&&!connection?.saveData&&!['slow-2g','2g','3g'].includes(connection?.effectiveType)&&!matchMedia('(max-width:730px)').matches){
 vid.src=vid.dataset.src
 vid.preload='auto'
}
function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(refresh)}}
vid.addEventListener('seeked',schedule);window.addEventListener('scroll',schedule,{passive:true});
const languageNotice=document.createElement('aside')
languageNotice.className='language-notice'
languageNotice.lang='en'
languageNotice.hidden=true
languageNotice.innerHTML='<p><strong>English beta</strong> · All 32 lessons, 256 questions and 64 challenges are available in English. The embedded book and some tutor responses are in Spanish.</p>'+
 '<button type="button" aria-label="Dismiss English beta notice">×</button>'
$('.route-heading').before(languageNotice)
const betaNoticeKey='mr-mars-english-beta-dismissed'
let betaNoticeDismissed=false
try{betaNoticeDismissed=sessionStorage.getItem(betaNoticeKey)==='1'}catch{}
languageNotice.querySelector('button').onclick=()=>{
 betaNoticeDismissed=true
 languageNotice.hidden=true
 try{sessionStorage.setItem(betaNoticeKey,'1')}catch{}
 const heading=$('.route-heading h2')
 heading.tabIndex=-1
 heading.focus({preventScroll:true})
}
function applyCourseLanguage(){
 languageNotice.hidden=courseLanguage!=='en'||betaNoticeDismissed
 translateCourseShell()
 reflectStorage()
 if(view==='classroom'){
  $('.dialog-top span').textContent=classroomTitle()
  dlg.setAttribute('aria-label',classroomTitle())
  refreshStudyText()
  const streak=Boolean($('.answer-streak'))
  const celebration=$('.lesson-complete')
  renderQuiz(false,streak,false)
  if(celebration)$('.explain').prepend(celebration)
 }
 home()
}
document.addEventListener('course-language-change',applyCourseLanguage)
renderChapterRoute();applyCourseLanguage();refresh();
updateModuleMotion()
startProjectMotion()
motionPreference.addEventListener('change',updateModuleMotion)
function openLevel(){
 const i=levels.findIndex(name=>'#'+normalize(name)===location.hash)
 if(i<0)return
 selectedTier=i;filter();picker.scrollIntoView({block:'center'})
}
async function openCourseLocation(){
 const direct=location.hash.match(/^#leccion\/(\d{1,2})-/)
 if(direct){
  await progressReady
  const index=Number(direct[1])-1
  if(index>=0&&index<lessons.length&&(view!=='classroom'||idx!==index))lesson(index)
  return
 }
 openLevel()
}
window.addEventListener('hashchange',openCourseLocation)
openCourseLocation()
const solutionCode=$('.telemetry-solution code')
if(solutionCode)globalThis.Prism?.highlightElement(solutionCode)
