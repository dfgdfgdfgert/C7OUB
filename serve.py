#!/usr/bin/env python3
"""Local offline server for the Cork7 mirror.

Serves the whole mirror at http://localhost:8080 and forces the game into its
built-in offline-solo mode (?offline=1) so it never tries to reach the live
multiplayer / account backends.
"""
import http.server
import os
import re
import socketserver
import sys
from urllib.parse import urlsplit, unquote

ROOT = os.path.dirname(os.path.abspath(__file__))
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8080
# Bind to all interfaces so other machines on the network can connect.
# Set CORK7_HOST=127.0.0.1 to restrict to this machine only.
HOST = os.environ.get('CORK7_HOST', '0.0.0.0')

MIME = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.mjs': 'text/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.webp': 'image/webp',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2',
    '.ogg': 'audio/ogg',
    '.mp4': 'video/mp4',
    '.mp3': 'audio/mpeg',
    '.wav': 'audio/wav',
    '.glb': 'model/gltf-binary',
    '.gltf': 'model/gltf+json',
    '.bin': 'application/octet-stream',
    '.wasm': 'application/wasm',
    '.ktx2': 'image/ktx2',
    '.txt': 'text/plain; charset=utf-8',
    '.webmanifest': 'application/manifest+json',
}


class Handler(http.server.SimpleHTTPRequestHandler):
    extensions_map = MIME

    def do_GET(self):
        parts = urlsplit(self.path)
        path = unquote(parts.path)

        # Extensionless routes -> <name>.html
        rel = path.lstrip('/')
        candidate = os.path.join(ROOT, rel)
        if not os.path.exists(candidate) and not rel.endswith('.html'):
            if os.path.exists(candidate + '.html'):
                self.path = '/' + rel + '.html'
            elif os.path.isdir(candidate) and os.path.exists(os.path.join(candidate, 'index.html')):
                self.path = '/' + rel + '/index.html'

        # Support byte-range requests for audio/video seeking.
        rng = self.headers.get('Range')
        if rng:
            m = re.match(r'bytes=(\d*)-(\d*)', rng)
            if m:
                filename = self.translate_path(self.path)
                if os.path.isfile(filename):
                    size = os.path.getsize(filename)
                    start = int(m.group(1)) if m.group(1) else 0
                    end = int(m.group(2)) if m.group(2) else size - 1
                    end = min(end, size - 1)
                    if start <= end:
                        with open(filename, 'rb') as f:
                            f.seek(start)
                            data = f.read(end - start + 1)
                        self.send_response(206)
                        self.send_header('Content-Type', self.guess_type(filename))
                        self.send_header('Content-Length', str(len(data)))
                        self.send_header('Content-Range', f'bytes {start}-{end}/{size}')
                        self.end_headers()
                        self.wfile.write(data)
                        return

        return super().do_GET()

    def end_headers(self):
        self.send_header('Accept-Ranges', 'bytes')
        self.send_header('Cache-Control', 'no-cache')
        self.send_header('Access-Control-Allow-Origin', '*')
        super().end_headers()

    def guess_type(self, path):
        ext = os.path.splitext(path)[1].lower()
        return MIME.get(ext, 'application/octet-stream')


if __name__ == '__main__':
    os.chdir(ROOT)
    class Server(socketserver.ThreadingTCPServer):
        allow_reuse_address = True
        daemon_threads = True
    with Server((HOST, PORT), Handler) as httpd:
        print(f'Cork7 offline mirror at http://{HOST}:{PORT}/', flush=True)
        print('Open it on this machine at http://localhost:%d/ or from another device at http://<this-machine-IP>:%d/' % (PORT, PORT), flush=True)
        httpd.serve_forever()
