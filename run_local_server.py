#!/usr/bin/env python3
import os
import sys
import socket
import subprocess
import time
import urllib.request
import http.server
import socketserver

PROJECT_DIR = "/Users/danielsantander/Documents/Ciencia i Territorio"
PID_FILE = "/tmp/ciencia_territorio_server.pid"
PORT_FILE = "/tmp/ciencia_territorio_port.txt"

class SafeHTTPServer(http.server.HTTPServer):
    """Custom HTTPServer that bypasses socket.getfqdn() UnicodeDecodeError on macOS"""
    def server_bind(self):
        socketserver.TCPServer.server_bind(self)
        self.server_name = 'localhost'
        self.server_port = self.server_address[1]

def is_port_in_use(port):
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        s.settimeout(0.3)
        return s.connect_ex(('127.0.0.1', port)) == 0

def check_existing_server():
    if os.path.exists(PORT_FILE) and os.path.exists(PID_FILE):
        try:
            with open(PORT_FILE, 'r') as f:
                port = int(f.read().strip())
            with open(PID_FILE, 'r') as f:
                pid = int(f.read().strip())
            
            # Check process status
            os.kill(pid, 0)
            
            # Verify HTTP response
            req = urllib.request.urlopen(f"http://127.0.0.1:{port}/index.html", timeout=1)
            if req.status == 200:
                return port
        except Exception:
            pass
    return None

def find_free_port():
    candidates = [8090, 8088, 8085, 8095, 8082, 8000, 8080, 3000, 5000]
    for port in candidates:
        if not is_port_in_use(port):
            return port
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        s.bind(('127.0.0.1', 0))
        return s.getsockname()[1]

def run_daemon(port):
    os.chdir(PROJECT_DIR)
    handler = http.server.SimpleHTTPRequestHandler
    with SafeHTTPServer(('127.0.0.1', port), handler) as httpd:
        httpd.serve_forever()

def main():
    os.chdir(PROJECT_DIR)
    
    # Daemon worker mode
    if len(sys.argv) > 1 and sys.argv[1] == "--daemon":
        port = int(sys.argv[2])
        run_daemon(port)
        return

    # Client launcher mode
    existing_port = check_existing_server()
    if existing_port:
        print(f"✓ Servidor 'Ciencia i Territorio' activo en http://localhost:{existing_port}")
        subprocess.run(["open", f"http://localhost:{existing_port}"])
        return

    port = find_free_port()
    print(f"🚀 Asignando puerto libre: {port}")
    print("Iniciando servidor local seguro para Ciencia i Territorio...")

    # Spawn daemon process
    cmd = f"nohup '{sys.executable}' '{os.path.abspath(__file__)}' --daemon {port} >/dev/null 2>&1 & echo $!"
    pid = subprocess.check_output(cmd, shell=True).decode().strip()

    if pid.isdigit():
        with open(PID_FILE, "w") as f:
            f.write(pid)
    with open(PORT_FILE, "w") as f:
        f.write(str(port))

    time.sleep(0.8)
    print(f"🌐 Servidor disponible en: http://localhost:{port}")
    print("Abriendo sitio web en el navegador...")
    subprocess.run(["open", f"http://localhost:{port}"])

if __name__ == "__main__":
    main()
