"""
Rescata a Pi — Desafío Lineal
Servidor local en Python para ejecutar el juego en el navegador.

Uso:
    python server.py

Esto inicia un servidor local y abre automáticamente el juego
en tu navegador predeterminado.
"""

import http.server
import socketserver
import webbrowser
import os
import sys

PORT = 8000


def main():
    # Asegura que el servidor sirva los archivos de esta misma carpeta
    project_dir = os.path.dirname(os.path.abspath(__file__))
    os.chdir(project_dir)

    handler = http.server.SimpleHTTPRequestHandler

    port = PORT
    httpd = None
    # Si el puerto está ocupado, prueba los siguientes
    for attempt in range(10):
        try:
            httpd = socketserver.TCPServer(("", port), handler)
            break
        except OSError:
            port += 1

    if httpd is None:
        print("No se pudo encontrar un puerto libre. Cierra otras aplicaciones e inténtalo de nuevo.")
        sys.exit(1)

    url = f"http://localhost:{port}"
    print("=" * 50)
    print("  RESCATA A PI — Desafío Lineal")
    print(f"  Servidor iniciado en: {url}")
    print("  Presiona CTRL + C para detener el servidor.")
    print("=" * 50)

    webbrowser.open(url)

    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nServidor detenido. ¡Hasta la próxima misión!")
        httpd.server_close()


if __name__ == "__main__":
    main()
