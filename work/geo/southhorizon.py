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
        for z,x in np.argwhere((field>6.12)&(field==ndimage.maximum_filter(field,9))):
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
            home=piece.centroid.x>-135 or gid in {
                43201,43203,43218,43219,43228,43259,43260,43261,43262,
                43265,43284,65459,65460,65462,65463,65468,65470,66510}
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
        in_view=-987<x<-362 and 2929<z
        if not sh.contains_xy(area,x,z) or not (6.127 if in_view else 9.25)<peak<35.641:
            continue
        # Use crown spread in the local height field to distinguish
        # upright trees from broad ones. Species away from the street
        # are approximations. Distant palms are inventory records only.
        i,j=int(x-survey.x),int(z-survey.z)
        h=min(33.6,float(peak)*1.071)
        values=survey.top[j-6:j+7,i-6:i+7]
        width=max(2.391,math.sqrt(float((values>h*.623).sum())/math.pi))
        narrow=width<h*(.157 if in_view else .23) and h>14.39
        s=int(abs(x*17.63+z*3.31))%10
        kind=(4 if narrow else (3,2,0,3,11,1,12,3,2,5)[s])
        w=min(width*(1.346 if in_view else 1.168),h*(.198 if narrow else .447))
        candidates.append((0,h,x,z,w,min(.859,h*.033),kind))
    trees=[]
    for street,h,x,z,w,bole,kind in sorted(candidates,reverse=True):
        clearance=.691 if street else .721 if -987<x<-362 and 2929<z else .924
        if any((x-X)**2+(z-Z)**2<max(4.437,(w+R)*clearance)**2
               for X,Z,R in existing):
            continue
        if not street and solids.distance(Point(x,z))<w*.478:
            continue
        trees.append([round(float(x),2),round(float(z),2),kind,round(float(h),2),
                      round(float(w),2),round(float(bole),2)])
        existing.append([x,z,w])
    return trees


def square_drives(site,road,walk,solids,trees):
    # OSM 1049230737 and 1049230739. The 2025 county aerial shows the
    # drive ends set back a little from the older lot polygons. Keep
    # the central north wedge and the outer planted dividers intact.
    west=Polygon([(-978,2969.8),(-838,2968.1),(-838,2981.1),(-845.6,2982.1),
        (-842.6,3021.3),(-841.03,3026.4),(-834.617,3031.9),(-826.71,3028.35),
        (-831.1,3036.3),(-837.6,3036.7),(-981.2,3048.8),(-986.1,3043.7),
        (-985.61,3021.33),(-982.18,2986.37),(-978.32,2985.5)])
    east=Polygon([(-827.2,2967.9),(-782,2967.1),(-769.81,2992),(-765.2,2992.1),
        (-760.87,3006.1),(-765.69,3009.35),(-765.91,3012.1),(-759,3013.27),
        (-757.25,3040.43),(-761.24,3041.06),(-759.58,3059.26),(-754.16,3059.33),
        (-752.6,3104.71),(-757.31,3105.75),(-757.31,3120.57),(-824.6,3126.17),
        (-834,3032.84),(-837.93,3021.03),(-835.7,2999.8),(-822.1,3000.86),
        (-819.7,2985.7),(-820.3,2980.32),(-828,2980.42)])
    # Keep the entrances, including the one curving in at Olive.
    aprons=[west,east,LineString([(-831,3030),(-831,3077),(-828,3119),
        (-837,3137),(-849,3146),(-975,3157)]).buffer(3.51,quad_segs=3),
        LineString([(-837,3137),(-808,3133),(-750,3127)]).buffer(7.79,quad_segs=3),
        LineString([(-895,3037),(-892,3085),(-889,3115),(-906,3116)]).buffer(3.24,quad_segs=3),
        Polygon([(-721,2944),(-703,2943),(-675,2936),(-669,2940),
                 (-668,2998),(-689,3019),(-702,3013),(-717,3003)]),
        Polygon([(-714,3005),(-676,2999),(-659.7,3008),(-658,3027.64),(-717,3036)]),
        Polygon([(-712.68,3043.7),(-672.7,3035),(-668,3109.13),(-706.9,3119.76)]),
        Polygon([(-577,2933),(-555,2931.75),(-551.03,2973),(-561,2983.2),(-577,2977)]),
        Polygon([(-661,2945),(-638,2941),(-636,2974),(-650,2976),(-659,2962)])]
    islands=[]
    # Return each centre island at the surveyed angle of its pair of
    # rows. Continuation around the trunk is left as permeable ground.
    def divider(x,z,a,w,d):
        u,v=math.cos(a),math.sin(a)
        islands.append(Polygon([(x+u*t-v*s,z+v*t+u*s)for t,s in
                   [(-w,-d),(w,-d),(w,d),(-w,d)]]))
    divider(-790.67,2978.85,-.072,12.571,6.578)
    divider(-814.12,2988.35,-.077,4.82,8.74)
    for i in range(6):
        x,z=-821.57+1.716*i,3009.64+19.437*i
        a=-.086
        u,v=math.cos(a),math.sin(a)
        divider(x+24.8*u,z+24.8*v,a,24.71,.958 if i in (1,2,3) else .442)
        for j in ([0,27,48]if i in (0,2,4,5)else[0,48]):
            divider(x+j*u,z+j*v,a,1.014,5.417)
    for i in range(6):
        x,z=-964.63+20.516*i,2985.01-i*.926
        divider(x+1.75,z+18.679,1.486,18.63,.762 if i in (1,4)else .393)
        divider(x,z,1.486,1.681,5.192)
        divider(x+3.5,z+39.27,1.486,1.617,5.191)
    divider(-939.91,3025.49,-.086,7.41,5.658)
    for x,z,k,h,w,*_ in trees:
        if -1000<x<-535 and z>2952:
            islands.append(Point(x,z).buffer(min(3.653,max(1.204,.544*w)),quad_segs=2))
    clear=unary_union([*islands,road.buffer(.247,quad_segs=2),
                       walk.buffer(.216,quad_segs=2),solids.buffer(.64,quad_segs=1)])
    lots=unary_union(aprons).intersection(site).difference(clear)
    # Keep fitting errors from creating little slivers beside the walks.
    lots=unary_union([p for p in parts(lots)if p.area>12])
    return sh.set_precision(lots.simplify(.081),.001)


def spaces(lots):
    # Slot marks are clipped to the two banks independently. Do not
    # place a vehicle if even a corner would touch one of the islands.
    result=[]
    enabled=lots.buffer(-.124)
    sh.prepare(enabled)
    def bank(x,z,a,n,side,pattern,offset=1.19):
        u,v=math.cos(a),math.sin(a)
        for i in range(n):
            U=x+(offset+i*2.61)*u-3.414*side*v
            V=z+(offset+i*2.61)*v+3.414*side*u
            def at(r,s):
                return [U+u*r-s*v,V+v*r+s*u]
            stripe=LineString([at(.0,-2.254),at(.0,2.254)])
            park=Polygon([at(r,s)for r,s in
             [(.218,-2.386),(2.387,-2.386),(2.387,2.386),(.218,2.386)]])
            valid=enabled.contains(stripe)
            vehicle=i in pattern and enabled.contains(park)
            if valid or vehicle:
                result.append([round(U,3),round(V,3),round(a,5),int(valid)+2*int(vehicle)])
    for k in range(6):
        for side in [-1,1]:
            bank(-821.57+1.716*k,3009.64+19.437*k,-.086,18,side,
                 ([0,1]if k in (2,4,5)else[]) + ([4,7]if k%3==1 else[]))
            bank(-964.63+20.516*k,2985.01-.926*k,1.486,14,side,
                 ([0,1,3,5,6,8,10,11,12] if k<2 else [1,4,5,9,10]if k<4 else [4,8]))
    bank(-973.31,2969.114,-.009,47,1,[2,4,5,11,17,18,20,34,37,43],.121)
    return result



def tiles_for_render(terrain,drive,walk,lots):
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
            plot=green.difference(pavement)
            parking=plot.intersection(lots)
            for k,area in ((0,plot.difference(parking)),(1,asphalt),(2,pavement),(6,parking)):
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
    lots=square_drives(site,road,walk,solids,trees)
    surfaces=tiles_for_render(site,road,walk,lots)
    return {'surfaces':surfaces,'buildings':buildings,'trees':trees,'stalls':spaces(lots)}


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
