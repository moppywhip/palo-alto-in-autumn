"""Build a native, self-contained Apple Silicon application. Requires the command line
tools for macOS, Python 3, Node, esbuild and @napi-rs/canvas for map/sign layout."""
from pathlib import Path
import hashlib,os,sys,subprocess,shutil,plistlib
os.chdir(Path(__file__).resolve().parent.parent)
def run(*args):
 subprocess.run(list(map(str,args)),check=True)
def find_tool(name):
 binary=os.environ.get('ESBUILD_BINARY_PATH') or next((p for p in (Path('vendor/package/bin')/name,Path('node_modules/.bin')/name) if p.is_file()),None) or shutil.which(name)
 if not binary:raise SystemExit('Run npm install first.')
 return binary
def campus(ready,rebake):
 # Source files are pinned and verified before reading the model. The
 # compiled app only carries the local geometry and notices it needs.
 source=Path('geo/stanford')
 outputs=[ready/n for n in ('campus.bin','grove.bin','oval.json','Stanford-NOTICE.txt','Stanford-ATTRIBUTION.txt','Stanford-LICENCE.txt','Stanford-sources.tsv')]
 inputs=[Path('mac/rooted.mm'),Path('mac/CampusWalk.hh'),Path('mac/CampusReader.hh'),Path('mac/Grove.hh'),
         *source.glob('*.py'),*source.glob('*.cjs'),source/'rodin-seats.json',Path('src/campusBoundary.js'),*Path('assets/stanford').glob('*.jpg'),
         *Path('assets/stanford').glob('*.glb')]
 def stale(products,files):
  return not all(q.is_file() for q in products) or min(q.stat().st_mtime_ns for q in products)<max(q.stat().st_mtime_ns for q in files)
 refresh=rebake or stale(outputs,inputs)
 if refresh:
  run(sys.executable,source/'source.py')
  run(sys.executable,source/'bake.py','--dest',ready)
  nursery=ready.parent/'nursery'
  run(sys.executable,source/'grove.py','--dest',nursery)
  run('sh','mac/compile','mac/rooted.mm','-o','build/rooted')
  run('build/rooted',ready,nursery)
 fixtures=ready/'furnishing.json'
 if refresh or stale([fixtures],[Path('mac/furnish.mjs'),Path('src/palmLine.js'),Path('src/ovalStop.js')]):
  run('node','mac/furnish.mjs',fixtures)
 outputs.append(fixtures)
 tool=Path('build/paths')
 if stale([tool],[Path('mac/paths.mm'),*Path('mac').glob('*.hh')]):
  run('sh','mac/compile','mac/paths.mm','-o',tool)
 if refresh or stale([ready/'paths.bin',ready.parent/'campus.ink'],[tool,*outputs]):
  run(tool,ready,ready.parent)
  refresh=True
 tool=Path('build/circulation')
 plan=source/'circuits.json'
 if stale([tool],[Path('mac/circulation.mm'),*Path('mac').glob('*.hh')]):
  run('sh','mac/compile','mac/circulation.mm','-o',tool)
 if refresh or stale([ready/'circulation.json'],[tool,plan,*outputs]):
  run(tool,ready,plan)
 tool=Path('build/coaches')
 if stale([tool],[Path('mac/coaches.mm'),*Path('mac').glob('*.hh')]):
  run('sh','mac/compile','mac/coaches.mm','-o',tool)
 trace=Path('build/shuttles.json')
 if refresh or stale([ready/'grades.json'],[tool,Path('mac/coaches.mjs'),*Path('src').glob('*.js'),*outputs]):
  run('node','mac/coaches.mjs',trace)
  run(tool,ready,trace)
 return refresh
def stage(rebake):
 ready=Path('build/ready')
 ready.mkdir(parents=True,exist_ok=True)
 atlas=campus(ready,rebake)
 # Bake the fine indoor routes even for a quick build. A moved chair
 # changes its store's exits even when none of the signs changed.
 run('node','mac/doors.mjs')
 run(find_tool('esbuild'),'mac/host.js','--bundle','--target=es2021','--minify','--legal-comments=none','--outfile=build/ready/scene.js','--log-level=warning')
 if rebake or not (ready/'sign-pages.txt').exists() or not (ready/'ambient.png').exists() or not (ready/'windows.bin').exists() or not (ready/'hot.bin').exists() or not (ready/'tabletops.json').exists() or any(not (ready/f'field{i}.lzfse').is_file() or (ready/f'field{i}.lzfse').stat().st_size<32 for i in range(16)):
  light=Path('build/bounce')
  if not light.exists() or any(Path(n).stat().st_mtime>light.stat().st_mtime for n in ['mac/bounce.cpp','mac/Probes.hh']):
   run('xcrun','clang++','-std=c++20','-ffast-math','-O3','-fblocks','-lcompression','mac/bounce.cpp','-o',light)
  run('node','mac/print.mjs')
 if rebake or not (ready/'vista.mesh').exists():run('node','mac/vista.mjs')
 if rebake or atlas or not (ready/'paper.png').exists():run('node','mac/media.mjs')
 for file in [Path(s) for s in ['geo/world.json','assets/peninsula.dem','assets/trees.mp3','assets/restaurant.aif','mac/Uniform.inc','mac/autumn.metal']]+[Path(f'assets/rustle/leaf{i}.aif') for i in range(8)]+list(Path('assets').glob('m??.webp'))+[Path(f'assets/cars/{k:02d}.car') for k in range(12)]+list(Path('assets/pbr').glob('ph??.jpg'))+list(Path('assets/blades').glob('ac??.webp')):
  if file.suffix=='.metal':
   # Metal is built by the driver on first launch. Inline the companion
   # module as there is no filesystem include search path at that point.
   shader=file.read_text()
   for module in ['Gallery','Aquarius','Skylight','Surface','Daylight','Film','CameraLens','Foliage','Meadow','Specular','Clouds','Horizon','Vista','Contact','Fixtures','Tumbler','Ramona','Drapery','Portrait','Steam','Fountain','Stanford','Grove']:
    shader=shader.replace('#include "'+module+'.metal"',Path('mac/'+module+'.metal').read_text())
   run('node','mac/retailLight.mjs')
   (ready/file.name).write_text(shader)
  else:shutil.copyfile(file,ready/file.name)
 # Keep incremental developer builds honest. The game checks this input
 # digest before using any precompiled scene pages, including in --quick.
 key=hashlib.sha256()
 for name in ['scene.js','signs.json','world.json','tabletops.json','paths.bin']:
  key.update((ready/name).read_bytes())
 for name in ['City.hh','MeshArchive.hh','district.mm']:
  key.update((Path('mac')/name).read_bytes())
 (ready/'mesh-key').write_bytes(key.digest())
 if '--pack' in sys.argv or '--full' in sys.argv or (rebake and '--assets' not in sys.argv):
  tool=Path('build/district')
  if not tool.exists() or any(p.stat().st_mtime>tool.stat().st_mtime for p in [*Path('mac').glob('*.hh'),Path('mac/district.mm')]):
   run('sh','mac/compile','mac/district.mm','-o',tool)
  if '--full' in sys.argv or ('--pack' not in sys.argv and '--assets' not in sys.argv):
   run(tool,'--all')
  else:run(tool)
 return ready
def package(directory,ready,compile=True):
 name='Palo Alto in Autumn'
 app=directory/(name+'.app')
 root=app/'Contents'
 resources=root/'Resources'
 mac=root/'MacOS'
 resources.mkdir(parents=True,exist_ok=True);mac.mkdir(exist_ok=True)
 plist=dict(CFBundleName=name, CFBundleDisplayName=name,CFBundleDevelopmentRegion='en',
  CFBundleIdentifier='garden.paloalto.autumn', CFBundleExecutable='Autumn',
  CFBundleIconFile='Autumn.icns', CFBundlePackageType='APPL',
  CFBundleInfoDictionaryVersion='6.0',CFBundleShortVersionString='0.53.7',CFBundleVersion='5307',
  LSMinimumSystemVersion='14.0',NSPrincipalClass='NSApplication',NSHighResolutionCapable=True,
  LSApplicationCategoryType='public.app-category.adventure-games',
  NSHumanReadableCopyright='City of Palo Alto Open GIS  •  USGS 3DEP  •  Stanford Open Campus Map  •  © OpenStreetMap contributors')
 (root/'Info.plist').write_bytes(plistlib.dumps(plist))
 # Older developer builds have a single atlas. Only copy active pages.
 pages=int((ready/'sign-pages.txt').read_text())
 for f in ready.iterdir():
  if f.name=='signs.png' or (f.name.startswith('sign-') and f.suffix=='.png' and int(f.stem[5:])>=pages):continue
  if f.name=='streets.pack':
   with f.open('rb') as stream:
    if stream.read(40)[8:]!=(ready/'mesh-key').read_bytes():continue
  if f.name.endswith('.partial'):continue
  if f.is_file() and not f.name.startswith('.') and f.name not in ('lamps.lzfse','village.lzfse'):shutil.copyfile(f,resources/f.name)
 notices='Palo Alto in Autumn\n\nCity of Palo Alto Open GIS · USGS 3DEP\nContains data from the Stanford Open Campus Map and © OpenStreetMap contributors, ODbL 1.0.\nhttps://www.openstreetmap.org/copyright\n'
 if Path('CREDITS.md').exists():notices+='\n'+Path('CREDITS.md').read_text()
 for folder in ('package','press/fraunces','yellowtail','unifrakturmaguntia','press/dm-sans','press/oswald'):
  notices+='\n\n'+(Path('vendor')/folder/'LICENSE').read_text()
 (resources/'Credits.txt').write_text(notices)
 if compile:run('sh','mac/compile','mac/Main.mm','-o','build/Autumn')
 shutil.copy('build/Autumn',mac/'Autumn.new')
 (mac/'Autumn.new').replace(mac/'Autumn')
 run('codesign','--sign','-','--force','--timestamp=none',app)
 run('codesign','--verify','--deep','--strict',app)
 print('Built',app.resolve(),flush=True)
 return app
if __name__=='__main__':
 ready=stage('--quick' not in sys.argv)
 if '--assets' not in sys.argv:
  app=package(Path('../outputs' if '--release' in sys.argv else 'build'),ready,'--skip-compile' not in sys.argv)
  if '--zip' in sys.argv:run('ditto','-c','-k','--keepParent','--norsrc',app,app.with_suffix('.zip'))
