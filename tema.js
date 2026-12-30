(() => {
 const key = 'mr-mars-theme'
 const root = document.documentElement
 function apply(theme) {
  const light = theme === 'light'
  root.dataset.theme = light ? 'light' : 'dark'
  const label = root.lang === 'en' ? 'Light mode' : 'Modo claro'
  for (const button of document.querySelectorAll('[data-theme-toggle]')) {
   button.setAttribute('aria-pressed', String(light))
   button.setAttribute('aria-label', label)
   button.title = label
  }
 }

 try { apply(localStorage.getItem(key)) } catch { apply('dark') }
 document.addEventListener('DOMContentLoaded', () => apply(root.dataset.theme))
 document.addEventListener('course-language-change', () => apply(root.dataset.theme))
 window.addEventListener('storage', event => {
  if (event.key === key || event.key === null) apply(event.newValue)
 })
 document.addEventListener('click', event => {
  if (!event.target.closest('[data-theme-toggle]')) return
  const theme = root.dataset.theme === 'light' ? 'dark' : 'light'
  apply(theme)
  try { localStorage.setItem(key, theme) } catch {}
 })
})()
