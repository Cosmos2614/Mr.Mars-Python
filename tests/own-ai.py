"""Verify provider requests and the local connector's authorization boundary."""
import json
import runpy
import threading
import unittest
from http.client import HTTPConnection
from http.server import ThreadingHTTPServer


connector = runpy.run_path("Conectar-IA.py")
Provider = connector["Provider"]


class ConnectorTests(unittest.TestCase):
    def test_provider_requests_and_responses(self):
        examples = [
            ("ollama", "http://127.0.0.1:11434/api/chat", {"message": {"content": "OK"}}),
            ("openai", "https://api.openai.com/v1/chat/completions", {"choices": [{"message": {"content": "OK"}}]}),
            ("claude", "https://api.anthropic.com/v1/messages", {"content": [{"type": "text", "text": "OK"}]}),
            ("cloudflare", "https://api.cloudflare.com/client/v4/accounts/" + "a" * 32 + "/ai/run/@cf/qwen/qwen3.8-27b",
             {"result": {"response": "OK"}}),
        ]
        for name, url, answer in examples:
            with self.subTest(provider=name):
                provider = Provider(name, connector["MODELS"][name], "test-api-key", "a" * 32)
                request = provider.request("Hola")
                self.assertEqual(request.full_url, url)
                self.assertEqual(json.loads(request.data)["messages"][-1]["content"], "Hola")
                if name == "claude":
                    self.assertEqual(request.get_header("X-api-key"), "test-api-key")
                elif name != "ollama":
                    self.assertEqual(request.get_header("Authorization"), "Bearer test-api-key")
                else:
                    self.assertFalse(request.has_header("Authorization"))
                    self.assertFalse(json.loads(request.data)["stream"])
                self.assertEqual(provider.parse(answer), "OK")

    def test_connector_requires_origin_and_session(self):
        questions = []

        class FakeProvider:
            model = "prueba"

            def ask(self, question):
                questions.append(question)
                return "Respuesta de prueba"

        handler = connector["create_handler"](FakeProvider(), "session-for-testing")
        with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server:
            thread = threading.Thread(target=server.serve_forever, daemon=True)
            thread.start()

            def send(method="POST", **headers):
                defaults = {"Origin": "https://cosmos2614.github.io", "Content-Type": "application/json",
                            "X-MrMars-Session": "session-for-testing"}
                with_connection = HTTPConnection("127.0.0.1", server.server_port, timeout=5)
                try:
                    with_connection.request(method, "/tutor", json.dumps({"question": "Hola"}), defaults | headers)
                    reply = with_connection.getresponse()
                    body = reply.read()
                    return reply.status, json.loads(body) if body else None, dict(reply.getheaders())
                finally:
                    with_connection.close()

            try:
                self.assertEqual(send(Origin="https://otro.example")[0], 403)
                self.assertEqual(send(Host="otro.example")[0], 403)
                self.assertEqual(send(**{"X-MrMars-Session": "wrong"})[0], 401)
                self.assertEqual(questions, [])
                status, _, headers = send("OPTIONS", **{"Access-Control-Request-Private-Network": "true"})
                self.assertEqual(status, 204)
                self.assertEqual(headers["Access-Control-Allow-Private-Network"], "true")
                status, body, _ = send()
                self.assertEqual(status, 200)
                self.assertEqual(body, {"answer": "Respuesta de prueba", "model": "prueba"})
                self.assertEqual(questions, ["Hola"])
            finally:
                server.shutdown()
                thread.join()


if __name__ == "__main__":
    unittest.main()
