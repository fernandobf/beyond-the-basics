from pathlib import Path
import csv,hashlib,ast
from html.parser import HTMLParser
from urllib.parse import urlsplit,unquote
from urllib.request import urlopen
import json,subprocess,threading,functools,xml.etree.ElementTree as ET
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from PIL import Image
ROOT=Path(__file__).resolve().parents[2]
LAB=ROOT/'laboratorios'
class Inspect(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True); self.tags=[];self.injson=False;self.jsons=[]
    def handle_starttag(self,t,attrs):
        a=dict(attrs);self.tags.append((t,a))
        if t=='script' and a.get('type')=='application/ld+json':self.injson=True;self.jsons.append('')
    def handle_endtag(self,t):
        if t=='script':self.injson=False
    def handle_data(self,d):
        if self.injson:self.jsons[-1]+=d
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
htmls=[ROOT/'COMECE-AQUI.html',*LAB.rglob('*.html')];js=list(LAB.rglob('*.js'))
errors=[];count=0; jsoncount=0;urlcount=0
for f in LAB.rglob('*.py'): ast.parse(f.read_text(),filename=str(f))
with (ROOT/'documentacao'/'indice-codigos.csv').open(encoding='utf-8-sig',newline='') as file:
    entries=list(csv.DictReader(file))
for item in entries:
    path=ROOT/item['caminho']
    if not path.is_file() or hashlib.sha256(path.read_bytes()).hexdigest()!=item['sha256']:
        errors.append('Código divergente: '+item['id'])
for f in htmls:
    p=Inspect();p.feed(f.read_text());p.close()
    tags=p.tags; ids=[a['id'] for t,a in tags if 'id' in a]
    if len(ids)!=len(set(ids)):errors.append(f'{f}: duplicate ids')
    if not any(t=='html' and a.get('lang') for t,a in tags):errors.append(f'{f}: missing language')
    if not any(t=='title' for t,a in tags):errors.append(f'{f}: missing title')
    for t,a in tags:
        if t=='label' and a.get('for') and a['for'] not in ids:errors.append(f'{f}: broken label {a["for"]}')
        for attr in ['aria-labelledby','aria-describedby','aria-controls','popovertarget','headers']:
            for target in a.get(attr,'').split():
                if target not in ids:errors.append(f'{f}: broken {attr}: {target}')
        for attr in ['src','href','poster']:
            val=a.get(attr,'')
            if not val:continue
            u=urlsplit(val)
            if u.scheme or u.netloc:continue
            if u.path:
                target=f.parent/unquote(u.path)
                if not target.is_file() and not ('02-http' in str(f) and u.path=='inexistente.html'):errors.append(f'{f}: missing {val}')
                urlcount+=1
            elif u.fragment and u.fragment not in ids:errors.append(f'{f}: missing fragment {val}')
        for candidate in a.get('srcset','').split(','):
            if not candidate.strip():continue
            parts=candidate.split();target=f.parent/parts[0]
            if not target.is_file():errors.append(f'{f}: missing candidate {target}');continue
            if len(parts)>1 and parts[1].endswith('w') and Image.open(target).width!=int(parts[1][:-1]):errors.append(f'{f}: wrong width {target}')
        if t=='img' and 'alt' not in a: errors.append(f'{f}: no alt')
    for payload in p.jsons:
        json.loads(payload);jsoncount+=1
for f in js: subprocess.run(['node','--check',str(f)],check=True,capture_output=True)
for f in list(LAB.rglob('*.svg'))+list(LAB.rglob('*.xml')):ET.parse(f)
# check serving all sample documents and assets (no browser execution)
handler=functools.partial(Quiet,directory=str(ROOT))
server=ThreadingHTTPServer(('127.0.0.1',0),handler)
threading.Thread(target=server.serve_forever,daemon=True).start()
try:
    for f in [ROOT/'COMECE-AQUI.html', *LAB.rglob('*')]:
        if f.is_file() and f.suffix.lower() in ('.html','.js','.css','.png','.svg','.mp4','.vtt','.xml'):
            from urllib.parse import quote
            with urlopen(f'http://127.0.0.1:{server.server_port}/'+quote(f.relative_to(ROOT).as_posix()),timeout=5) as r:
                if r.status!=200 or r.read()!=f.read_bytes():errors.append(f'HTTP mismatch: {f}')
                else:count+=1
finally:server.shutdown();server.server_close()
if errors: raise SystemExit('\n'.join(errors))
msg=f"""# Verificações efetuadas
- {len(entries)} códigos do índice verificados por SHA-256.
- {len(htmls)} documentos HTML analisados estruturalmente: presença de idioma/título, IDs duplicados, referências locais, rótulos, ARIA referencial e imagens (verificações limitadas).
- {len(js)} ficheiros JavaScript aprovados por node --check (sintaxe).
- Blocos JSON-LD analisados com parser JSON — {jsoncount}.
- {urlcount} referências locais de recursos verificadas; inexistente.html do lab 02 é falha intencional.
- {count} recursos servidos via HTTP local com estado 200 e bytes coincidentes.
- XML/SVG analisados; dimensões de candidatos srcset conferidas.
- Vídeo de demonstração de 6 segundos criado localmente.
- Limitações: não é validação normativa HTML, teste funcional, auditoria WCAG, medição de performance nem verificação cross-browser. Este roteiro não executa um navegador gráfico. Seguir os roteiros do livro e testar em navegadores reais antes de publicação.
"""
(ROOT/'documentacao'/'VERIFICACOES.md').write_text(msg,encoding='utf-8');print(msg)
