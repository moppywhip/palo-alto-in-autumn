"""Packard's east entrance, the café terrace and the west half of SEQ Plaza."""
import json
from pathlib import Path

import numpy as np
import shapely as sh

import coda
import hewlett
import paving
from paving import Profile
from pieces import Pieces
from via_pueblo import packard_edge

hall = 'buildings/w232841933-packard.glb'
layout = json.loads(Path(__file__).with_name('packard-seats.json').read_text())
assert layout['frame']==coda.seats['frame']
axis,origin,city = hewlett.axis,hewlett.origin,hewlett.city
centre = city((-115.,110.))
base = 7.03
lip,toe = 6.94,6.692
cafe = layout['base']
wall = layout['wall']
seat = wall['base']
# Fit the centre and radii to the two strips of high stone at either
# end of the steps. The clear span between them is sixty degrees.
pivot = np.array([-127.61,112.56])
inner,outer = 13.16,13.98
extent = 14.70
l,r = pivot[0],pivot[0]+extent
t,b = pivot[1]-extent,pivot[1]+extent
west,east = wall['start'],hewlett.west
north,south = hewlett.north,hewlett.south
x = [west,-131.72,l,-123.47,-121.06,-118.33,-116.32,r,wall['end'],-102.04,east]
# There is a level run in front of the chairs and another below the
# retaining wall. Use the same contact heights as the seated visitors.
patio = [cafe]*4+[6.725,6.64,seat,seat,seat,6.335,6.30]
terrace = Profile(x,[north,88.59,89.31,89.55,90.15,91.87,92.55,95.32,96.47,t],[
    [6.40,6.40,6.39,6.41,6.42,6.42,6.41,6.38,6.27,6.23,6.25],
    [6.38,6.38,6.39,6.39,6.39,6.40,6.38,6.36,6.28,6.26,6.30],
    patio,patio,patio,patio,patio,patio,
    [base,base,6.945,6.83,6.71,6.61,6.57,6.52,6.43,6.40,6.42],
    [base,base,base,6.84,6.71,6.62,6.58,6.53,6.45,6.41,6.45]])
lane = Profile([r,-110.32,-106.34,-102.04,east],
               [t,100.50,104.02,109.12,114.26,118.36,122.24,124.,b],[
    [6.53,6.51,6.46,6.41,6.45],
    [6.54,6.52,6.47,6.43,6.48],
    [6.58,6.54,6.50,6.47,6.53],
    [6.65,6.56,6.55,6.54,6.59],
    [6.68,6.63,6.61,6.60,6.68],
    [6.76,6.69,6.68,6.67,6.77],
    [6.83,6.82,6.80,6.74,6.88],
    [6.88,6.97,6.92,6.78,6.94],
    [6.94,7.02,7.00,6.85,6.99]])
# The level café pad stops short of the arch. Keep the line under
# the arch level with the entrance, with two short flares by the chairs.
stations = np.unique(np.r_[terrace.x,lane.x,-129.91])
terrace = Profile(stations,terrace.z,terrace.height(stations[None,:],terrace.z[:,None]))
terrace.levels[6:,terrace.x<=-131.72] = base
terrace.levels[6,terrace.x<=-131.72] = 6.945
rows = np.unique(np.r_[terrace.z,93.62,95.86])
terrace = Profile(stations,rows,terrace.height(stations[None,:],rows[:,None]))
terrace.levels[rows>=93.62,:2] = base
terrace.levels[rows==95.86,2:5] = cafe
lane.levels[0] = terrace.height(lane.x,t)
back = Profile([west,l,-121.32,-117.39,-115.67,*lane.x],
               [b,128.20,132.42,136.36,137.75,139.18,south],[
    [base,base,7.10,7.10,7.05,*lane.levels[-1]],
    [7.12,7.12,7.12,7.12,7.05,6.96,7.03,7.01,6.86,7.00],
    [7.19,7.19,7.19,7.19,7.13,7.01,7.05,7.01,6.89,7.03],
    [7.25,7.25,7.25,7.21,7.14,7.04,7.06,7.01,6.96,7.04],
    [7.27,7.27,7.27,7.20,7.16,7.08,7.12,7.06,6.99,7.04],
    [7.22,7.22,7.20,7.18,7.15,7.15,7.16,7.12,7.05,7.03],
    [7.19,7.19,7.17,7.16,7.16,7.16,7.15,7.12,7.08,7.06]])
# Match the opposite edge of the plaza at every shared grade change.
# The west strip under the building carries the level entrance slab.
for profile in (terrace,lane,back):
    profile.levels[:,-1] = hewlett.grade(east,profile.z)
# Split the paving at the irrigated strips and the trees on Via Pueblo.
def subdivide(p,x,z):
    x = np.unique(np.r_[p.x,x])
    z = np.unique(np.r_[p.z,z])
    return Profile(x,z,p.height(x[None,:],z[:,None]))


island = [-110.91,-104.67]
lane = subdivide(lane,island,[125.37,126.43])
wells = [(-133.41,-131.87),(-128.18,-126.64),(-122.69,-121.15),(-115.58,-101.91)]
back = subdivide(back,[*island,*np.ravel(wells),*packard_edge[1:,0]],
                 [128.46,131.43,133.04,133.84,135.68,140.27])
end = packard_edge[-1,0]
widths = back.x[back.x<=end]
curb_z = np.interp(widths,packard_edge[:,0],packard_edge[:,1])
edge = np.interp(widths,packard_edge[:,0],packard_edge[:,2])
sidewalk = list(zip(widths,curb_z))
cols = terrace.x[terrace.x<=l]
porch = Profile(cols,[t,b],np.full((2,len(cols)),base))
profiles = (terrace,lane,back,porch)
boundary = ([(u,north) for u in terrace.x]+
            [(east,v) for v in [*terrace.z[1:],*lane.z[1:],*back.z[1:]]]+
            [(u,south) for u in back.x[-2::-1] if u>=end]+sidewalk[::-1]+
            [(west,south)]+
            [(west,v) for v in [*back.z[-2::-1],*terrace.z[:0:-1]]])
cut = sh.Polygon(city(boundary))
outside = sh.box(*cut.bounds).buffer(170.).difference(cut)


def grade(x,z):
    x,z = np.broadcast_arrays(x,z)
    y = np.full(x.shape,base)
    for p in profiles:
        a,b,c,d = p.area.bounds
        inside = (x>=a-.0004)&(x<=c+.0004)&(z>=b-.0004)&(z<=d+.0004)
        y = np.where(inside,p.height(x,z),y)
    on_edge = (x<=end+.0004)&(z>south)
    d = np.interp(x,widths,curb_z)
    amount = np.clip((z-south)/(d-south),0.,1.)
    return np.where(on_edge,(1.-amount)*back.height(x,south)+amount*np.interp(x,widths,edge),y)


def excavate(v,ix):
    return paving.excavate(v,ix,cut,outside,grade)


def survey(m,coords,ix):
    """Set the east sill on the measured landing. Keep the west wing
    at the survey datum and the original heights above the transoms.
    """
    import packard_hall
    x,_,z = coda.local(coords).T
    y = coords[:,1]
    if m['name']=='ph_plinth':
        # The continuous toe moulding in the survey crosses both doors.
        molding = ((x> -132.05)&(x< -130.9)&(z>91.79)&(z<111.63)&
                   (y>7.29)&(y<7.51))
        ix = ix[~molding[ix].all(1)]
    if m['name']=='ph_window_frames':
        # Three stray window bars descend from the canopy to the
        # ground. The actual door frames are against the inner glass.
        posts = ((x> -131.01)&(x< -130.79)&(z>105.89)&(z<110.37)&
                 (y>=7.27)&(y<10.61))
        ix = ix[~posts[ix].all(1)]
    east = np.clip((x+177.94)/45.98,0.,1.)
    south = np.clip((138.16-z)/16.,0.,1.)
    y -= (7.28-base)*east*south*np.clip((10.40-y)/2.30,0.,1.)
    return ix,packard_hall.material(m)


def planting(plant):
    """The five olives and evergreen beds are on the raised island.
    Set each root to the new grade, preserving its surveyed location.
    """
    near = np.flatnonzero((abs(plant[:,0]-centre[0])<42.)&
                          (abs(plant[:,2]-centre[1])<42.))
    x,_,z = coda.local(plant[near,:3]).T
    local = (x>west)&(x<east)&(z>north)&((z<south)|((x<=end)&(z<np.interp(x,widths,curb_z))))
    plant[near[local],1] = grade(x[local],z[local])-.056


def install(scene):
    from green_library_site import Library
    import packard_hall
    import packard_terrace
    import packard_cafe
    floor,walls = Pieces(origin,axis),Pieces(origin,axis)
    packard_terrace.paving(floor,walls)
    packard_hall.entry(walls)
    packard_cafe.furnish(walls)
    racks = Library()
    racks.origin,racks.axis = origin,axis
    packard_cafe.parking(racks)
    scene.overlay(None,floor.finish(),'ground','Packard plaza')
    scene.overlay(None,walls.finish(),'buildings','Packard porch and patio')
    scene.overlay(None,packard_hall.stair(),'buildings','Packard glass stair')
    scene.overlay(None,racks.finish(),'buildings','Packard olive grove')
