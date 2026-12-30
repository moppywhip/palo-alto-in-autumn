"""Capture the native Mac renderer at a map stop or a group of fixed views."""
import argparse
import json
import math
import os
from pathlib import Path
import re
import subprocess

from build import BUILD, WORK
from native_tools import snapshot

# x, z in street metres, yaw and pitch in radians. Keep these constant when
# comparing geometry, light, history stability and GPU timing across revisions.
STUDIES = {
    'tower': {
        'stairs': (-1683.3962, 869.4068, 2.7264, .233),
        'stone': (-1690.3222, 871.8919, 2.7714, .459),
        'doors': (-1693.4716, 874.5153, 2.5504, .146),
        'landing': (-1695.8768, 875.5866, 5.868, -.298),
    },
    'glass': {
        'entrance': (-1685.2343, 870.1953, 2.6604, .261),
        'cross': (-1692.1547, 872.4156, 2.7634, .174),
        'lawn': (-1674.1626, 863.6531, 5.7864, .053),
        'reflection': (-1694.113, 874.5576, 2.5344, .083),
    },
    'village-corner': {
        'mamahuhu': (-400.0652, 706.6734, 4.942, .024),
        'books': (-402.7665, 701.1775, 6.2319, .020),
        'peets': (-386.1504, 711.9837, 4.1896, .06),
        'corner': (-384.1153, 708.2107, 4.9837, .012),
        'for-eyes': (-367.97, 693.0586, 3.4472, .056),
        'bend': (-376.6111, 703.1817, 3.0306, .016),
    },
    'meze-room': {
        'entrance': (-10.62, 204.70, 2.478, .082),
        'counter': (-15.0, 206.31, 4.137, .061),
        'dining': (-14.67, 205.246, 2.103, .101),
        'grill': (-22.7, 205.49, 3.535, .014),
        'greeter': (-10.431, 205.356, 4.329, -.052),
    },
    'meyhouse-room': {
        'entrance': (-10.81, 217.454, 2.555, .114),
        'bar': (-16.54, 217.315, 2.069, .144),
        'kitchen': (-10.39, 218.037, 4.091, -.028),
        'counter': (-15.856, 222.81, 2.517, .109),
        'hearth': (-17.684, 217.332, 4.702, .015),
    },
    'emerson': {
        'meze': (-6.54, 206.19, 2.881, .077),
        'meyhouse': (-5.92, 219.631, 3.04, .115),
        'opposite': (7.467, 217.22, 3.392, .143),
        'sidewalk': (-6.893, 201.1, 1.933, .033),
    },
}


def stops():
    source = """globalThis.stanfordDistrict = true
    const {places} = await import('./src/places.js')
    console.log(JSON.stringify(Object.fromEntries(places.map(p=>[p.id,[p.x,p.z,p.a,p.b]]))))"""
    data = subprocess.check_output(['node', '--input-type=module', '-e', source])
    return json.loads(data)


def arguments(views, args):
    frames = 12 + (args.pan or 120) if args.benchmark or args.pan else 14
    options = ['-q', args.quality, '-size', *args.size, '-frames', frames, '-mode', args.light,
               '-time', args.time, '-third' if args.third else '-first']
    if args.pan:
        options.extend(['-pan', .004])
    if args.benchmark:
        options.append('-benchmark')
    for name, pose in views.items():
        if not re.fullmatch(r'[A-Za-z0-9][A-Za-z0-9_-]*', name):
            raise ValueError('Invalid capture name')
        if len(pose) != 4 or not all(math.isfinite(x) for x in pose):
            raise ValueError(f'Invalid camera for {name}')
        options.extend(['-view', *pose, '-fov', args.fov, name])
    return options


def main():
    os.chdir(WORK)
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('views', nargs='*', help='Stop IDs or view groups')
    parser.add_argument('--list', action='store_true', help='List all named views')
    parser.add_argument('--at', nargs=4, type=float, metavar=('X', 'Z', 'YAW', 'PITCH'))
    parser.add_argument('--out', type=Path, default=BUILD / 'views')
    parser.add_argument('--app', type=Path, help='Use resources from this .app without staging assets')
    parser.add_argument('--pan', type=int, default=0, help='Turn for this many frames after warming history')
    parser.add_argument('--benchmark', action='store_true',
                        help='Measure GPU time without copying images. Defaults to 120 still frames.')
    parser.add_argument('--size', nargs=2, type=int, default=[1648, 1030], metavar=('WIDTH', 'HEIGHT'))
    parser.add_argument('--light', type=int, default=1, choices=range(4))
    parser.add_argument('--quality', type=int, default=3, choices=range(4))
    parser.add_argument('--time', type=float, default=93, help='Fixed simulation time in seconds')
    parser.add_argument('--third', action='store_true', help='Include the player and follow camera')
    parser.add_argument('--fov', type=float, default=62)
    args = parser.parse_args()
    if args.pan < 0 or min(args.size) < 1 or not 1 <= args.fov < 179:
        parser.error('Check the frame count, dimensions and field of view')
    if args.app and not (args.app / 'Contents/Resources/scene.js').is_file():
        parser.error('Expected a Palo Alto in Autumn .app')
    if args.list or not (args.views or args.at):
        print('Groups  ', *STUDIES)
        print('Map     ', *stops())
        return
    views = {}
    places = stops() if any(v not in STUDIES for v in args.views) else {}
    for name in args.views:
        if name in STUDIES:
            views.update({name + '-' + k: pose for k, pose in STUDIES[name].items()})
        elif name in places:
            views[name] = places[name]
        else:
            parser.error(f'Unknown view {name}. Use --list for available names.')
    if args.at:
        views['custom'] = args.at
    options = arguments(views, args)
    if not args.benchmark:
        args.out.mkdir(parents=True, exist_ok=True)
    with snapshot(['render'], args.app) as execute:
        execute('render', *options, AUTUMN_SCREENSHOTS=str(args.out.resolve()))
    if not args.benchmark:
        print('Saved to', args.out.resolve())


if __name__ == '__main__':
    main()
