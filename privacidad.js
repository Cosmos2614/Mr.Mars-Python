(() => {
 const key = 'mr-mars-analytics'
 let choice
 try { choice = localStorage.getItem(key) } catch {}
 let tag
 function loadAnalytics() {
  if (tag) return
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({'gtm.start': Date.now(), event: 'gtm.js'})
  tag = document.createElement('script')
  tag.async = true
  tag.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-KXGM3H2R'
  document.head.append(tag)
 }

 function choose(value) {
  choice = value
  try { localStorage.setItem(key, value) } catch {}
  if (value === 'yes') loadAnalytics()
  else if (tag) {
   for (const cookie of document.cookie.split(';')) {
    const name = cookie.split('=')[0].trim()
    if (!/^(_ga(?:_.*)?|_gid|_gat(?:_.*)?)$/.test(name)) continue
    for (const path of ['/', new URL('.', location.href).pathname]) {
     document.cookie = name + '=; Max-Age=0; Path=' + path
     document.cookie = name + '=; Max-Age=0; Path=' + path + '; Domain=' + location.hostname
    }
   }
   location.reload()
  }
 }

 // The downloadable HTML does not load this script.
 document.addEventListener('DOMContentLoaded', () => {
  const panel = document.createElement('aside')
  panel.className = 'analytics-choice'
  panel.hidden = Boolean(choice)
  const message = document.createElement('p')
  const accept = document.createElement('button')
  const reject = document.createElement('button')
  const options = document.createElement('button')
  const policy = document.createElement('a')
  policy.href = 'privacidad.html'
  for (const button of [accept,reject,options]) button.type = 'button'
  function labels() {
   const en = document.documentElement.lang === 'en'
   message.textContent = en ? 'Allow optional analytics to help us understand how the course is used?' : '¿Permites la analítica opcional para ayudarnos a entender cómo se usa el curso?'
   accept.textContent = en ? 'Accept analytics' : 'Aceptar analítica'
   reject.textContent = en ? 'Reject analytics' : 'Rechazar analítica'
   policy.textContent = en ? 'Privacy details' : 'Más sobre privacidad'
   options.textContent = en ? 'Analytics preferences' : 'Preferencias de analítica'
  }
  labels()
  document.addEventListener('course-language-change', labels)
  panel.append(message, accept, reject, policy)
  const footer = document.querySelector('.site-tools')
  footer.append(options)
  footer.after(panel)
  function save(value) {
   choose(value)
   panel.hidden = true
   options.setAttribute('aria-expanded', 'false')
   options.focus()
  }
  panel.id = 'analytics-preferences'
  options.setAttribute('aria-controls', panel.id)
  options.setAttribute('aria-expanded', String(!panel.hidden))
  options.onclick = () => {
   panel.hidden = !panel.hidden
   options.setAttribute('aria-expanded', String(!panel.hidden))
   if (!panel.hidden) accept.focus()
  }
  accept.onclick = () => save('yes')
  reject.onclick = () => save('no')
  if (choice === 'yes') loadAnalytics()
 })
 window.addEventListener('storage', event => {
  if ((event.key === key || event.key === null) && tag && event.newValue !== 'yes') location.reload()
 })
})()
