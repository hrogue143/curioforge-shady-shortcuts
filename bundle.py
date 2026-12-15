"""Build the offline HTML with Python 3 and no dependencies."""
from pathlib import Path
import base64
import sys

HERE=Path(__file__).resolve().parent
def build():
    read=lambda name:(HERE/name).read_text(encoding='utf-8')
    html=read('index.html')
    css=read('game.css')+'\n/* '+read('assets/OFL.txt')+' */'
    html=html.replace('<link rel="stylesheet" href="game.css">','<style>'+css+'</style>')
    html=html.replace('<link rel="icon" href="assets/key.webp">','')
    for name in ('catalog.js','icons.js','game.js'):
        html=html.replace('<script src="'+name+'"></script>','<script>\n'+read(name)+'\n</script>')
    for name,mime in [('inter.woff2','font/woff2'),('brand.svg','image/svg+xml'),('key.webp','image/webp'),('park.webp','image/webp')]:
        data=base64.b64encode((HERE/'assets'/name).read_bytes()).decode('ascii')
        html=html.replace('assets/'+name,'data:'+mime+';base64,'+data)
    return html
if __name__=='__main__':
    Path(sys.argv[1] if len(sys.argv)>1 else 'ShadyShortcuts.html').write_text(build(),encoding='utf-8')
