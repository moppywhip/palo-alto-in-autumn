import sys,json,subprocess,hashlib,tarfile,base64
from pathlib import Path
for n,var in [('unifrakturmaguntia',''),('yellowtail',''),('dm-sans','-variable'),('fraunces','-variable'),('oswald','-variable')]:
 if len(sys.argv)>1 and n not in sys.argv[1:]:continue
 dest=Path(__file__).parent/n
 dest.mkdir(exist_ok=True)
 name='@fontsource'+var+'/'+n
 def read(url):return subprocess.check_output(['curl','-fsSL','--max-time','40',url])
 info=json.loads(read('https://registry.npmjs.org/'+name+'/latest'))
 url=info['dist']['tarball']
 assert url.startswith('https://registry.npmjs.org/'+name+'/-/')
 data=read(url)
 assert 'sha512-'+base64.b64encode(hashlib.sha512(data).digest()).decode()==info['dist']['integrity']
 p=dest/'pkg.tgz';p.write_bytes(data)
 with tarfile.open(p) as t:
  for member in t.getmembers():
   if member.isfile() and (member.name=='package/LICENSE' or (member.name.endswith('.woff2') and '-latin-' in member.name and not 'ext-' in member.name)):
    (dest/Path(member.name).name).write_bytes(t.extractfile(member).read())
 print(n,info['version'],[f.name for f in dest.iterdir()])
