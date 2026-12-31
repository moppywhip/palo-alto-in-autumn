"""Run focused native checks. The first use builds the required tools and data."""
import argparse
import os
from pathlib import Path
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
    'trees': ('canopyTravel',),
    'skyline': ('skyline',),
    'camera': ('cameraLens', 'cameraWalks'),
    'arrivals': ('mapJump',),
    'travel': ('stanfordWalk',),
}


def select(names, routes):
    programs = dict.fromkeys(program for name in names for program in SUITES[name])
    if routes:
        programs['stanfordWalk'] = None
    return list(programs)


def travel(execute, scripts):
    # Start a fresh clock for Galvez. Keep walking through the signal cycles
    # on each return instead of starting on the same light every time.
    batches = {False: [], True: []}
    for script in scripts:
        batches[script.stem == 'galvez-cross'].append(script)
    for continuous, batch in batches.items():
        if not batch:
            continue
        print('Routes', *(p.stem for p in batch), flush=True)
        options = {'AUTUMN_CONTINUOUS_TRAFFIC': '1'} if continuous else {}
        execute('stanfordWalk', input_data=b'\n'.join(p.read_bytes() for p in batch),
                AUTUMN_TRAVEL_PEOPLE='1', **options)


def main():
    os.chdir(WORK)
    routes = {p.stem: p for p in sorted(Path('test').glob('*.walk'))}
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('suites', nargs='*', help=' '.join(SUITES))
    parser.add_argument('--route', action='append', choices=routes, default=[],
                        help='Run one travel script with pedestrians. May be repeated.')
    parser.add_argument('--app', type=Path, help='Use this local app’s resources')
    parser.add_argument('--list', action='store_true')
    args = parser.parse_args()
    if args.list or not (args.route or args.suites):
        print('Tool checks       formats')
        print('Offline survey    campus tower recital')
        print('Metal             ', *list(SUITES)[4:])
        print('Travel scripts    ', *routes)
        return
    unknown = [name for name in args.suites if name not in SUITES]
    if unknown:
        parser.error(f'Unknown suite {unknown[0]}. See --list for options.')
    programs = select(args.suites, args.route)
    packed = any(p in programs for p in ('canopyTravel', 'mapJump', 'stanfordWalk', 'cameraWalks'))
    with snapshot(programs, args.app, assets=programs != ['surveyData'], packed=packed) as execute:
        for name in programs:
            start = time.monotonic()
            print('Running', name, flush=True)
            if name == 'stanfordWalk':
                scripts = [routes[key] for key in dict.fromkeys(args.route)] or routes.values()
                travel(execute, scripts)
            else:
                execute(name)
            print(f'Passed {name} in {time.monotonic() - start:.2f}s', flush=True)


if __name__ == '__main__':
    main()
