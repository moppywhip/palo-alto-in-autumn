"""Recover a native camera from a single local photo journal sidecar."""
import plistlib


def number(value, lo, hi, field):
    if type(value) not in (int, float) or not lo <= value <= hi:
        raise ValueError(f'Invalid journal {field}')
    return value


def vector(values, count, lo, hi, field):
    if not isinstance(values, list) or len(values) != count:
        raise ValueError(f'Expected {count} journal {field} values')
    return tuple(number(v, lo, hi, field) for v in values)


def read_photo(path, args):
    """Return a seed view and extra flags. Do not try to recreate player state."""
    if path.suffix.lower() not in ('.jpg', '.jpeg', '.plist'):
        raise ValueError('Choose the journal JPEG or its .plist')
    sidecar = path.with_suffix('.plist')
    try:
        with sidecar.open('rb') as src:
            item = plistlib.load(src)
    except (OSError, plistlib.InvalidFileException, ValueError, OverflowError) as error:
        raise ValueError(f'Could not read photo info from {sidecar}') from error
    if not isinstance(item, dict):
        raise ValueError('Expected a journal entry')
    x, z = (number(item.get(k), -10000, 10000, k) for k in ('x', 'z'))
    yaw = number(item.get('a'), -1e6, 1e6, 'yaw')
    pitch = number(item.get('b'), -1.570796, 1.570796, 'pitch')
    if args.fov is None:
        args.fov = number(item.get('fov'), 1, 178.999, 'field of view')
    seed = (x, z, yaw, pitch)
    if 'view' not in item:
        # Pre-55.25 photos only stored the walker and lens angles.
        times = ('Clear morning', 'Late afternoon', 'Golden hour', 'Blue hour')
        if args.light is None and item.get('time') in times:
            args.light = times.index(item['time'])
        print('Older photo, approximating from the walker location.')
        return seed, []
    view = item['view']
    if not isinstance(view, dict):
        raise ValueError('Expected saved camera details')
    eye = vector(view.get('eye'), 3, -10000, 10000, 'eye')
    for name, maximum in [('light', 3), ('quality', 3), ('aperture', 2)]:
        if type(view.get(name)) is not int or not 0 <= view[name] <= maximum:
            raise ValueError(f'Invalid journal {name}')
    if args.light is None:
        args.light = view['light']
    if args.quality is None:
        args.quality = view['quality']
    if args.time is None:
        args.time = number(view.get('clock'), 0, 1e8, 'clock')
    if args.size is None:
        w, h = [number(view.get(k), 1, 16384, k) for k in ('width', 'height')]
        if type(w) is not int or type(h) is not int or w*h > 33554432:
            raise ValueError('Unusual journal dimensions. Choose --size explicitly.')
        args.size = [w, h]
    # -view prepares terrain and nearby objects from the walker's position.
    # Override the eye and orientation after that step, including inside the train.
    flags = ['-eye', *eye, '-look', yaw, pitch, args.fov,
             '-exp', number(view.get('exposure'), 0.01, 100, 'exposure'),
             '-wind', int(bool(view.get('wind', True))), '-lens', view['aperture']]
    if 'focus' in item:
        flags.extend(['-focus', *vector(item['focus'], 2, 0, 1, 'focus')])
    return seed, flags
