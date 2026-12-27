"""Add the northern streets and San Francisquito Creek to a central city bake.

Normal game builds consume geo/world.json directly. This is only for a
local survey rebake. See references/creek.md for input layers and caches.
"""
from pathlib import Path
from argparse import ArgumentParser
import sys,subprocess,json

folder=Path('build/northbank')

def run(stage):
    subprocess.run([sys.executable,'geo/'+stage+'.py'],check=True)

def merge(output):
    from northhomes import inputs,yards,join
    data,geoms=inputs()
    houses=json.loads((folder/'houses.json').read_text())
    data['b'].extend(houses)
    data['t']=[r for r in data['t'] if r[1]>=join]+json.loads((folder/'garden.json').read_text())
    yards(data,houses,geoms)
    if len({r[0] for r in data['b']})!=len(data['b']):
        raise ValueError('Duplicate structure identifier')
    if len(data['channel']['paths'])!=6:
        raise ValueError('Incomplete creek paths')
    tmp=output.with_suffix('.partial')
    tmp.write_text(json.dumps(data,separators=(',',':'),ensure_ascii=False,allow_nan=False))
    tmp.replace(output)
    print(output,len(data['b']),'structures,',len(data['t']),'trees')

if __name__=='__main__':
    cli=ArgumentParser(description=__doc__)
    cli.add_argument('--base',type=Path,default=Path('geo/world.json'))
    cli.add_argument('--output',type=Path,default=Path('geo/world.json'))
    cli.add_argument('--reuse-survey',action='store_true',help='Reuse the 3DEP ground, roof and crown arrays.')
    args=cli.parse_args()
    folder.mkdir(exist_ok=True,parents=True)
    if 'channel' in json.loads(args.base.read_text()):
        cli.error('Pass the central city before the extension as --base. The last copy is in build/northbank/initial.json.')
    initial=folder/'initial.json'
    if args.base.resolve()!=initial.resolve():initial.write_bytes(args.base.read_bytes())
    if not args.reuse_survey:
        run('northscan')
        run('channel')
    run('northstreets')
    run('northhomes')
    run('northtrees')
    merge(args.output)
