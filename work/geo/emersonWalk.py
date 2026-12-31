"""Bake the separate wall and roof lines at the Emerson bungalow court
and the small garage across the street at 945.

Run from work with "$PY" geo/emersonWalk.py. Pass a ground-relative
point cloud from build/probes/path_slice.py as the optional argument
to repeat the height comparison. Measurements use game metres, positive
z towards Addison. Plane offsets are relative to the centre of the lane.
"""
from pathlib import Path
from types import SimpleNamespace
import json
import sys
import numpy as np
import shapely as sh
from roofmodel import assembly, top

origin = np.array([0., 648.])
surveys = {}
samples = np.load(sys.argv[1]) if len(sys.argv) == 2 else None
if samples is not None:
    samples = samples[(samples[:,3] == 6) & (samples[:,2] > 2.1)]

def rect(west, north, east, south):
    return [(east,south),(east,north),(west,north),(west,south)]

def model(key, walls, outline, slopes):
    footprint = np.array(walls) - origin
    outer = sh.Polygon(np.array(outline) - origin)
    assert outer.contains(sh.Polygon(footprint)), key
    # assembly expands its reference polygon by .322 m. Start with
    # the measured drip, which projects further over the rear stoops.
    site = SimpleNamespace(record=[0,0], origin=origin, W=footprint,
                           geom=outer.buffer(-.322,join_style=2))
    result = assembly(site, slopes)
    assert result, key
    # A clipped wing can introduce a point in the middle of an edge
    # on just one of the two slopes. Split the adjoining edge at the
    # same point so all valleys, hips and ridges are shared by index.
    knots = np.reshape(result[2],(-1,3)).astype(float)
    for ring in [result[5]] + [r for plane in result[3] for r in plane[2:]]:
        out = []
        for a,b in zip(ring,ring[1:]+ring[:1]):
            span = knots[b] - knots[a]
            pos = knots - knots[a]
            t = np.einsum('ij,j->i',pos,span) / np.dot(span,span)
            on = np.max(abs(pos - t[:,None]*span),axis=1) < 1.1
            inside = np.where((t>0) & (t<1) & on)[0]
            out.append(a)
            out.extend(inside[np.argsort(t[inside])].tolist())
        assert len(set(out)) == len(out)
        ring[:] = out
    surveys[key] = [np.reshape(walls, -1).tolist(), result]
    if samples is not None:
        p = samples[:,:2] - origin
        use = sh.contains_xy(outer, p[:,0], p[:,1])
        diff = abs(top(slopes,p[use]) - samples[use,2])
        print(key, len(diff), np.round(np.percentile(diff,[50,80,95])*1000).astype(int))

# 934 faces the road. This gable and the lower gable above the striped
# cushions both run out towards Emerson. The south wall runs about a
# metre further back, around the garage at the narrow end of the court.
model(934,
      [(-15.068,646.124),(-15.068,638.919),(-24.311,638.919),
       (-24.311,642.897),(-25.405,642.897),(-25.405,646.124)],
      [(-14.542,646.688),(-14.542,638.435),(-24.714,638.435),
       (-24.714,642.438),(-25.841,642.438),(-25.841,646.688)],
      [[(-.007,.220,5.083),(.010,-.190,3.133)]])
# Next door the ridge is parallel to the street, with a longer plane
# sloping down towards the garage.
model(944, rect(-24.387,650.672,-15.023,658.093),
      rect(-24.827,650.224,-14.487,658.557),
      [[(.153,.004,6.86),(-.198,-.002,.260)]])

# At the back, the extension of each wing past the taller gable is a
# lean-to above the entry steps. The corner support stands well clear of
# the wall. Keep the narrow valleys and all changes in pitch over it.
def rear_ridges(long, cross, outer, shed, elbow):
    return [[*wing,cross[0]] for wing in long] + [
        [*cross,outer], [cross[0],outer,shed,(0,0,elbow)]]

# The east end of the north garage has a lower section on its blind
# side where the drip steps towards the Channing block.
north = (.001,.464,7.459)
inner = (.004,-.489,1.196)
model(936,
      [(-26.598,643.992),(-26.598,641.607),(-25.49,641.607),
       (-25.49,638.38),(-27.77,638.38),(-27.77,638.722),
       (-41.873,638.722),(-41.873,646.409),(-37.371,646.409),(-37.371,643.992)],
      [(-26.128,644.416),(-26.128,642.032),(-25.089,642.032),
       (-25.089,637.978),(-28.243,637.978),(-28.243,638.284),
       (-42.281,638.284),(-42.281,646.867),(-35.673,646.867),(-35.673,644.416)],
      rear_ridges([[north,inner,(-1.09,.501,-22.636)],
                   [north,inner,(.031,.489,8.054)],
                   [north,inner,(0,1.317,14.121)]],
                  [(.58,0,27.223),(-.515,-.011,-16.27)],
                  north,(-.240,-.066,-6.196),2.955))
south = (.009,-.499,8.241)
model(938,
      [(-25.514,658.173),(-25.514,652.522),(-37.371,652.522),
       (-37.371,649.496),(-41.873,649.496),(-41.873,658.173)],
      [(-25.025,658.593),(-25.025,652.094),(-35.677,652.094),
       (-35.677,649.038),(-42.281,649.038),(-42.281,658.593)],
      rear_ridges([[south,(.009,.487,1.001)]],
                  [(.569,.007,26.748),(-.498,-.007,-15.59)],
                  south,(-.208,.043,-4.951),2.946))

# At 945 the first ridge drops into the flatter rear gable. The small
# connecting plane ends beneath both sides instead of spanning the eave.
model(945, rect(19.878,657.916,26.596,661.086),
      rect(19.674,657.781,26.851,661.128),
      [[(.017,.581,-3.806),(.017,-.534,9.013),(-.763,.032,21.396)],
       [(-.017,.323,-.51),(-.036,-.229,6.296),(1.325,0,-30.013)]])

Path('geo/emersonWalk.js').write_text(
    '// Measured sections from geo/emersonWalk.py\nexport const emersonRoofs={\n'
    + ',\n'.join(' '+str(k)+':'+json.dumps(v,separators=(',',':')) for k,v in surveys.items())
    + '\n}\n')
