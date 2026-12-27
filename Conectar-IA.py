"""Connect the Mr.Mars tutor to a model using credentials held only in this process."""
import getpass
import json
import re
import secrets
import threading
from dataclasses import dataclass, field
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.error import HTTPError, URLError
from urllib.request import HTTPRedirectHandler, ProxyHandler, Request, build_opener


ORIGINS = {"https://cosmos2614.github.io", "http://127.0.0.1:8765"}
PORT = 8766
MAX_REQUEST = 8192
MAX_RESPONSE = 524288
INSTRUCTIONS = (
    "Eres un tutor de programación para principiantes. Responde en español claro. "
    "Explica los errores con ejemplos cortos. Para ejercicios, da una pista primero. "
    "No digas que has ejecutado código."
)
MODELS = {
    "ollama": "qwen2.5-coder:0.5b",
    "openai": "gpt-4.1-mini",
    "claude": "claude-haiku-4-5",
    "cloudflare": "@cf/qwen/qwen3.8-27b",
}


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        return None


@dataclass(frozen=True)
class Provider:
    name: str
    model: str
    key: str = field(default="", repr=False)
    account: str = ""

    def request(self, question):
        """Create a request to the configured provider, never to a browser-supplied host."""
        messages = [
            {"role": "system", "content": INSTRUCTIONS},
            {"role": "user", "content": question},
        ]
        headers = {"Content-Type": "application/json"}
        body = {"messages": messages, "max_completion_tokens": 600}
        if self.name == "ollama":
            url = "http://127.0.0.1:11434/api/chat"
            body = {
                "model": self.model, "messages": messages, "stream": False,
                "options": {"num_predict": 600},
            }
        elif self.name == "claude":
            url = "https://api.anthropic.com/v1/messages"
            headers.update({"x-api-key": self.key, "anthropic-version": "2023-06-01"})
            body = {
                "model": self.model, "system": INSTRUCTIONS,
                "messages": messages[1:], "max_tokens": 600,
            }
        else:
            headers["Authorization"] = "Bearer " + self.key
            if self.name == "openai":
                url = "https://api.openai.com/v1/chat/completions"
                body["model"] = self.model
            elif self.name == "cloudflare":
                url = f"https://api.cloudflare.com/client/v4/accounts/{self.account}/ai/run/{self.model}"
            else:
                raise ValueError("Proveedor no admitido.")
        return Request(url, data=json.dumps(body).encode("utf-8"), headers=headers, method="POST")

    def parse(self, data):
        if self.name == "ollama":
            answer = data.get("message", {}).get("content")
        elif self.name == "claude":
            answer = "\n".join(
                block["text"] for block in data.get("content", [])
                if block.get("type") == "text" and isinstance(block.get("text"), str)
            )
        else:
            if self.name == "cloudflare":
                data = data.get("result") or {}
            choices = data.get("choices") or []
            answer = choices[0].get("message", {}).get("content") if choices else data.get("response")
        if not isinstance(answer, str) or not answer.strip():
            raise ValueError("El proveedor no devolvió texto.")
        return answer.strip()

    def ask(self, question):
        opener = build_opener(NoRedirect(), ProxyHandler({})) if self.name == "ollama" else build_opener(NoRedirect())
        with opener.open(self.request(question), timeout=45) as response:
            raw = response.read(MAX_RESPONSE + 1)
        if len(raw) > MAX_RESPONSE:
            raise ValueError("La respuesta superó el tamaño permitido.")
        return self.parse(json.loads(raw))


def create_handler(provider, session):
    running = threading.BoundedSemaphore()

    class Handler(BaseHTTPRequestHandler):
        def log_message(self, *_):
            pass

        def reply(self, status, data=None):
            body = b"" if data is None else json.dumps(data, ensure_ascii=False).encode("utf-8")
            self.send_response(status)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.send_header("Cache-Control", "no-store")
            self.send_header("Vary", "Origin, Access-Control-Request-Private-Network")
            origin = self.headers.get("Origin")
            if origin in ORIGINS:
                self.send_header("Access-Control-Allow-Origin", origin)
                self.send_header("Access-Control-Allow-Methods", "POST, OPTIONS")
                self.send_header("Access-Control-Allow-Headers", "Content-Type, X-MrMars-Session")
                if self.headers.get("Access-Control-Request-Private-Network") == "true":
                    self.send_header("Access-Control-Allow-Private-Network", "true")
            self.end_headers()
            self.wfile.write(body)

        def allowed(self):
            return (self.path == "/tutor"
                    and self.headers.get("Host") == f"127.0.0.1:{self.server.server_port}"
                    and self.headers.get("Origin") in ORIGINS)

        def do_OPTIONS(self):
            self.reply(204 if self.allowed() else 403)

        def do_POST(self):
            if not self.allowed():
                return self.reply(403, {"error": "Origen o ruta no permitidos."})
            supplied = self.headers.get("X-MrMars-Session", "")
            if not secrets.compare_digest(supplied.encode("utf-8"), session.encode("utf-8")):
                return self.reply(401, {"error": "Comprueba el código de sesión que muestra el conector."})
            if self.headers.get_content_type() != "application/json":
                return self.reply(415, {"error": "Envía la consulta en formato JSON."})
            try:
                length = int(self.headers.get("Content-Length", "0"))
                if not 0 < length <= MAX_REQUEST:
                    return self.reply(413, {"error": "La consulta supera el tamaño permitido."})
                self.connection.settimeout(10)
                data = json.loads(self.rfile.read(length))
            except (ValueError, UnicodeError, TimeoutError):
                return self.reply(400, {"error": "No se pudo leer la consulta."})
            question = data.get("question") if isinstance(data, dict) else None
            if not isinstance(question, str) or not question.strip() or len(question) > 800:
                return self.reply(400, {"error": "Escribe una pregunta de hasta 800 caracteres."})
            if not running.acquire(blocking=False):
                return self.reply(429, {"error": "Ya hay una consulta en curso en este conector."})
            try:
                answer = provider.ask(question.strip())
                self.reply(200, {"answer": answer, "model": provider.model})
            except HTTPError as error:
                error.close()
                if error.code in (401, 403):
                    self.reply(502, {"error": "El proveedor rechazó la clave o sus permisos."})
                elif error.code == 429:
                    self.reply(429, {"error": "El proveedor alcanzó un límite de uso. Revisa tu cuenta o inténtalo más tarde."})
                else:
                    self.reply(502, {"error": f"El proveedor respondió con HTTP {error.code}. Comprueba el modelo elegido."})
            except (URLError, TimeoutError):
                self.reply(502, {"error": "No se pudo contactar con el proveedor. En Ollama, comprueba que esté abierto."})
            except (ValueError, TypeError, KeyError, AttributeError):
                self.reply(502, {"error": "El proveedor no devolvió una respuesta de texto válida."})
            finally:
                running.release()

    return Handler


def main():
    print("Conectar mi IA · Mr.Mars Python")
    print("La clave del proveedor solo se usa en este proceso. Ctrl+C cierra el conector.")
    name = input("Proveedor [ollama / openai / claude / cloudflare]: ").strip().lower()
    if name not in MODELS:
        raise SystemExit("Elige uno de los proveedores de la lista.")
    model = input(f"Modelo [{MODELS[name]}]: ").strip() or MODELS[name]
    allowed_model = r"@cf/[A-Za-z0-9._-]+/[A-Za-z0-9._-]+" if name == "cloudflare" else r"[A-Za-z0-9][A-Za-z0-9._:/-]{0,127}"
    if not re.fullmatch(allowed_model, model) or ".." in model:
        raise SystemExit("Revisa el identificador del modelo.")
    account = input("ID de cuenta de Cloudflare: ").strip() if name == "cloudflare" else ""
    if name == "cloudflare" and not re.fullmatch(r"[a-fA-F0-9]{32}", account):
        raise SystemExit("El ID de cuenta debe tener 32 caracteres hexadecimales.")
    key = "" if name == "ollama" else getpass.getpass("Clave API del proveedor: ").strip()
    if name != "ollama" and (not key or not key.isascii() or any(char.isspace() for char in key)):
        raise SystemExit("Introduce una clave API válida.")
    session = secrets.token_urlsafe(24)
    provider = Provider(name, model, key, account)
    try:
        server = ThreadingHTTPServer(("127.0.0.1", PORT), create_handler(provider, session))
    except OSError as error:
        raise SystemExit(f"No se pudo abrir el puerto local {PORT}. Cierra el otro conector si está abierto.") from error
    with server:
        print(f"Modelo: {model}\nCódigo de sesión para la web: {session}")
        print("Abre «Conectar mi IA» en el curso y pega solo ese código.")
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == "__main__":
    main()
