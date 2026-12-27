"""Download original CC0 material files, only needed to refresh the source art.
The game, regular builds and tests work from packaged, fully offline assets.
https://polyhaven.com/our-api  https://polyhaven.com/license
"""
from pathlib import Path
import json,subprocess,concurrent.futures,hashlib,os
os.chdir(Path(__file__).resolve().parent.parent)
names=['white_stucco_02','asphalt_02','brushed_concrete_03','leafy_grass','bark_brown_02','bark_platanus','grass_ground','fine_grained_wood','wood_chips','concrete_floor_02']
target=Path('assets/pbr')
target.mkdir(exist_ok=True)
cache=Path('build')
cache.mkdir(exist_ok=True)
def fetch(url,path,check=None):
    if path.is_file() and (check is None or hashlib.md5(path.read_bytes()).hexdigest()==check):return
    assert url.startswith(('https://api.polyhaven.com/', 'https://dl.polyhaven.org/'))
    tmp=path.with_suffix('.part')
    subprocess.run(['curl','--retry','2','-fSsL','--max-time','90','-H','User-Agent: PaloAltoAutumn/1.0 (local Mac 3D game materials)',url,'-o',str(tmp)],check=True)
    if check:assert hashlib.md5(tmp.read_bytes()).hexdigest()==check, url
    tmp.replace(path)

def source(i):
    name=names[i]
    api='https://api.polyhaven.com/files/'+name
    path=cache/(name+'.json')
    fetch(api,path)
    files=json.loads(path.read_text())
    info=items[name]
    art={'artist':list(info['authors']),'source':'https://polyhaven.com/a/'+name,'name':name,'size_mm':[round(t) for t in info['dimensions']]}
    for index,channel in enumerate(['Diffuse','nor_gl','arm']):
        url=files[channel]['2k' if index<2 else '1k']['jpg']
        f='ph%02d.jpg'%(3*i+index)
        fetch(url['url'],target/f,url['md5'])
        art[f]=url
        print('Ready',name,channel,f,flush=True)
    return art
fetch('https://api.polyhaven.com/assets?t=textures',cache/'textures.json')
items=json.loads((cache/'textures.json').read_text())
with concurrent.futures.ThreadPoolExecutor(max_workers=3) as executor:
    records=list(executor.map(source,range(len(names))))
(target/'sources.json').write_text(json.dumps(records,indent=2)+'\n')
