"""Chạy thử tại máy: python serve.py  rồi mở http://localhost:8000

Ép đúng MIME cho .js vì trên một số máy Windows, `python -m http.server`
trả .js là text/plain khiến trình duyệt từ chối ES module.
"""
import functools
import http.server
import pathlib
import sys

Handler = http.server.SimpleHTTPRequestHandler
Handler.extensions_map.update({'.js': 'text/javascript', '.woff2': 'font/woff2', '.webp': 'image/webp'})
port = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
root = pathlib.Path(__file__).resolve().parent
print(f'http://localhost:{port}  (Ctrl+C để dừng)')
http.server.ThreadingHTTPServer(('127.0.0.1', port), functools.partial(Handler, directory=str(root))).serve_forever()
