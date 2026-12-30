"""Lay the game's spatial effects against a local one-minute stereo score.

Run from work with a capture directory, an original score and a new .wav
output. See README.md for the capture and effect export commands.
"""
import argparse
import functools
import json
import math
import os
from pathlib import Path
import subprocess
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, resample_poly, sosfilt

HZ = 48000
FPS = 60
SAMPLES = 60 * HZ


def read(file):
    data = subprocess.check_output([
        os.getenv('FFMPEG', 'ffmpeg'), '-nostdin', '-v', 'error', '-xerror',
        '-i', str(file), '-map', '0:a:0', '-ar', str(HZ), '-ac', '2', '-f', 'f32le', '-'
    ])
    return np.frombuffer(data, '<f4').reshape(-1, 2).astype(float)


def band(a, low, high):
    eq = butter(2, [low, high], 'bandpass', fs=HZ, output='sos')
    return sosfilt(eq, a, axis=0)


def ramp(u):
    x = np.clip(u, 0, 1)
    return x*x*(3-2*x)


def volume(points):
    seconds, gain = zip(*points)
    return np.interp(np.arange(SAMPLES) / HZ, seconds, gain)[:, None]


def extend(a, n, cross=.14):
    if len(a) >= n:
        return a[:n]
    # Crossfade both ends of an ambience loop before truncating it.
    length = min(round(cross * HZ), len(a)//2)
    f = np.linspace(0, math.pi/2, length)[:, None]
    join = a[-length:]*np.cos(f) + a[:length]*np.sin(f)
    loop = np.vstack([join, a[length:-length]])
    return np.vstack([a[:-length], np.tile(loop, (1+n//len(loop), 1))])[:n]


def steps(track, lead):
    """Estimate alternating heel contacts using the pose rig's stride.

    Include the lead-in before the edit, then integrate recorded travel,
    including the change of direction as the player passes the marquee.
    """
    phase = speed = pace = 0.
    for _ in range(lead):
        pace += (2.156-pace)*(1-math.exp(-13.8/FPS))
        speed += (pace-speed)*(1-math.exp(-16/FPS))
        phase += pace / FPS / (1.106+.201*speed)
    d = np.linalg.norm(np.diff(track[:, [2, 4]], axis=0), axis=1)
    phase += .758*d[0]/(1.106+.201*speed)
    for row, ds in zip(track, d):
        speed += (ds*FPS-speed)*(1-math.exp(-16/FPS))
        run = ramp((speed-2.08)/2.63)
        stride = (1-run)*(1.106+.201*speed) + run*(1.465+.249*speed)
        end = phase + ds / stride
        foot = math.floor(2*end)
        if foot != math.floor(2*phase):
            yield (row[1]+.758+(.5*foot-phase)/(end-phase))/FPS, foot
        phase = end


def levels(a):
    return '%.1f RMS, %.1f peak' % (10*np.log10(np.mean(a*a)), 20*np.log10(np.max(np.abs(a))))


def mix(base, score, trace, plan):
    if score.shape != (SAMPLES, 2):
        raise ValueError("Use a 60-second stereo score at 48 kHz")
    if trace.shape != (3720, 21) or not np.array_equal(trace[:, 1], np.arange(3720)):
        raise ValueError('Expected a complete 14-shot trace before the closing dissolve')
    trees = extend(read('assets/trees.mp3'), SAMPLES, cross=1.44)
    air = band(trees, 156, 13140)
    bed = air * volume([(0, 0), (.5, .547), (3.8, .503), (6.6, .315), (9, .218),
                        (14.65, .218), (15.8, .023), (22.15, .022), (22.9, .139),
                        (27.13, .18), (29, .301), (31.09, .208), (32, .224),
                        (34.35, .259), (35.7, .429), (39.8, .353), (41.7, .219),
                        (43.7, .149), (45.8, .127), (47.6, .325), (50.4, .215),
                        (54.1, .199), (56.8, .298), (58.25, .249), (59.86, 0)])
    effects = np.zeros_like(bed)
    voices = read('assets/restaurant.aif')

    @functools.lru_cache(maxsize=None)
    def source(i):
        if i == 'room':
            return voices
        if isinstance(i, str):
            return read(Path('assets/rustle') / (i+'.aif'))
        hz, x = wavfile.read(base/'foley'/('fx%02d.wav' % i))
        assert x.ndim == 1 and x.dtype == np.int16 and hz == HZ//2
        return resample_poly(x/32768., 2, 1)[:, None]

    def cue(i, at, gain, pan=0., seconds=0, rise=.001, fall=.007, high=0, rate=1., skip=0.):
        a = source(i)[round(skip*HZ):]
        if rate != 1:
            a = resample_poly(a, 100, round(100*rate), axis=0)
        if high:
            a = band(a, 61, high)
        if seconds:
            a = extend(a, round(seconds*HZ))
        k = round(HZ*at)
        a = a[:SAMPLES-k]
        u = np.arange(len(a)) / HZ
        panning = np.sqrt([1-pan, 1+pan])
        fade = gain*ramp(u/rise)*ramp((u[-1]-u)/fall)
        effects[k:k+len(a)] += a*fade[:, None]*panning

    # Wind off Emerson and the avenue. A car moves from the curb into
    # passing traffic before the camera drops behind the backpack.
    cue('leaf3', 1.06, .301, -.43, high=9660)
    cue('leaf6', 3.54, .219, .58, high=8430, rate=.89)
    cue(14, 5.63, .061, -.24, 6.73, 1.23, 1.92, 1680)
    cue(14, 7.26, .047, .45, 8.01, 2.35, .81, 1130, .88)
    for shot, gain in ((2, .146), (9, .121)):
        track = trace[trace[:, 0] == shot]
        hits = list(steps(track, plan[shot][3]['lead']))
        print('Heel contacts at', ' '.join('%.3f' % t for t, _ in hits))
        for j, (at, foot) in enumerate(hits):
            side = .132 if foot % 2 else -.132
            cue(foot % 4, at, gain*(1+.103*math.cos(j*2.43)), side,
                high=7200, rate=1.03-.02*(foot%4))
            if shot == 2 and j in (1, 6, 11):
                cue('leaf%d' % (j%4), at+.012, .419, side, high=8970)

    # Local Union. The room overlaps the doorway. Use the in-game serving
    # event, so changing the wait time moves the sound with the plate.
    cue('room', 14.79, .434, -.015, 7.98, 1.132, .61, 8900, skip=1.43)
    for j in range(8):
        cue(j%4, 15.263+j*.459, .077, (-1)**j*.086, high=4610)
    served = trace[(trace[:, 0] == 4) & (trace[:, 16] > 0) & (trace[:, 17] > 0)]
    if len(served) < 90:
        raise ValueError('The plate should be visible for at least 1.5s')
    plate = served[0, 1]/FPS
    print('Plate at %.3f, visible for %d frames' % (plate, len(served)))
    cue(18, plate, .246, .025)
    cue(18, plate+.026, .058, -.419, high=3462)

    # Caltrain approaches on the left then passes the rider. The last
    # wheel noise fades under a different section of the dining loop.
    cue(16, 22.01, .124, -.46, 9.52, 1.78, 1.27, 3680)
    cue(16, 23.81, .082, .17, 6.64, 1.94, 1.86, 966, .87)
    cue(17, 23.11, .056, -.598, high=4380)
    cue(15, 27.369, .134, .04, 3.97, .479, .333, 5440)
    cue('leaf5', 30.256, .373, -.169)
    cue('room', 31.016, .247, .14, 4.26, .532, .497, 5446, skip=16.6)
    cue(18, 32.834, .063, -.326, high=3441, rate=1.15)
    cue(15, 34.893, .132, -.014, 5.37, .431, .443, 4630, .97)
    cue('leaf7', 36.53, .34, .312)
    cue('leaf2', 37.748, .397, -.158)
    cue(14, 34.59, .041, -.56, 5.31, .625, 1.42, 1006)

    # A single bronze strike and its reflections reach out over the Quad.
    cue(20, 44.154, .285, .03)
    cue(20, 44.19, .064, -.62, high=2560)
    cue(20, 44.222, .053, .754, high=1810)
    cue(20, 44.293, .035, -.261, high=1480)
    cue(14, 49.47, .039, .259, 9.69, 2.435, 2.697, 1016)
    cue('leaf4', 56.67, .267, .218, high=8130, rate=.91)
    score *= volume([(0, 1.047), (6.7, 1.047), (9.7, .997), (21.6, 1),
                     (22.6, .961), (28.1, .952), (31.8, 1.035), (35., .988),
                     (43.57, .972), (44.2, .866), (46.75, .973), (51.3, 1.03)])
    print('Score', levels(score), 'wind', levels(bed), 'foley', levels(effects))
    out = score+bed+effects
    out *= .812/np.max(np.abs(out))
    out[-2400:] *= ramp(np.linspace(1, 0, 2400))[:, None]
    if not np.all(np.isfinite(out)):
        raise ValueError('Non-finite samples in mix')
    print('Stereo mix', levels(out))
    return out


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('base', type=Path, help='capture folder with shots.json, foley/ and motion report')
    parser.add_argument('score', type=Path, help='local original one-minute score')
    parser.add_argument('out', type=Path, help='new WAV output file')
    take = parser.add_mutually_exclusive_group()
    take.add_argument('--rehearsal', action='store_true', help='use the rehearsal trace')
    take.add_argument('--edit', help='name of the edited capture from pickups.mjs')
    args = parser.parse_args()
    file = 'trace.jsonl' if args.rehearsal else 'recorded.jsonl'
    plan = 'shots.json'
    if args.edit:
        file, plan = args.edit+'.jsonl', args.edit+'.json'
    trace = np.array([json.loads(row) for row in (args.base/file).read_text().splitlines()])
    result = mix(args.base, read(args.score), trace, json.loads((args.base/plan).read_text()))
    with args.out.open('xb') as stream:
        wavfile.write(stream, HZ, np.round(result*32767).astype(np.int16))
