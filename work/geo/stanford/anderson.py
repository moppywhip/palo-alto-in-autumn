"""Anderson Collection at Stanford University, between Cantor and Lomita."""
from anderson_plan import room
from anderson_garden import ground, planting, paving, details
from anderson_floor import floors, slabs, stair, ceiling
from anderson_halls import ground_rooms, upper, tracks
from anderson_facade import operated, exterior, picture_windows
from anderson_yucca import specimen
from anderson_exhibit import exhibit
from anderson_sculpture import exhibit as sculpture


hall = 'buildings/w493811440-anderson-collection-at-stanford-university.glb'


def retain(key,points,ix):
    # Keep the GFRC panels, zinc returns and lantern. The original
    # exterior-only model has two full-width horizontal caps that would
    # bisect the staircase and the roof light. Keep the OUTER soffit.
    heights = points[ix,1]
    if key=='oval_anderson_south_soffit':
        return ix[abs(heights.mean(1)-6.04)>.004]
    if key=='oval_anderson_white_membrane':
        return ix[heights.min(1)>14.]
    if key=='oval_anderson_box_glass' or key.startswith('oval_anderson_refl_'):
        return ix[:0]
    return ix[heights.max(1)>5.89]


def walk():
    yield from paving()
    yield from floors()


def fittings():
    p = room()
    exterior(p)
    picture_windows(p)
    slabs(p)
    stair(p)
    ground_rooms(p)
    upper(p)
    tracks(p)
    details(p)
    exhibit(p)
    sculpture(p)
    yield from p.finish()
    yield from operated()
    yield from ceiling()
    yield from specimen()
