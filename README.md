# Python con Mr.Mars
<img width="431" height="217" alt="Captura de pantalla 2026-12-25 215627" src="https://github.com/user-attachments/assets/2455d02f-243b-4db5-b209-bd8f3955f65b" />


Curso de Python 3 en español creado por **Mr.Mars**. Incluye 32 lecciones junto a las páginas del libro, 256 preguntas explicadas y 64 retos.

## Cómo estudiar

- **Curso** abre el temario, con búsqueda por tema, código o página.
- **Practicar** reúne la consola y las pruebas de repaso.
- **Repaso** prepara una ronda de diez preguntas sin repetir. En **Repasar fallos** vuelves a practicar las que fallaste hasta acertarlas.
- **Consola** permite ejecutar ejemplos con un simulador local limitado a las funciones de los retos. La pestaña **Python 3 completo** ejecuta Python en el navegador con Pyodide alojado en este repositorio. El tutor empieza con fichas ya escritas. Pulsa **Activar IA** para generar respuestas a preguntas nuevas en el dispositivo. Si una consulta quedó pendiente, el tutor la envía al modelo local cuando termina de cargar.
- **Mi progreso** guarda tus aciertos en el navegador. Usa **Exportar** e **Importar** para trasladarlos de otra web o de la edición anterior. Se conservan las respuestas antiguas, pero al duplicar el número de preguntas cambia el porcentaje.
- **Curso offline** descarga el ZIP. Extrae los archivos y abre MrMars.html en tu navegador. Para ejecutar Pyodide en el navegador sin conexión, abre Abrir-curso.py con Python 3. También puedes abrir Consola-MrMars.py para usar la consola nativa.

## Idiomas

El selector usa el registro de idiomas y los diccionarios de interfaz de `i18n.js`. Para añadir un idioma, registra su código y su nombre en `courseLocales` e incorpora sus traducciones por clave. Las claves sin traducir usan el español. Las vistas anteriores también admiten atributos por idioma como `data-en` para los textos que todavía no usan claves. El contenido en inglés vive en `curso-en.js` y conserva los índices de lecciones y preguntas del curso original.

El resaltado de los ejemplos usa Prism 1.30.0 y el editor usa CodeMirror 5.65.21 con modo Python. Las bibliotecas y sus licencias están en `vendor/`.

Motion 12.23.24 anima la entrada de las respuestas y AutoAnimate 0.8.4 anima los cambios del temario al filtrar. Ambas bibliotecas se sirven localmente y sus licencias están en `vendor/`.

AOS anima una vez la cuadrícula de proyectos. Lottie Web dibuja la mascota del curso y canvas-confetti celebra las lecciones completadas. Las bibliotecas se incluyen también en las descargas.

## Tutor de la web

La IA experimental usa Qwen2.5 Coder 0.5B Instruct en CPU mediante WebAssembly. Puedes elegir Q2_K (415 MB), Q4_K_M (491 MB) o FP16 (1,27 GB). Los pesos se descargan por tramos desde https://huggingface.co/Ian26/Qwen_2.5_Coder_0.5B y el navegador puede conservarlos en caché. Si informa de 2 GB de memoria o menos, se mantienen las fichas. En el ZIP, abre Abrir-curso.py con Python 3 para elegir y descargar una variante. Si el navegador conserva los pesos completos, puedes usarla después sin internet desde el mismo lanzador.

Escribe «revisa mi código» para incluir los primeros 600 caracteres del editor. Usa Mayús + Intro para cambiar de línea. El tutor conserva el último intercambio como contexto. Pulsa **Nueva conversación** para borrarlo. El código generado puede contener errores. Revísalo antes de ejecutarlo.

El directorio vendor/wllama incluye el módulo y el binario de un hilo de @wllama/wllama 2.3.7 con su licencia MIT. El módulo usa self.location.href en el trabajador web.

## Créditos

Web y ejercicios de Mr.Mars. *Python para todos. Explorando la información con Python 3*, de Charles R. Severance, se distribuye con licencia [CC BY-NC-SA 3.0](https://creativecommons.org/licenses/by-nc-sa/3.0/deed.es). El PDF conserva los créditos de la edición en español y se publica íntegro. El lector subraya pasajes relacionados. Los temas que amplían el libro marcan la lectura como preparación. [Edición oficial en español](https://es.py4e.com/book).

## Cloudflare Workers AI

El botón de consultas en línea se activa cuando se configura la URL pública del Worker. Usa el enlace AI de Cloudflare y el modelo Llama 3.1 8B Instruct Fast. La web no necesita claves. Cada consulta remota contiene la pregunta actual y, si el alumno lo marca, hasta 600 caracteres del editor. No se envía el historial.

1. Desde la raíz del repositorio, una persona autorizada en la cuenta de Cloudflare puede ejecutar `npx wrangler@4 login` y `npx wrangler@4 deploy`. Comprueba la cuota de Workers AI antes de publicar.
2. Ejecuta `node cloudflare/connect.mjs https://mr-mars-tutor.SUBDOMINIO.workers.dev` con el subdominio real. Esto configura el destino y la política de conexión de la página.
3. Ejecuta `node tests/cloud.mjs`, guarda los cambios de consola.js e index.html en Git y publica en main. Verifica una pregunta desde GitHub Pages.

El Worker comprueba el origen de GitHub Pages y aplica un límite de seis solicitudes por minuto por IP y ubicación de Cloudflare. El origen no autentica a quien llama y el límite no garantiza un máximo de gasto. Supervisa el consumo si usas un plan de pago.

## Aplicación instalable

### Paquete para Debian

Los instaladores se descargan desde [GitHub Releases](https://github.com/Cosmos2614/Mr.Mars-Python/releases). Para generar el paquete Debian a partir del ZIP del repositorio, ejecuta `sh scripts/debian.sh 1.2.11 /tmp/mr-mars-python_1.2.11_all.deb`. Instálalo con `sudo apt install ./mr-mars-python_1.2.11_all.deb` y busca **Python con Mr.Mars** en el menú, o ejecuta `mr-mars-python`. El lanzador abre el navegador y muestra una terminal que debe quedar abierta mientras estudias.

El paquete incluye el libro y el motor de Python en el navegador. Los modelos opcionales de Qwen se descargan por separado. Puedes trasladar el avance de la web con **Mi progreso → Exportar** y luego **Importar** en la versión instalada.

### Aplicación web

Abre [Instalar aplicación](https://cosmos2614.github.io/Mr.Mars-Python/#instalar) en una ventana normal de Chrome en Android, Windows o Linux, o en Edge de escritorio. Espera al aviso «Curso guardado» antes de desconectarte. La primera visita guarda unos 36 MB de contenido en el navegador. El progreso se conserva en ese perfil y se puede exportar desde «Mi progreso».

La aplicación web progresiva incluye las lecciones, el lector del libro, el PDF, las fichas y la práctica rápida sin conexión. Para guardar también Pyodide (unos 13 MB), abre «Python 3 completo» y pulsa «Guardar Python 3 sin conexión». El motor incluye Python 3.12 y SQLite. Pyodide se distribuye bajo MPL 2.0 y sus fuentes están en https://github.com/pyodide/pyodide/tree/0.27.7. Los avisos del motor y de CPython están en vendor/pyodide. Al cambiar los recursos guardados, incrementa la versión en sw.js para actualizar la caché. Cierra todas las ventanas del curso y vuelve a entrar para aplicar una actualización.

La prueba tests/app.cjs usa Playwright y Chromium en perfiles temporales. Configura MARS_URL con la dirección de la aplicación acabada en barra y ejecuta `node tests/app.cjs`.

Las lecciones, los textos y los ejercicios originales de Mr.Mars se publican bajo CC BY-NC-ND 4.0. El libro Python para todos, de Charles R. Severance, conserva su licencia CC BY-NC-SA 3.0.

### Paquete para Arch Linux

El selector «Estudia sin conexión» ofrece un paquete para Arch Linux. Instálalo con `sudo pacman -U ./mr-mars-python-1.2.11-1-any.pkg.tar.zst`. Requiere Python, xdg-utils y un navegador. Para reconstruirlo desde el instalador de Debian, ejecuta `sh scripts/arch.sh /tmp/mr-mars-python_1.2.11_all.deb /tmp/mr-mars-python-1.2.11-1-any.pkg.tar.zst` (requiere dpkg-deb, tar y zstd).
