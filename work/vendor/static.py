"""Refresh the optional static print faces. Packaged in Git so an ordinary
build runs offline. Only these weights are used by the native sign atlas.
"""
import base64
import hashlib
import io
import json
import subprocess
import tarfile
from pathlib import Path

def read(url):
    return subprocess.check_output(['curl','-fsSL','--max-time','40',url])

for family in ['dm-sans','fraunces','oswald']:
    root='https://registry.npmjs.org/@fontsource/'+family+'/'
    info=json.loads(read(root+'6.0.0'))
    dist=info['dist']
    assert dist['tarball'].startswith(root+'-/')
    data=read(dist['tarball'])
    assert 'sha512-'+base64.b64encode(hashlib.sha512(data).digest()).decode()==dist['integrity']
    folder=Path(__file__).parent/'press'/family
    weights=range(300,701 if family=='oswald' else 901,100)
    styles=['normal'] if family=='oswald' else ['normal','italic']
    with tarfile.open(fileobj=io.BytesIO(data)) as pkg:
        folder.mkdir(parents=True,exist_ok=True)
        (folder/'LICENSE').write_bytes(pkg.extractfile('package/LICENSE').read())
        for style in styles:
            for weight in weights:
                filename=f'{family}-latin-{weight}-{style}.woff2'
                file=pkg.extractfile('package/files/'+filename)
                (folder/filename).write_bytes(file.read())
    print(family,info['version'])

