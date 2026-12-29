'use strict'

const languageKey='mr-mars-language'
const defaultCourseLanguage='es'
const courseLocales={
 es:{
  name:'Español',
  faq:'faq.html',
  messages:{
   'language.label':'Idioma',
   'nav.home':'Inicio',
   'nav.course':'Curso',
   'nav.practice':'Practicar',
   'nav.console':'Consola',
   'nav.book':'Libro',
   'nav.progress':'Mi progreso',
   'nav.close':'Cerrar',
   'search.placeholder':'Buscar',
   'search.label':'Buscar lecciones',
   'quiz.continue':'Continuar',
   'download.model':'Descarga del modelo',
   'download.python':'Carga de Python 3',
   'study.objective':'Objetivo',
   'study.example':'Ejemplo en Python',
   'study.copy':'Copiar ejemplo',
   'study.trace':'Cómo se ejecuta',
   'study.try':'Prueba un cambio',
   'study.check':'Comprobar mi predicción',
  },
 },
 en:{
  name:'English (beta)',
  faq:'faq-en.html',
  messages:{
   'language.label':'Language',
   'nav.home':'Home',
   'nav.course':'Course',
   'nav.practice':'Practice',
   'nav.console':'Console',
   'nav.book':'Book',
   'nav.progress':'My progress',
   'nav.close':'Close',
   'search.placeholder':'Search',
   'search.label':'Search lessons',
   'quiz.continue':'Continue',
   'download.model':'Model download',
   'download.python':'Loading Python 3',
   'study.objective':'Goal',
   'study.example':'Python example',
   'study.copy':'Copy example',
   'study.trace':'How it runs',
   'study.try':'Try changing it',
   'study.check':'Check my prediction',
  },
 },
}

function readCourseLanguage(){
 try{
  const saved=localStorage.getItem(languageKey)
  if(Object.hasOwn(courseLocales,saved))return saved
 }catch{}
 return defaultCourseLanguage
}

let courseLanguage=readCourseLanguage()
const courseMessage=key=>courseLocales[courseLanguage].messages[key]??
 courseLocales[defaultCourseLanguage].messages[key]??key

// Adapter for existing course content with inline Spanish and English variants.
const languageText=(spanish,english)=>courseLanguage==='en'?english:spanish
const languagePicker='<select class="course-language" data-language aria-label="Idioma"></select>'
const originalLabels=new WeakMap()
const initializedPickers=new WeakSet()

function translateLabels(root=document){
 document.documentElement.lang=courseLanguage
 for(const label of root.querySelectorAll('[data-i18n], [data-en]')){
  // Work on the text node so icons and other child elements survive a language change.
  const text=[...label.childNodes].find(node=>node.nodeType===3&&node.textContent.trim())
  if(!text)continue
  if(!originalLabels.has(label))originalLabels.set(label,text.nodeValue)
  text.nodeValue=label.dataset.i18n
   ?courseMessage(label.dataset.i18n)
   :label.getAttribute('data-'+courseLanguage)??originalLabels.get(label)
 }
 for(const [marker,attribute] of [['data-i18n-label','aria-label'],['data-i18n-placeholder','placeholder']]){
  for(const element of root.querySelectorAll('['+marker+']')){
   element.setAttribute(attribute,courseMessage(element.getAttribute(marker)))
  }
 }
 for(const select of root.querySelectorAll('[data-language]')){
  if(!initializedPickers.has(select)){
   select.replaceChildren(...Object.entries(courseLocales).map(([code,locale])=>{
    const option=document.createElement('option')
    option.value=code
    option.lang=code
    option.textContent=locale.name
    return option
   }))
   initializedPickers.add(select)
  }
  select.value=courseLanguage
  select.setAttribute('aria-label',courseMessage('language.label'))
 }
}

function translateCourseShell(){
 translateLabels()
 const faq=courseLocales[courseLanguage].faq??courseLocales[defaultCourseLanguage].faq
 document.querySelectorAll('[data-course-faq]').forEach(link=>{link.href=faq})
}

function setCourseLanguage(language){
 if(!Object.hasOwn(courseLocales,language)||courseLanguage===language)return
 courseLanguage=language
 try{localStorage.setItem(languageKey,language)}catch{}
 document.dispatchEvent(new Event('course-language-change'))
}

document.addEventListener('change',event=>{
 if(event.target.matches('[data-language]'))setCourseLanguage(event.target.value)
})
