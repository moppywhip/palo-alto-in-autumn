"""Fit the distant skyline south of Sheridan using the local survey.

Run from work/ with GIS and SURVEY configured as in geo/southscan.py.
Pass --world path/to/extended-world.json, --cache path/to/ept and
--fetch once if any public 3DEP level-ten files are missing. The game
reads only the fitted src/southHorizonPlan.js, never the source data.
"""
import argparse
import json
import math
from pathlib import Path
import re

import numpy as np
from scipy import ndimage
from scipy.spatial import cKDTree
import shapely as sh
from shapely.geometry import Point, LineString, Polygon, box
from shapely.ops import polygonize, unary_union, split
from shapely import affinity
from shapely.geometry.polygon import orient

from base import read
import fetch_points as fetch
from northstreets import parts, flat
from northtrees import kind as form, metres, species
from southscan import feet_bounds
from southstreets import reconnect, loose

# The southwest cut follows the last three legs of the Stanford boundary.
# The two screens are outside the walkable city. Park Plaza, Alma, the
# railway and the drive beside the bridge have their own foregrounds.
WEST = box(-1198,2929,-353,3150).union(box(-1198,2805,-953,2929))
EAST = box(-32,2720,452,2942)
PARK = box(-353,3033,-266,3150)
FILL = Polygon([(-32,2898),(-32,2942),(-78.64,2942)])
AREA = unary_union([WEST,PARK,EAST,FILL])
WINDOW = box(-1200,2802,-948,2932).union(box(-1200,2923,-293,3170)).union(box(-31,2714,453,2945))


def tiles(root, download):
    # Share existing EPT caches. A separate directory holds only the
    # extra tiles south of the city, beyond the ordinary survey extent.
    root.mkdir(exist_ok=True, parents=True)
    original, extra, old, estimate = fetch.original, fetch.extra, fetch.read_tile, fetch.estimate
    def load(name, folder):
        for path in (original,extra,root):
            if (path/name).exists():
                return path/name
        if not download:
            raise RuntimeError(f'Missing {name}. Use --fetch for the public 3DEP samples.')
        return old(name,folder)
    fetch.extra, fetch.read_tile, fetch.estimate = root, load, False
    try:
        keys = fetch.selected(area=WINDOW,max_level=10)
        return [load(key+'.laz','ept-data/') for key in sorted(keys)]
    finally:
        fetch.extra, fetch.read_tile, fetch.estimate = extra, old, estimate


class Returns:
    # Estimate grade from the nearest open ground, not the building
    # itself. Use a separate 1 m grid for peaks in private tree crowns.
    def __init__(self, root, download=False):
        import scan
        tileset = tiles(root, download)
        self.x = -1216
        self.z = 2702
        self.shape = (482,1693)
        raw = root/'southern-samples.npy'
        if not raw.exists():
            original = scan.ox,scan.oz,scan.h,scan.w
            try:
                scan.ox,scan.oz = self.x,self.z
                scan.h,scan.w = (u*scan.s for u in self.shape)
                cloud = np.concatenate([scan.load(file) for file in tileset])
                np.save(raw,cloud)
            finally:
                scan.ox,scan.oz,scan.h,scan.w = original
        cloud = np.load(raw)
        xy = self.xy = np.c_[cloud['x'],cloud['z']]
        pos = (xy-[self.x,self.z]).astype(int)
        x,z = np.clip(pos,0,np.asarray(self.shape[::-1])-1).T
        earth = cloud['kind']==2
        s = np.zeros(self.shape)
        n = np.zeros(self.shape)
        np.add.at(s,(z[earth],x[earth]),cloud['y'][earth])
        np.add.at(n,(z[earth],x[earth]),1)
        fill = ndimage.distance_transform_edt(n==0,return_distances=False,return_indices=True)
        grade = ndimage.gaussian_filter((s/np.maximum(n,1))[tuple(fill)],3.1)
        self.h = cloud['y']-grade[z,x]
        self.h[(self.h>48)|(self.h<0)] = 0
        self.top = np.zeros(self.shape,'f')
        np.maximum.at(self.top,(z,x),self.h)
        self.index = cKDTree(xy)

    def values(self, shape):
        x,z,X,Z = shape.bounds
        i = self.index.query_ball_point(((x+X)/2,(z+Z)/2),math.hypot(X-x,Z-z)/2+.01)
        return self.h[i][sh.contains_xy(shape,*self.xy[i].T)]

    def peaks(self):
        field = ndimage.gaussian_filter(self.top,.964)
        for z,x in np.argwhere((field>7.56)&(field==ndimage.maximum_filter(field,9))):
            yield x+self.x+.5,z+self.z+.5,field[z,x]


def west_road():
    # Join the eight interrupted road edges. The tangents resume either
    # side of the El Camino returns at Page Mill, Pepper and Olive.
    lines=[]
    for pts,r in read('RoadEdge',['GID'],feet_bounds(WEST)):
        if len(pts)>=2:
            lines.extend(h for h in parts(LineString(pts).intersection(WEST),'LineString') if h.length>.01)
    for radius,dot in ((.34,-1.01),(8.75,.566),(49,.985)):
        reconnect(lines,radius,dot)
    ends=loose(lines)
    def end(x,z):
        p=min(ends,key=lambda q:math.dist(q,(x,z)))
        if math.dist(p,(x,z))>.15:
            raise ValueError('RoadEdge endpoint moved by '+str(math.dist(p,(x,z))))
        return p
    lines.extend([
        LineString([end(-719.72,3030.98),(-726.08,2954.74),(-725.72,2950.63),
                    (-724.33,2947.82),(-721.68,2945.25),(-718.56,2944.03),end(-693.65,2941.69)]),
        LineString([end(-718.36,3046.93),(-711.79,3121.07),(-711.06,3122.61),end(-709.46,3123.67)]),
        LineString([end(-744.94,3118.96),(-743.65,3132.246),end(-741.85,3144.89)]),
        LineString([end(-1008.43,2969.02),(-987.116,2966.56),(-984.93,2965.38),end(-983.72,2963.19)])
    ])
    cells=polygonize(unary_union(lines+[WEST.boundary]))
    return next(p for p in cells if p.contains(Point(-741.91,2933.54)))


def east_road():
    # RoadEdge stops at the city survey boundary on this side. Continue
    # the TC_ROAD axes using the full widths at the Oregon approaches.
    widths={'Emerson Street':4.524,'Ramona Street':4.62,'Bryant Street':5.596,
            'South Court':4.602,'Waverley Street':5.39,'Colorado Avenue':5.75,
            'Marion Avenue':4.61}
    approaches=[]
    for pts,r in read('TC_ROAD',['ROADNAME'],feet_bounds(EAST.buffer(15))):
        if len(pts)>1 and r.ROADNAME in widths:
            line=LineString(pts)
            if line.distance(EAST)<9:
                approaches.append(line.buffer(widths[r.ROADNAME],quad_segs=4))
    return unary_union(approaches).intersection(EAST)


def grounds(data):
    # Subtract each existing strip, including the dogleg below Bryant
    # and the two ends of the walk along Colorado. Keep the topology
    # in double precision until the independent streaming tiles are cut.
    occupied=[]
    for kind,ring,*holes in data['s']:
        if max(ring[1::2])<2719.99:
            continue
        poly=Polygon(np.reshape(ring,(-1,2)),[np.reshape(p,(-1,2)) for p in holes])
        if poly.intersects(AREA):
            occupied.append(poly.buffer(0))
    site=sh.set_precision(AREA.difference(unary_union(occupied)),.001)
    boulevard=LineString([(-291.415,3033),(-286.505,3092.2),(-281.42,3150)])
    olive=Polygon([(-353,3092.412),(-285.62,3086.52),(-285.31,3097.913),(-353,3103.805)])
    road=sh.set_precision(unary_union([west_road(),east_road(),olive,
                   boulevard.buffer(6.125).intersection(PARK)]).simplify(.014),.001)
    walk=road.buffer(2.663,quad_segs=3).difference(road.buffer(1.303,quad_segs=3))
    walk=sh.set_precision(walk.difference(AREA.boundary.buffer(2.68)).simplify(.014),.001)
    walk=walk.intersection(site).difference(road)
    return site,road,walk



def outline(p,precision=2):
    return [round(float(v),precision) for v in flat(p,True)]


def rooflines(data, survey, site):
    # BuildingRoof includes minor garages and trellises. Prefer complete
    # major shells, then the larger outbuildings with clear lidar support.
    rows={}
    for pts,r in read('BuildingRoof',['GID'],feet_bounds(AREA)):
        if len(pts)<3:
            continue
        g=Polygon(pts).buffer(0)
        if g.is_empty or not g.intersects(AREA):
            continue
        rows[r.GID]=g if r.GID not in rows else rows[r.GID].symmetric_difference(g)
    known={b[0] for b in data['b']}
    # 65718 and the rail-facing wing of 59043 are detailed individually
    # with Park Plaza. The remaining west wing continues to Ash.
    known.add(65718)
    park=affinity.rotate(box(-354.486,2931.11,-321.52,2997.19),-.086,
                         origin=(-321.72,2931.26),use_radians=True)
    buildings=[]
    solids=[park]
    for gid,source in sorted(rows.items()):
        if gid in known:
            solids.append(source)
            continue
        if gid==59043:
            source=source.difference(park)
        if source.area<58 or source.intersection(site).area<43:
            continue
        if gid in (59065,42884):
            # The two towers stand on almost square plans. The second
            # polygon also covers a one-storey entry canopy at the west.
            solids.append(source)
            continue
        for piece in parts(source):
            if piece.area<57:
                continue
            g=piece
            if piece.bounds[0]<-953:
                g=piece.difference(box(-1250,2700,-953,2805.033))
            if piece.bounds[0]>-132 and piece.bounds[1]<2720:
                g=piece.intersection(box(-135,2720,485,2986))
            if g.area<51 or g.geom_type!='Polygon':
                continue
            values=survey.values(g.buffer(-.434))
            y=values[(values>2.24)&(values<32)]
            home=piece.centroid.x>-135
            if len(y)<max(18,len(values)*.126):
                # The 2020 returns predate several City roofs. Keep a
                # low mass over the newer footprint only for large sites.
                if g.area<121:
                    continue
                eave,rise=(3.15,1.196) if home else (6.786,0)
            else:
                # Limit upper returns from overhanging trees. Estimate a
                # hip or gable from the spread at detached homes only.
                q0,q1,q2,q3=np.quantile(y,[.11,.28,.52,.81])
                if home:
                    two=q1>5.129 and q0>4.36
                    eave=np.clip(q0-.218,5.21 if two else 2.571,6.458 if two else 3.728)
                    rise=np.clip(q3-eave+.27,.773,2.667) if q3-q1>.463 else 0
                else:
                    eave=np.clip(q2,2.361,17.119)
                    rise=0
            if gid==59043:
                eave=14.95
            # Shape has fewer tiny reveals in the distance but retains
            # all visible setbacks and the open courtyards.
            g=orient(g.simplify(.738 if home else .483),-1)
            if g.area<57:
                continue
            solids.append(g)
            contours=[outline(g.exterior)]+[outline(h) for h in g.interiors if Polygon(h).area>3]
            ridge=[]
            if rise>0:
                # Split the whole footprint on its principal axis.
                rect=np.array(g.minimum_rotated_rectangle.exterior.coords)
                edges=np.diff(rect,axis=0)
                lengths=np.linalg.norm(edges,axis=1)
                u=edges[lengths.argmax()]/lengths.max()
                c=np.mean(rect[:-1],axis=0)
                axis=LineString([c-u*140,c+u*140])
                planes=list(parts(split(g,axis)))
                if len(planes)>1 and min(p.area for p in planes)>1.335:
                    ridge=[round(float(x),4) for x in (*c,*u,lengths.min()/2)]
                    contours=[outline(orient(p,-1).exterior)for p in planes]
                else:
                    rise=0
            buildings.append([gid,round(float(eave),2),round(float(rise),2),ridge,contours])
    return buildings,unary_union(solids)


def crowns(data,survey,site,road,walk,solids):
    # Retain city inventory trees first. Then fit larger private crowns
    # to above-grade peaks in the same normalized point cloud.
    existing=[[x,z,r] for x,z,_,h,r,*tail in data['t'] if z>2686 and x<480]
    area=site.difference(unary_union([solids.buffer(1.081),road.buffer(.291),walk.buffer(.117)]))
    sh.prepare(area)
    candidates=[]
    for pts,r in read('TreeData',species,feet_bounds(AREA)):
        x,z=pts[0]
        if not r.ACTIVE or not r.HEIGHTCODE or not r.SPECIES or not sh.contains_xy(area,x,z):
            continue
        sp=r.SPECIES.strip()
        if not sp or re.search('dead|stump|vacan|remove|obsolete|planting',sp,re.I):
            continue
        kind=form(sp)
        y=survey.values(Point(x,z).buffer(2.024))
        height=metres(r.HEIGHTCODE)
        measured=np.quantile(y,.93) if len(y) else height
        h=min(34.44,max(height*.8,min(measured,height*1.352)))
        if h<4.5:
            continue
        w=max(1.923,min(9.664,max(metres(r.CANOPYWIDT)/2,h*(.152 if kind==4 else .246))))
        diameter=min(1.314,max(.183,metres(r.DIAMETERBR)/12))
        candidates.append((1,h,x,z,w,diameter,kind))
    for x,z,peak in survey.peaks():
        if not sh.contains_xy(area,x,z) or not 9.25<peak<35.641:
            continue
        # Use crown spread in the local height field to distinguish
        # upright trees from broad ones. Species away from the street
        # are approximations. Distant palms are inventory records only.
        i,j=int(x-survey.x),int(z-survey.z)
        h=min(33.6,float(peak)*1.071)
        values=survey.top[j-6:j+7,i-6:i+7]
        width=max(2.391,math.sqrt(float((values>h*.623).sum())/math.pi))
        narrow=width<h*.23 and h>14.39
        s=int(abs(x*17.63+z*3.31))%10
        kind=(4 if narrow else (3,2,0,3,11,1,12,3,2,5)[s])
        w=min(width*1.168,h*(.177 if narrow else .447))
        candidates.append((0,h,x,z,w,min(.859,h*.033),kind))
    trees=[]
    for street,h,x,z,w,bole,kind in sorted(candidates,reverse=True):
        if any((x-X)**2+(z-Z)**2<max(4.437,(w+R)*(.691 if street else .924))**2
               for X,Z,R in existing):
            continue
        if not street and solids.distance(Point(x,z))<w*.478:
            continue
        trees.append([round(float(x),2),round(float(z),2),kind,round(float(h),2),
                      round(float(w),2),round(float(bole),2)])
        existing.append([x,z,w])
    return trees


def tiles_for_render(terrain,drive,walk):
    # Make exactly one cut per streaming patch before separating the
    # materials. A miter crossing the tile limit must have the same
    # endpoint in the walk as in the surrounding lawn.
    x,z,X,Z=terrain.bounds
    surfaces=[]
    for i in range(math.floor(x/64)*64,math.ceil(X),64):
        for j in range(math.floor(z/64)*64,math.ceil(Z),64):
            cell=sh.set_precision(box(i,j,i+64,j+64),.001)
            if not terrain.intersects(cell):
                continue
            footprint=terrain.intersection(cell)
            asphalt=footprint.intersection(drive)
            green=footprint.difference(asphalt)
            pavement=green.intersection(walk)
            for k,area in enumerate((green.difference(pavement),asphalt,pavement)):
                for poly in parts(area):
                    if poly.area<.00001:
                        continue
                    p=orient(poly,-1)
                    loops=[outline(p.exterior,3)]+[outline(c,3)for c in p.interiors]
                    surfaces.append([k,*loops])
    return surfaces


def generate(data, root, download=False):
    sample=Returns(root,download)
    site,road,walk=grounds(data)
    buildings,solids=rooflines(data,sample,site)
    trees=crowns(data,sample,site,road,walk,solids)
    # Support complete survey footprints that run beyond our last
    # block. Do not cut the square towers in half at the distant edge.
    outer=unary_union([box(-1290,2805,-1198,3220),box(-1198,3150,-266,3220),
                       box(-32,2942,505,3015),box(452,2720,505,2942)])
    base=solids.buffer(1.772,quad_segs=2,join_style=2).intersection(outer)
    site=site.union(sh.set_precision(base.simplify(.167),.001))
    surfaces=tiles_for_render(site,road,walk)
    return {'surfaces':surfaces,'buildings':buildings,'trees':trees}


if __name__=='__main__':
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument('--world',type=Path,required=True)
    ap.add_argument('--cache',type=Path,default=Path('build/probes/southHorizon'))
    ap.add_argument('--output',type=Path,default=Path('src/southHorizonPlan.js'))
    ap.add_argument('--fetch',action='store_true')
    args=ap.parse_args()
    plan=generate(json.loads(args.world.read_text()),args.cache,args.fetch)
    with args.output.open('w') as file:
        print('// Southern survey. Refit with geo/southhorizon.py.',file=file)
        for key,data in plan.items():
            print(key,len(data))
            print('export const '+key+'=[',file=file)
            for row in data:
                print(' '+json.dumps(row,separators=(',',':'))+',',file=file)
            print(']',file=file)
