from http.server import BaseHTTPRequestHandler, HTTPServer
from urllib.parse import urlsplit

class Demo(BaseHTTPRequestHandler):
    def do_GET(self):
        path = urlsplit(self.path).path
        if path == "/catalogo":
            status = 200
            body = "<h1>Catálogo de demonstração</h1>"
        else:
            status = 404
            body = "<h1>Recurso não encontrado</h1>"
        self.send_response(status)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(
            ("<!doctype html><html lang='pt-PT'><head>"
             "<meta charset='utf-8'><title>Demo HTTP</title>"
             "</head><body>" + body + "</body></html>").encode()
        )

HTTPServer(("127.0.0.1", 8001), Demo).serve_forever()
