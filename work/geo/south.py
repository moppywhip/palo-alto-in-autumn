"""Build the continuous Old Palo Alto, station and California Avenue area.

The immutable input to this step is the north and downtown survey. All
large intermediates and trial worlds stay below build/oldPaloAlto.
"""
from argparse import ArgumentParser
import json
from pathlib import Path
from subprocess import check_output, CalledProcessError

from southscan import folder
import southstreets


def save(destination, data):
    packed = json.dumps(data,separators=(',',':'),ensure_ascii=False,allow_nan=False)
    path = destination.with_suffix('.tmp')
    path.write_text(packed,encoding='utf-8')
    path.replace(destination)
    print(f'{len(packed)/1e6:.2f} MB → {destination}', flush=True)


# The exact source is in the repository history. Avoid committing a second
# 8.6 MB copy of downtown and accidentally fitting the extension twice.
north_snapshot = 'a5b09ebf37d685f0b4df5c3e305dad5c15365cd5:work/geo/world.json'


def base_map(path):
    if path is None:
        try:
            source = check_output(['git','show',north_snapshot], cwd=Path(__file__).parent)
        except (CalledProcessError, FileNotFoundError) as error:
            raise RuntimeError('Supply --input with an unextended survey or fetch the history containing '+north_snapshot) from error
    else:
        source = path.read_bytes()
    data = json.loads(source)
    if data.get('oldPaloAlto'):
        raise ValueError('Start from the unextended town survey')
    return data


def build(path, terrain_only=False):
    data = base_map(path)
    geoms = southstreets.generate(data)
    if terrain_only:
        data['t'].extend(geoms['horizonTrees'])
        return data
    import southhomes
    import southtrees
    buildings = southhomes.attach(data, geoms)
    trees = southtrees.fit(data, geoms)
    southhomes.gardens(data, buildings, trees, geoms)
    southstreets.ramps(data, geoms)
    data['t'].extend(geoms['horizonTrees'])
    return data


if __name__=='__main__':
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('--input', type=Path, help='Override the original northern survey')
    parser.add_argument('--output', type=Path, default=folder/'testworld.json')
    parser.add_argument('--roads-only', action='store_true')
    args = parser.parse_args()
    folder.mkdir(parents=True, exist_ok=True)
    save(args.output, build(args.input, args.roads_only))
