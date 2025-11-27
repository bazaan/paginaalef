#!/usr/bin/env python3
import http.server
import socketserver
import os

# Cambiar al directorio consultoria
os.chdir('consultoria')

PORT = 3001

Handler = http.server.SimpleHTTPRequestHandler

with socketserver.TCPServer(("", PORT), Handler) as httpd:
    print(f"Servidor corriendo en http://localhost:{PORT}")
    print(f"Accede a: http://localhost:{PORT}")
    httpd.serve_forever() 