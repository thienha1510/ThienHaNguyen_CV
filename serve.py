"""Local preview for the static portfolio and WebGL builds."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import sys
import webbrowser

ROOT = Path(__file__).resolve().parent
PORT = 8743
URL = f"http://127.0.0.1:{PORT}/"


class PortfolioHandler(SimpleHTTPRequestHandler):
    protocol_version = "HTTP/1.1"
    extensions_map = {
        **SimpleHTTPRequestHandler.extensions_map,
        ".unityweb": "application/octet-stream",
        ".wasm": "application/wasm",
        ".js": "text/javascript",
        ".webp": "image/webp",
    }

    def list_directory(self, path):
        self.send_error(404)

    def log_request(self, code="-", size="-"):
        if isinstance(code, int) and code >= 400:
            super().log_request(code, size)

    def send_head(self):
        # Unity exports with decompression fallback can also be decoded directly
        # by browsers that advertise Brotli. Check the marker on each build.
        path = Path(self.translate_path(self.path))
        self.unity_file = path.suffix == ".unityweb"
        self.brotli = False
        if self.unity_file:
            accepted = self.headers.get("Accept-Encoding", "").lower().split(",")
            if any(token.strip() == "br" for token in accepted):
                try:
                    with path.open("rb") as stream:
                        self.brotli = b"UnityWeb Compressed Content (brotli)" in stream.read(48)
                except OSError:
                    pass
        return super().send_head()

    def guess_type(self, path):
        if self.brotli and path.endswith(".wasm.unityweb"):
            return "application/wasm"
        if self.brotli and path.endswith(".js.unityweb"):
            return "text/javascript"
        return super().guess_type(path)

    def end_headers(self):
        if getattr(self, "unity_file", False):
            self.send_header("Vary", "Accept-Encoding")
            if self.brotli:
                self.send_header("Content-Encoding", "br")
        if getattr(self, "path", "").startswith("/game/") and "/assets/" in self.path:
            self.send_header("Cache-Control", "private, max-age=3600")
        super().end_headers()


if __name__ == "__main__":
    handler = partial(PortfolioHandler, directory=str(ROOT))
    try:
        server = ThreadingHTTPServer(("127.0.0.1", PORT), handler)
    except OSError:
        from urllib.request import urlopen
        try:
            with urlopen(URL + "assets/gamepad.svg", timeout=2) as response:
                same_site = response.read() == (ROOT / "assets/gamepad.svg").read_bytes()
        except OSError:
            same_site = False
        if not same_site:
            sys.exit(f"Port {PORT} is busy. Use python -m http.server 8000 --bind 127.0.0.1 instead.")
        webbrowser.open(URL)
        sys.exit(0)

    with server:
        print(f"Portfolio: {URL}  |  Ctrl+C to stop", flush=True)
        if "--no-browser" not in sys.argv:
            webbrowser.open(URL)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass
