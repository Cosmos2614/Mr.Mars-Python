"""Abre el curso extraído en el navegador usando solo la interfaz local."""
import functools
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import webbrowser


folder = Path(__file__).resolve().parent
if not (folder / "MrMars.html").is_file():
    raise SystemExit("Extrae todo el ZIP antes de abrir el curso.")

handler = functools.partial(SimpleHTTPRequestHandler, directory=folder)
try:
    server = ThreadingHTTPServer(("127.0.0.1", 8765), handler)
except OSError as error:
    raise SystemExit("No se pudo abrir el puerto local 8765. Cierra la otra sesión del curso y vuelve a intentarlo.") from error

with server:
    url = "http://127.0.0.1:8765/MrMars.html"
    print(f"Abre {url}. Para cerrar el curso, pulsa Ctrl+C.")
    webbrowser.open(url)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
