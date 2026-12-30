"""Refresh the standalone ZIP using the current web course."""
from pathlib import Path
import base64
from io import BytesIO
from PIL import Image
import json
import re
import subprocess
import sys
import zipfile

src = Path(sys.argv[1])
dest = Path('MrMars-Offline.zip')
pattern = r'(<script id="data" type="application/json">)(.*?)(</script>)'

def encode(value):
    return json.dumps(value, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')

with zipfile.ZipFile(src) as old:
    template = old.read('MrMars.html').decode()
    native = old.read('Consola-MrMars.py').decode()
    readme = old.read('LEEME.txt').decode()

html = Path('index.html').read_text()
course = json.loads(re.search(pattern, html, re.S)[2])
def compact_page(page):
    header, encoded = page.split(',', 1)
    if header != 'data:image/jpeg;base64':
        return page
    original = base64.b64decode(encoded)
    with Image.open(BytesIO(original)) as image, BytesIO() as output:
        image.save(output, 'WEBP', quality=82, method=5)
        compact = output.getvalue()
    if len(compact) >= len(original):
        return page
    return 'data:image/webp;base64,' + base64.b64encode(compact).decode()

course['pages'] = [
    compact_page(page) for file in sorted(Path('.').glob('lectura-*.json'))
    for page in json.loads(file.read_text())
]
course['pdf'] = base64.b64encode(Path('pythonlearn.pdf').read_bytes()).decode()
course['bookText'] = json.loads(Path('libro-texto.json').read_text(encoding='utf-8'))
assert len(course['pages']) == course['bookPages']
console = Path('consola.js').read_text()
code = console + ';console.log(JSON.stringify(drills))'
drills = json.loads(subprocess.check_output(['node','-e',code]))
size = len(course['lessons'])
practices = {
    i+1:(course['lessons'][i%size][0]+(' · Guiado' if i<size else ' · Desafío'), start, goal, hint, expected, solution)
    for i,(_,goal,hint,expected,start,solution) in enumerate(drills)
}
native = re.sub(r'EJERCICIOS = .*',lambda _: 'EJERCICIOS = '+repr(practices),native,count=1)
license_notice = re.search(r'<p id="licencias">.*?</p>', html, re.S)[0]
license_text = re.sub(r'<a [^>]*href="([^"]*)"[^>]*>([^<]*)</a>', r'\2 (\1)', license_notice)
license_text = re.sub(r'<[^>]+>', '', license_text.replace('<br>', '\n'))
readme = readme.split('Web y ejercicios de Mr.Mars.')[0] + (
    'Web y ejercicios de Mr.Mars.\n' + license_text + '\n'
    'Edición española publicada en https://es.py4e.com/book. '
    'El PDF conserva sus créditos originales. Los subrayados se aplican en el lector del curso.\n'
    'Para ejecutar Pyodide sin internet, extrae el ZIP y abre Abrir-curso.py con Python 3.\n'
    'Para elegir Q2_K, Q4_K_M o FP16, usa el mismo lanzador y abre Consola → Tutor de Python → IA experimental.\n'
    'Los modelos se descargan de Hugging Face la primera vez. Si el navegador conserva la descarga, puedes activarla sin internet desde el mismo lanzador.\n'
)
standalone = template[:template.index('<script id="worker-source"')].split('<!-- Course editor libraries -->')[0]
standalone = standalone.replace('<body>', '<body id="arriba"><a class="skip-content" href="#contenido" data-en="Skip to content">Saltar al contenido</a>', 1)
standalone = standalone.replace('<main>', '<main id="contenido" tabindex="-1">', 1)
if 'class="site-tools"' not in standalone:
    standalone = standalone.replace('</footer>', '<div class="wrap site-tools"><a href="#arriba" data-en="Back to top">Volver arriba ↑</a></div></footer>', 1)
language_select = re.search(r'<select class="course-language".*?</select>', html)[0]
standalone = re.sub(r'<select class="course-language".*?</select>', "", standalone)
standalone = standalone.replace('<button class="progress"', language_select + '<button class="progress"', 1)
save_alert = re.search(r'<p id="alert"[^>]*>.*?</p>', html)[0]
standalone = re.sub(r'<p id="alert"[^>]*>.*?</p>', lambda _: save_alert, standalone)
course_nav = re.search(r'<nav class="links"[^>]*>.*?</nav>', html, re.S)[0]
standalone = re.sub(r'<nav class="links"[^>]*>.*?</nav>', lambda _: course_nav, standalone, flags=re.S)
standalone = standalone.replace("worker-src blob:", "worker-src 'self' blob:")
standalone = re.sub(r'<script id="course-theme">.*?</script>', '', standalone, flags=re.S)
standalone = standalone.replace('<body id="arriba">', '<script id="course-theme">'+Path('tema.js').read_text(encoding='utf-8')+'</script><body id="arriba">', 1)
editor_css = Path('vendor/codemirror/codemirror.css').read_text(encoding='utf-8')+'\n'+Path('vendor/aos/aos.css').read_text(encoding='utf-8')
standalone = re.sub(r'<style>.*?</style>',lambda _: '<style>'+editor_css+'\n'+Path('estilos.css').read_text()+'\n'+Path('tema.css').read_text()+'</style>',standalone,flags=re.S)
standalone = standalone.replace(
    '<a href="https://github.com/Cosmos2614/Mr.Mars-Python/issues" target="_blank" rel="noopener">Avisar de un fallo ↗</a>',
    '<a href="#avisar">Ayuda</a>',
)
standalone = standalone.replace('Raúl González Duque','Charles R. Severance').replace('CC BY 2.5 ES','CC BY-NC-SA 3.0').replace('https://creativecommons.org/licenses/by/2.5/es/','https://creativecommons.org/licenses/by-nc-sa/3.0/deed.es').replace('Python-para-todos.pdf','pythonlearn.pdf')
standalone = re.sub(
    r'<p id="licencias">.*?</p>|<p>Python para todos · Charles R\. Severance · .*?</p>',
    lambda _: license_notice, standalone, count=1, flags=re.S,
)
assert license_notice in standalone
standalone = re.sub(r'(<video[^>]+? src=")data:video/mp4;base64,[^"]+',lambda m:m[1]+'data:video/mp4;base64,'+base64.b64encode(Path('viaje.mp4').read_bytes()).decode(),standalone)
# Share the syllabus and hero introduction with the web edition.
syllabus = html[html.index('<section class="wrap syllabus"'):html.index('</section></main>')]
syllabus = syllabus[:syllabus.index('<section class="offline-download"')]
syllabus = syllabus.replace(
    '<a href="pythonlearn.pdf" target="_blank" rel="noopener">Abrir PDF original</a>',
    '<button type="button" data-act="pdf">Descargar PDF original</button>',
)
start = standalone.index('<section class="wrap syllabus"')
end = standalone.index('</section></main>', start)
standalone = standalone[:start] + syllabus + standalone[end:]
hero_title = re.search(r'<h1 class="scroll-scrub__title"[^>]*>.*?</h1>', html)[0]
standalone = re.sub(r'<h1 class="scroll-scrub__title"[^>]*>.*?</h1>', lambda _: hero_title, standalone)
intro = re.search(r'<p class="scroll-scrub__body"[^>]*>.*?</p>', html)[0]
standalone = re.sub(r'<p class="scroll-scrub__body"[^>]*>.*?</p>', lambda _: intro, standalone)
actions = re.search(r'<div class="scroll-scrub__actions">.*?</div>', html, re.S)[0]
standalone = re.sub(r'<div class="scroll-scrub__actions">.*?</div>', lambda _: actions, standalone)
next_lesson = re.search(r'<p class="hero-next"[^>]*>.*?</p>', html)[0]
standalone = re.sub(r'\n\s*<p class="hero-next"[^>]*>.*?</p>', '', standalone)
standalone = standalone.replace(actions, actions + '\n' + next_lesson, 1)
standalone = re.sub(r'<p class="hero-tutor">.*?</p>', '', standalone, flags=re.S)
local_course = Path('curso.js').read_text().replace("lessons,from?idx:last,'',tutorProgress);","lessons,from?idx:last,localPython,tutorProgress);")
explanations = Path('explicaciones.js').read_text(encoding='utf-8')
english_course = Path("curso-en.js").read_text(encoding="utf-8")
language_js = Path("i18n.js").read_text(encoding="utf-8")
animations_js = Path('animaciones.js').read_text(encoding='utf-8')
progress_js = Path('course-progress.js').read_text(encoding='utf-8')
worker = Path('practica-worker.js').read_text()
# Inline the editor and highlighter so the extracted HTML also works with file://.
standalone += '<!-- Course editor libraries -->'
for asset,attrs in [
    ('vendor/prism/prism-core.min.js',' data-manual'),
    ('vendor/prism/prism-python.min.js',''),
    ('vendor/codemirror/codemirror.js',''),
    ('vendor/codemirror/python.js',''),
    ('vendor/motion/motion.js',''),
    ('vendor/auto-animate/auto-animate.js',''),
    ('vendor/aos/aos.js',''),
    ('vendor/lottie/lottie.min.js',''),
    ('vendor/canvas-confetti/confetti.js',''),
]:
    code = Path(asset).read_text(encoding='utf-8')
    assert '</script' not in code.lower()
    standalone += '<script'+attrs+'>'+code+'</script>'
standalone += (
    '<script id="worker-source" type="text/plain">'+worker+'</script>'
    '<script id="data" type="application/json">'+encode(course)+'</script>'
    '<script>\n'+progress_js+'\n'+console+'\nconst localPython='+encode(native)+';\n'+explanations+'\n' + language_js + '\n' +english_course+'\n'+animations_js+'\n'+local_course+'\n</script></body></html>'
)
with zipfile.ZipFile(dest,'w',zipfile.ZIP_DEFLATED) as out:
    out.writestr('MrMars.html',standalone)
    out.writestr('Consola-MrMars.py',native)
    out.writestr('LEEME.txt',readme)
    for filename in ['faq.html','faq-en.html']:
        faq = Path(filename).read_text(encoding='utf-8').replace('href="./"', 'href="MrMars.html"')
        faq = faq.replace('<script defer src="privacidad.js"></script>', '')
        faq = re.sub(r'<a href="privacidad.html">[^<]*</a>', '', faq)
        out.writestr(filename,faq)
    out.write('estilos.css')
    out.write('tema.css')
    out.write('tema.js')
    out.write('course-progress.js')
    out.write('LICENSE-FAQ-PYTHON.txt')
    out.write('scripts/Abrir-curso.py','Abrir-curso.py')
    out.write('python-worker.js')
    out.write('tutor-cpu.mjs')
    for name in ['prism','codemirror','motion','auto-animate','aos','lottie','canvas-confetti']:
        out.write(Path('vendor') / name / 'LICENSE')
    for asset in sorted(Path('vendor/wllama').iterdir()):
        out.write(asset)
    for asset in sorted(Path('vendor/pyodide').iterdir()):
        out.write(asset)
    out.write('pythonlearn.pdf')
    out.write('LICENSE')
    for i,lesson in enumerate(course['lessons'],1):
        out.writestr('Ejemplos/Leccion-'+str(i).zfill(2)+'.py',lesson[3]+'\n')
