from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
class JSFiles(SimpleHTTPRequestHandler):
    extensions_map={**SimpleHTTPRequestHandler.extensions_map,'.mjs':'text/javascript','.js':'text/javascript'}

if __name__=='__main__':
    print('http://127.0.0.1:8341/',flush=True)
    ThreadingHTTPServer(('127.0.0.1',8341),JSFiles).serve_forever()
