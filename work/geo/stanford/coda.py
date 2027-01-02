"""The public route through Computing and Data Science, 389 Jane Stanford Way.

The survey has separate models for the wings, the lawn and both courts.
Use the mullions of the glazed link as the local axes. +z faces Jane
Stanford Way. Heights are relative to the Open Campus Map vertical origin.
"""
import json
from pathlib import Path

import numpy as np

from pieces import Pieces

hall = 'buildings/w1434557267-computing-data-science.glb'
# (-138, -268) in the open map, turned .2527 radians to the south.
# Include the small survey scale in the shared horizontal coordinates.
seats = json.loads(Path(__file__).with_name('coda-seats.json').read_text())
x0,z0,c,s = seats['frame']
axis = np.array([[c,0.,s],[0.,1.,0.],[-s,0.,c]])
inverse = np.linalg.inv(axis)
anchor = np.array([x0,6.80,z0])
north,south = -14.713,-1.902
left,right = -9.918,3.352
centre = (left+right)*.5
bay = (right-left)/10
level = seats['base']-anchor[1]
ceiling = 10.70
sapling = (-5.44,14.93)

silver = (153,152,143)
sash = (56,56,51)
birch = (200,159,110)
cream = (229,223,205)
wood = 'wood'
trim = 'gallery metal'
label = 'gallery print'
lamp = 'gallery lamp_glass'
glass = 'clear glazing'
pane = (54,255,0)
landing = 'garden walkway'


def local(xyz):
    return np.einsum('...i,ij->...j',xyz-anchor,inverse)


def model():
    return Pieces(anchor,axis)


def retain(material,xyz,ix):
    """Keep the rounded west facade and the fins, flashings and roof.

    Two groups of ten bays have painted glass, transoms and door pulls
    over both passageways. Clear only triangles entirely on those planes.
    """
    if material=='mc_coda_atrium_orange':
        # Flat ribbons just behind the south glass depict the Hive stair.
        return ix[:0]
    if material=='mc_coda_flashing':
        # The first horizontal sunshade crosses the doorway at eye level.
        x,y,z = local(xyz).T
        low = (abs(y+1.232)<.05)&(abs(z-south)<.391)&(x>left-.01)&(x<right+.01)
        return ix[~low[ix].all(1)]
    if material not in ('mc_coda_metal','mc_spandrel') and not material.startswith('mc_coda_glass'):
        return ix
    u,_,z = local(xyz).T
    in_bay = ((u>left-.016)&(u<right+.016))[ix].all(1)
    at_door = (abs(z-north)<.138)[ix].all(1)|(abs(z-south)<.138)[ix].all(1)
    return ix[~(in_bay&at_door)]


def planting(x,y,z,keep):
    """Clear pre-construction trunks and free the footpath at the corner."""
    ids = np.flatnonzero((abs(x-anchor[0])<53)&(abs(z-anchor[2])<49))
    u,_,v = local(np.column_stack((x[ids],y[ids],z[ids]))).T
    # The old row of pistaches crosses the new cafe and lobby, including
    # one crown in the stairwell. A myrtle stands inside the round wing.
    inside = (v>north)&(v<south)&(u>-34.)&(u<3.35)
    path = (u>-.89)&(u<4.91)&(v>31.)&(v<45.29)
    # Retain the ash and cedar on the two planted shoulders of the walk.
    # The young tree stays by the steps, with its roots under the grate.
    # Move a perennial poking out of the north aisle into the planter.
    for a,b,r,t,h in ((-2.15,29.8,-3.88,34.32,-1.67),
                      (2.01,40.89,5.16,39.53,-2.27),
                      (*sapling,*sapling,-3.105),
                      (-2.04,-23.96,-7.12,-23.96,-2.508)):
        close = (u-a)**2+(v-b)**2<.018
        tree = ids[close]
        x[tree],y[tree],z[tree] = np.array([r,h,t])@axis+anchor
        path &= ~close
    keep[ids[inside|path]] = False


def install(scene):
    import coda_courts
    import coda_hive
    import coda_cafe

    scene.overlay(None,coda_courts.walk(),'ground','CoDa approaches')
    scene.overlay(None,coda_courts.garden(),'buildings','CoDa garden courts')
    scene.overlay(None,coda_hive.facades(),'buildings','CoDa entrances')
    scene.overlay(None,coda_hive.walk(),'ground','CoDa gallery stairs')
    scene.overlay(None,coda_hive.room(),'buildings','CoDa Hive')
    scene.overlay(None,coda_cafe.furnish(),'buildings','CoDa study cafe')
