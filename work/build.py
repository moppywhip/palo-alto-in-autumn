from pathlib import Path
import sys,base64,subprocess,json,gzip,shutil,os
release='--release' in sys.argv
def data(raw):return base64.b64encode(raw).decode()
def b64(p):return data(Path(p).read_bytes())
def text(path):return Path(path).read_text()
def embed(path):return text(path) if Path(path).is_file() else ''
def compressed(p):return data(gzip.compress(Path(p).read_bytes(),compresslevel=7 if release else 3,mtime=0))
html=text('src/shell.html')
tex={int(p.stem[1:]):b64(p) for p in sorted(Path('assets').glob('m??.webp'))}
fonts=''
licenses=text('vendor/package/LICENSE')
for family,folder,wt in [('Blackletter','unifrakturmaguntia','400'),('Fraunces','fraunces','100 900'),('Script','yellowtail','400'),('Sans','dm-sans','100 900'),('Narrow','oswald','200 700')]:
 p=next((Path('vendor')/folder).glob('*.woff2' if wt=='400' else '*latin-wght-normal.woff2'))
 fonts+="@font-face{font-family:%s;font-weight:%s;font-display:swap;src:url(data:font/woff2;base64,%s) format('woff2')}\n"%(family,wt,b64(p))
 licenses+='\n\n'+(p.parent/'LICENSE').read_text()
Path('test').mkdir(exist_ok=True)
Path('../outputs').mkdir(exist_ok=True)
binary=os.environ.get('ESBUILD_BINARY_PATH') or next((str(p) for p in map(Path,('vendor/package/bin/esbuild','node_modules/.bin/esbuild')) if p.is_file()),None) or shutil.which('esbuild')
if not binary:raise SystemExit('Install esbuild with npm install --no-save esbuild')
args=[binary,'src/play.js','--bundle','--target=es2021','--outfile=test/core.js','--legal-comments=none','--log-level=warning','--define:__DEV__='+('false' if release else 'true')]
if release:args+=['--minify']
subprocess.run(args,check=True)
js=text('test/core.js').replace('__MAP__',json.dumps(compressed('geo/world.json'))).replace('__TILES__',json.dumps(tex,separators=(',',':'))).replace('__ORCHIDS__',json.dumps(b64('assets/orchids.webp'))).replace('__STORES__',json.dumps(b64('assets/shops.webp'))).replace('__AMBIENCE__',json.dumps(b64('assets/trees.mp3'))).replace('</script','<\\/script')
html=html.replace('/*FONTS*/',fonts).replace('/*JS*/',js).replace('/*UI_CSS*/',embed('src/ui.css')).replace('<!--UI-->',embed('src/ui.html'))
html+='\n<!--\n'+licenses.replace('--','—')+'\n-->\n'
dest=Path('../outputs/Palo Alto in Autumn.html' if release else 'test/dev.html')
dest.write_text(html)
print('Built',dest,round(dest.stat().st_size/1024**2,2),'MiB')
