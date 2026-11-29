"""Local server for editing: http://localhost:5500 - tells the browser never to cache."""
import functools
import http.server
import os


class NoCache(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


here = os.path.dirname(os.path.abspath(__file__))
handler = functools.partial(NoCache, directory=here)
http.server.ThreadingHTTPServer(("127.0.0.1", 5500), handler).serve_forever()
