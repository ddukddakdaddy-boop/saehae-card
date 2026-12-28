# 시험용 서버: python3 tools/serve.py 8123  (배포 때처럼 .html 없는 주소를 연다)
import http.server,os,sys
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','site'))
class H(http.server.SimpleHTTPRequestHandler):
    def translate_path(s,p):
        q=super().translate_path(p);return q+'.html' if not os.path.exists(q) and os.path.exists(q+'.html') else q
    def end_headers(s):
        for l in open('_headers').read().split('/a/*')[0].splitlines()[1:]: s.send_header(*l.strip().split(': ',1))
        super().end_headers()
    def log_message(s,*a): pass
http.server.ThreadingHTTPServer(('127.0.0.1',int(sys.argv[1])),H).serve_forever()
