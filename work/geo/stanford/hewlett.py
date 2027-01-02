"""William R. Hewlett Teaching Center and the east side of SEQ Plaza.

Use the CoDa axes. Keep the roof, circular plan, tower, recessed glazing
and rear wing from the Open Campus Map. The external gallery runs above
the entry court from one end of the stairs back to the elevator tower.
"""
import json
from pathlib import Path

import numpy as np
import shapely as sh

import coda
import paving
from paving import Profile
from pieces import Pieces
from via_pueblo import curb, flare
import sequoia

hall = 'buildings/w232841892-hewlett-teaching-center.glb'
seats = json.loads(Path(__file__).with_name('hewlett-seats.json').read_text())
assert seats['frame']==coda.seats['frame']
axis = coda.axis
origin = coda.anchor*[1.,0.,1.]
base = 7.28
upper = base+3.722
low = base-.525
toe = base-.973
walk = 'garden walkway'
fine = 'gallery metal'


def city(xz):
    return np.asarray(xz)@axis[::2,::2]+origin[::2]


centre = city((-66.,118.))
west,east = -97.25,sequoia.west
north,south = 86.,141.32
# Break the local grade at both sides of the ramp and at the stair ends.
# A station on the east property line also belongs to the Sequoia walk.
x = [west,-94.4,-90.6,-84.26,-79.42,-75.82,-71.58,-66.85,-62.55,
     -58.1,-54.22,-50.77,-47.48,-44.04,-41.7,east]
bench = seats['base']
shoulder = [6.33,6.35,6.35,6.36,6.41,*([bench]*5),6.33,6.32,6.21,6.08,6.02,5.98]
plaza = Profile(x,[north,88.59,89.31,90.15,92.55],[
    [6.25,6.26,6.26,6.28,6.32,6.34,6.35,6.32,6.28,6.29,6.30,6.26,6.17,6.04,5.96,5.95],
    [6.30,6.33,6.33,6.34,6.37,6.39,6.38,6.38,6.37,6.34,6.31,6.30,6.20,6.07,6.01,5.97],
    shoulder,shoulder,
    [6.37,6.38,6.39,6.42,6.51,6.62,6.69,low, low, 6.49,6.34,6.27,6.21,6.13,6.09,6.05]])
outer = Profile(x[:7],[92.55,95.32,96.47,100.5,104.02,109.12,114.26],[
    plaza.levels[-1,:7],
    [6.41,6.40,6.44,6.52,6.62,6.73,low],
    [6.42,6.43,6.46,6.56,6.67,6.87,base],
    [6.48,6.49,6.49,6.73,6.87,7.13,base],
    [6.53,6.53,6.64,base,base,base,base],
    [6.59,6.63,6.83,base,base,base,base],
    [6.68,6.74,6.99,base,base,base,base]])
foot = Profile(x[6:9],[92.55,95.32],[plaza.levels[-1,6:9],[low]*3])
ramp = Profile(x[8:12],[92.55,95.32],[
    [low,low+(base-low)*4.45/8.33,base,base]]*2)
east_path = Profile(x[11:],[92.55,94.74,96.56,98.08,100.23,101.29],[
    plaza.levels[-1,11:],
    [6.26,6.23,6.21,6.24,6.15],[6.26,6.24,6.23,6.25,6.22],
    [6.26,6.24,6.25,6.25,6.28],[6.29,6.29,6.30,6.33,6.37],
    [toe,toe,toe,6.33,6.36]])
bed = Profile(x[13:],[101.29,104.02,106.64,110.24,114.26],[
    east_path.levels[-1,2:],[base,6.71,6.35],[base,6.72,6.33],
    [base,6.73,6.39],[base,6.78,6.46]])
# The landings follow the survey floor. Keep the low edge on the Via
# Pueblo side of both entrances and outside the line of pistaches.
back = Profile(x,[114.26,118.36,124.,128.2,132.42,136.36,139.18,south],[
    [*outer.levels[-1,:6],*([base]*8),6.78,6.60],
    [6.77,6.83,7.09,*([base]*11),6.75,6.60],
    [6.94,6.98,7.15,*([base]*11),6.79,6.61],
    [7.00,7.02,7.18,*([base]*11),6.83,6.63],
    [7.03,7.04,7.25,*([base]*10),7.14,6.92,6.61],
    [7.04,7.09,7.22,*([base]*10),6.99,6.80,6.59],
    [7.03,7.01,7.08,7.12,7.15,*([base]*7),7.04,6.82,6.67,6.60],
    [7.06,7.19,7.17,7.16,7.16,7.19,7.218,7.211,7.165,7.107,7.054,6.99,6.929,6.85,6.78,6.56]])
# Both bays end against the redwoods. The next walk runs through
# Jacaranda Courtyard and uses a different spacing between stations.
for profile in (plaza,east_path,bed,back):
    joined = profile.z>=sequoia.north
    profile.levels[joined,-1] = sequoia.grade(east,profile.z[joined])
# The six surveyed pistaches along Via Pueblo have individual soil
# openings. Split the same grade at their edges so roots stay on it.
pistaches = np.array([-76.34,-70.84,-64.90,-50.02,-44.84,-39.45])
wells = [(u-.8,min(east,u+.8)) for u in pistaches]
stations = np.unique(np.r_[back.x,np.ravel(wells)])
rows = np.unique(np.r_[back.z,140.16])
back = Profile(stations,rows,back.height(stations[None,:],rows[:,None]))
profiles = (plaza,outer,foot,ramp,east_path,bed,back)
# The stationary slabs complete the upper apron. The gaps support
# the three north steps and the seven steps beside the redwoods.
slabs = ((-71.58,96.47,-50.77,114.26),(-62.55,95.32,-50.77,96.47),
         (-50.77,104.02,-44.04,114.26),(-71.58,95.32,-66.85,96.47))
boundary = ([(u,north) for u in x]+
            [(east,z) for z in [*plaza.z[1:-1],*east_path.z,*bed.z[1:],*back.z[1:]]]+
            [(u,south) for u in x[-2::-1]]+
            [(west,z) for z in [*back.z[-2::-1],*outer.z[-2::-1],*plaza.z[-2:0:-1]]])
cut = sh.Polygon(city(boundary))
outside = sh.box(*cut.bounds).buffer(170.).difference(cut)


def grade(x,z):
    x,z = np.broadcast_arrays(x,z)
    y = np.full(x.shape,base)
    for profile in profiles:
        a,b,c,d = profile.area.bounds
        inside = (x>=a-.0004)&(x<=c+.0004)&(z>=b-.0004)&(z<=d+.0004)
        y = np.where(inside,profile.height(x,z),y)
    return y


def excavate(v,ix,curbs=False):
    v,ix = paving.excavate(v,ix,cut,outside,grade)
    return flare(v,ix) if curbs else (v,ix)


def planting(plant):
    near = np.flatnonzero((abs(plant[:,0]-centre[0])<45.)&
                          (abs(plant[:,2]-centre[1])<45.))
    u,_,v = coda.local(plant[near,:3]).T
    # The old stair and ramp left two groups of shrubs on the landing.
    # Replant those groups beside the north wall and the redwoods.
    bed = (u> -53.)&(u< -49.)&(v>91.)&(v<104.)
    north_bed = bed&(v<97.)
    side_bed = bed&~north_bed
    u[north_bed] -= 1.47
    v[north_bed] -= 6.49
    u[side_bed] += 7.77
    v[side_bed] += 2.68
    plant[near[bed],0:3:2] = city(np.column_stack([u[bed],v[bed]]))
    plant[near[bed],3:6] *= .79
    keep = (u>west)&(u<east)&(v>north)&(v<south)
    plant[near[keep],1] = grade(u[keep],v[keep])-.056


def install(scene):
    from green_library_site import Library
    import hewlett_stairs
    import hewlett_hall
    floor,works = Pieces(origin,axis),Pieces(origin,axis)
    fixtures = Library()
    fixtures.origin,fixtures.axis = origin,axis
    hewlett_stairs.courts(floor,fixtures)
    hewlett_stairs.galleries(floor,works,fixtures)
    hewlett_hall.fittings(works,fixtures)
    scene.overlay(None,floor.finish(),'ground','Hewlett stairs and approaches')
    scene.overlay(None,works.finish(),'buildings','Hewlett gallery')
    scene.overlay(None,fixtures.finish(),'buildings','Hewlett rails and doors')
