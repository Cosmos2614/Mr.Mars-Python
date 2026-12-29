'use strict'

const languageKey='mr-mars-language'
let courseLanguage='es'
try{
 if(localStorage.getItem(languageKey)==='en')courseLanguage='en'
}catch{}

const languageText=(spanish,english)=>courseLanguage==='en'?english:spanish
const languagePicker='<select class="course-language" data-language aria-label="Idioma"><option value="es" lang="es">Español</option><option value="en" lang="en">English</option></select>'
const spanishLabels=new WeakMap()

function translateLabels(root=document){
 document.documentElement.lang=courseLanguage
 for(const label of root.querySelectorAll('[data-en]')){
  // A direct text node preserves decorative icons in the same control.
  const text=[...label.childNodes].find(node=>node.nodeType===3&&node.textContent.trim())
  if(!text)continue
  if(!spanishLabels.has(label))spanishLabels.set(label,text.nodeValue)
  text.nodeValue=languageText(spanishLabels.get(label),label.dataset.en)
 }
 for(const select of root.querySelectorAll('[data-language]')){
  select.value=courseLanguage
  select.setAttribute('aria-label',languageText('Idioma','Language'))
 }
}

function translateCourseShell(){
 translateLabels()
 document.querySelectorAll('[data-course-faq]').forEach(link=>{
  link.href=languageText('faq.html','faq-en.html')
 })
 const query=document.querySelector('#query')
 query.placeholder=languageText('Buscar','Search')
 query.setAttribute('aria-label',languageText('Buscar lecciones','Search lessons'))
}

document.addEventListener('change',event=>{
 if(!event.target.matches('[data-language]'))return
 courseLanguage=event.target.value==='en'?'en':'es'
 try{localStorage.setItem(languageKey,courseLanguage)}catch{}
 document.dispatchEvent(new Event('course-language-change'))
})
