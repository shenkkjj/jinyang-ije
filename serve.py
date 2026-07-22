import http.server
import os
import sys

class RangeHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        path = self.translate_path(self.path)
        if not os.path.isfile(path):
            return super().do_GET()
        try:
            f = open(path, 'rb')
        except OSError:
            self.send_error(404, "File not found")
            return None
        fs = os.fstat(f.fileno())
        size = fs.st_size
        content_type = self.guess_type(path)
        if path.endswith('.mp4'):
            content_type = 'video/mp4'

        range_header = self.headers.get('Range')
        start, end = 0, size - 1
        status = 200
        if range_header:
            import re
            m = re.match(r'bytes=(\d*)-(\d*)', range_header)
            if m:
                s, e = m.group(1), m.group(2)
                if s:
                    start = int(s)
                if e:
                    end = int(e)
                if end >= size:
                    end = size - 1
                if start > end:
                    self.send_error(416, "Requested Range Not Satisfiable")
                    f.close()
                    return None
                status = 206

        length = end - start + 1
        self.send_response(status)
        self.send_header("Content-type", content_type)
        self.send_header("Accept-Ranges", "bytes")
        if status == 206:
            self.send_header("Content-Range", f"bytes {start}-{end}/{size}")
        self.send_header("Content-Length", str(length))
        self.send_header("Last-Modified", self.date_time_string(fs.st_mtime))
        self.send_header("Cache-Control", "no-cache")
        self.end_headers()
        f.seek(start)
        remaining = length
        chunk = 65536
        while remaining > 0:
            data = f.read(min(chunk, remaining))
            if not data:
                break
            try:
                self.wfile.write(data)
            except BrokenPipeError:
                break
            remaining -= len(data)
        f.close()

if __name__ == '__main__':
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
    server = http.server.ThreadingHTTPServer(('127.0.0.1', port), RangeHTTPRequestHandler)
    print(f'Serving at http://127.0.0.1:{port}')
    server.serve_forever()
