"""Run focused native checks. The first use builds the required tools and data."""
import argparse
import os
from pathlib import Path
import subprocess
import time

from build import WORK
from native_tools import snapshot

SUITES = {
    'formats': ('surveyData',),
    'campus': ('surveyData', 'campusRoots', 'campusField'),
    'tower': ('hooverTower',),
    'memorial': ('memorialChurch',),
    'recital': ('bingHall', 'piano'),
    'glass': ('reflectionRide',),
    'water': ('fountain', 'whitePlaza'),
    'rail': ('caltrainCables', 'caltrainPlatform', 'caltrainRide', 'caltrainFlicker'),
    'trees': ('canopyCache', 'crown', 'canopyTravel'),
    'skyline': ('skyline',),
    'camera': ('cameraLens', 'cameraPan', 'cameraWalks'),
    'arrivals': ('mapJump',),
    'motion': ('parallelWalk', 'riderShadow'),
    'travel': ('stanfordWalk',),
}


def select(names, routes):
    programs = dict.fromkeys(program for name in names for program in SUITES[name])
    if routes:
        programs['stanfordWalk'] = None
    return list(programs)


def pick_trips(scripts, names):
    """Extract named probes in script order, with Galvez's clock history."""
    requested = set(names)
    found = set()
    selected = {}
    for script in scripts:
        lines = script.read_bytes().splitlines(keepends=True)
        matches = []
        for i, line in enumerate(lines):
            fields = line.split(None, 1)
            if not fields or fields[0].startswith(b'#'):
                continue
            name = fields[0].decode()
            if name in requested:
                found.add(name)
                matches.append(i)
        if matches:
            if script.stem == 'galvez-cross':
                matches = range(matches[-1] + 1)
            selected[script] = b''.join(lines[i] for i in matches)
    if missing := requested - found:
        raise ValueError('Unknown trip in selected routes: ' + ', '.join(sorted(missing)))
    return selected


def travel(execute, scripts, selected=None):
    # Start a fresh clock for Galvez. Keep walking through the signal cycles
    # on each return instead of starting on the same light every time.
    batches = {False: [], True: []}
    for script in scripts:
        if selected is None or script in selected:
            batches[script.stem == 'galvez-cross'].append(script)
    for continuous, batch in batches.items():
        if not batch:
            continue
        print('Routes', *(p.stem for p in batch), flush=True)
        options = {'AUTUMN_CONTINUOUS_TRAFFIC': '1'} if continuous else {}
        data = (selected[p] if selected is not None else p.read_bytes() for p in batch)
        execute('stanfordWalk', input_data=b'\n'.join(data),
                AUTUMN_TRAVEL_PEOPLE='1', **options)


def main():
    os.chdir(WORK)
    routes = {p.stem: p for p in sorted(Path('test').glob('*.walk'))}
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('suites', nargs='*', help=' '.join(SUITES))
    parser.add_argument('--route', action='append', choices=routes, default=[],
                        help='Run one travel script with pedestrians. May be repeated.')
    parser.add_argument('--trip', action='append', default=[], metavar='NAME',
                        help='Run named trips in script order from a fresh start. May be repeated. '
                             'Galvez crossings keep all earlier trips for signal timing.')
    parser.add_argument('--app', type=Path, help='Use this local app’s resources')
    parser.add_argument('--list', action='store_true')
    args = parser.parse_args()
    if args.list or not (args.route or args.trip or args.suites):
        print('Tool checks       formats')
        print('Offline survey    campus tower recital')
        print('Metal             ', *list(SUITES)[4:])
        print('Travel scripts    ', *routes)
        return
    unknown = [name for name in args.suites if name not in SUITES]
    if unknown:
        parser.error(f'Unknown suite {unknown[0]}. See --list for options.')
    scripts = [routes[key] for key in dict.fromkeys(args.route)] or routes.values()
    try:
        selected = pick_trips(scripts, args.trip) if args.trip else None
    except ValueError as error:
        parser.error(str(error))
    programs = select(args.suites, args.route or args.trip)
    packed = any(p in programs for p in ('canopyTravel', 'mapJump', 'stanfordWalk', 'cameraWalks', 'caltrainFlicker'))
    with snapshot(programs, args.app, assets=programs != ['surveyData'], packed=packed) as execute:
        for name in programs:
            start = time.monotonic()
            print('Running', name, flush=True)
            if name == 'stanfordWalk':
                travel(execute, scripts, selected)
            elif name == 'caltrainRide':
                execute(name, 'build/ready', '--scenery')
            elif name == 'caltrainFlicker':
                views = subprocess.check_output(['node', 'test/caltrainSweep.js'])
                execute(name, input_data=views)
            else:
                execute(name)
            print(f'Passed {name} in {time.monotonic() - start:.2f}s', flush=True)


if __name__ == '__main__':
    main()
