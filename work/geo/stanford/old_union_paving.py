"""Walkable approaches, the arcades and the two dining courts."""
import numpy as np
from PIL import Image
import shapely as sh

from old_union_site import terrain, path, pool, iron, point, bronze


# The palms stand on the lawns between the procession, the diagonals
# and the walk from the Clubhouse across to the Nitery.
court = sh.union_all([
    sh.Point(pool).buffer(9.04,quad_segs=16),
    sh.box(-1.946,-74.66,2.702,-32.67),
    sh.box(-24.922,-54.961,17.54,-50.47),
    path((-15.16,-52.71),(-21.38,-46.639),3.686),
    sh.box(-22.509,-48.968,-19.445,-44.406),
    path((15.66,-52.71),(20.12,-48.45),4.36),
    sh.box(18.42,-52.03,22.193,-46.07),
    path((.342,-52.585),(-22.966,-74.056),2.313),
    sh.box(-24.45,-74.112,-22.104,-71.937),
    path((.342,-52.585),(21.14,-72.74),2.21),
    sh.box(-5.851,-77.027,6.262,-71.62).buffer(.598,quad_segs=4),
    sh.box(-10.052,-76.126,10.468,-74.63),
])
arcade = sh.union_all([
    sh.box(-24.968,-34.247,22.205,-29.995),
    sh.box(-26.786,-80.492,-22.807,-62.479),
    sh.box(-26.786,-80.492,-9.901,-75.517),
    sh.box(19.178,-80.271,22.171,-69.422),
    sh.box(10.451,-80.271,22.17,-75.601),
])
walk = court.difference(arcade)
# On the southwest side of Tresidder the supply path continues beyond
# the cafe toward the Faculty Club. Leave the oak wells unpaved.
west = sh.Polygon([
    (-139.36,-112.02),(-136.82,-117.79),(-135.13,-124.63),(-133.61,-132.04),
    (-131.65,-139.13),(-128.48,-145.36),(-124.07,-153.58),(-120.24,-157.91),
    (-115.24,-161.11),(-109.19,-161.94),(-105.58,-160.76),(-102.84,-157.113),
    (-102.77,-152.091),(-104.11,-149.18),(-104.44,-145.573),(-100.06,-145.193),
    (-100.04,-118.441),(-137.118,-105.701),
]).difference(sh.union_all([
    sh.Point(-124.62,-145.57).buffer(4.682,quad_segs=4),
    sh.Point(-110.30,-147.22).buffer(2.80,quad_segs=5),
    sh.Point(-128.5,-124.06).buffer(2.731,quad_segs=8),
    sh.Point(-105.85,-156.56).buffer(1.476,quad_segs=6),
]))
east = sh.Polygon([
    (-140.561,-82.162),(-99.066,-96.16),(-60.421,-97.159),(-60.419,-93.47),
    (-88.920,-93.48),(-92.918,-90.674),(-106.406,-83.138),
    (-114.239,-83.427),(-119.232,-79.644),(-129.716,-76.99),(-137.766,-76.735)
]).union(sh.Point(-97.149,-85.33).buffer(6.872,quad_segs=12))
east = east.difference(sh.union_all([sh.Point(q).buffer(.84,quad_segs=5) for q in (
    (-109.82,-84.11),(-109.97,-88.38),(-98.58,-79.94))]))
forecourt = sh.box(-10.544,-30.075,11.096,-25.916)


def jointed(colour,rows,half=False):
    # Dry laid squares, with slightly irregular oxide on the long joints.
    n = 512
    f = np.random.default_rng(464)
    r = rows*2 if half else rows
    y,x = np.mgrid[:n,:n]
    j = np.floor(y*r/n).astype(int)
    u = x*rows/n + .5*(j%2)*int(half)
    i = np.floor(u).astype(int)%rows
    tile = f.normal(0.,4.66 if half else 2.58,(r,rows))[j,i]
    joint = (u%1<.015)|(y*r/n%1<.026)
    grain = f.normal(0.,4.2,(n,n))+tile-joint*(30 if half else 21)
    return Image.fromarray(np.clip(colour+grain[...,None],0,255).astype('u1'))


def aggregate():
    """Fine, continuous charcoal paving between the raised stone terraces."""
    rng = np.random.default_rng(6018)
    n = 512
    tone = rng.normal(0.,7.,(n,n))
    grains = np.zeros((n,n))
    y,x = rng.integers(0,n,size=(2,5100))
    grains[y,x] = rng.uniform(-21.,32.,len(x))
    tone += grains+.58*np.roll(grains,1,axis=0)+.32*np.roll(grains,-1,axis=1)
    return Image.fromarray(np.clip([93,92,94]+tone[...,None],0.,255.).astype('u1'))


def steps(p):
    # Two broad treads on the axis of the middle opening. The paths
    # either side meet the tile pavement on grade.
    x = .452
    width = 6.27
    for front,rear,h in ((-25.925,-26.466,10.683),(-26.466,-30.133,10.786)):
        p.box([x,(front+rear)*.5],width,front-rear,h-.389,.389,
              (200,182,151),finish='concrete')
        p.box([x,front-.029],width,.058,h,.004,(133,105,78),finish='concrete')
        for a in (-1.8,0.,1.8):
            p.box([x+a,(front+rear)*.5],.009,front-rear,h,.002,
                  (128,112,91),finish='concrete')
    # Retaining edges stop short of the colonnade, leaving the side
    # openings clear. Each tube ends in a return, not a projecting stub.
    for sign in (-1,1):
        u = x+sign*3.064
        end = (u,-28.26)
        foot = (u,-25.609)
        points = [(u,11.571,-25.66),(u,11.664,-26.594),point(end,11.664)]
        p.tube(points[0],points[1],.028,iron,8,finish=bronze)
        p.tube(points[1],points[2],.028,iron,8,finish=bronze)
        for j,at in enumerate((foot,end)):
            height = 11.567 if j==0 else 11.664
            h = terrain()(at)+.035 if j==0 else 10.785
            p.pole(at,h-.039,height-h+.039,.026,iron,8,finish='iron')
            p.pole(at,h,.047,.069,iron,8,finish=bronze)
            if not j:
                p.tube(point(at,height),points[0],.028,iron,8,finish=bronze)


def terrace(p):
    ground = terrain()
    # Warm, fine aggregate against the charcoal paths in the grass.
    p.palette('walk',aggregate(),'court aggregate',.87)
    ground.pave(p,walk,.058,None,'walk',2.24)
    ground.skirt(p,walk,.058,.071,(87,80,76))
    ground.pave(p,forecourt,.061,(152,147,139))
    ground.skirt(p,forecourt,.061,.066,(124,112,98))
    p.palette('arcade',jointed([176,145,115],8,True),'arcade pavers')
    ground.pave(p,arcade,.098,None,'arcade',2.71)
    ground.skirt(p,arcade,.098,.105,(151,126,106))
    steps(p)
    p.palette('patio',jointed([178,169,154],3),'patio paving')
    for shape in (west,east):
        ground.pave(p,shape,.123,None,'patio',5.88)
        ground.skirt(p,shape,.123,.128,(133,118,101))
