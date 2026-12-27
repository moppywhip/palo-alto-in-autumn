"""Fit the street surfaces around the sloping paving shared with the game.
Input is the complete world after geo/north.py. Only the layers touched by
the two train underpasses and the former plain path need to be split.
"""
from pathlib import Path
import argparse,json,subprocess
import shapely as sh
from shapely.geometry import Polygon,LineString,Point,box
from shapely.geometry.polygon import orient

def area(loop):
    return Polygon(list(zip(loop[0::2],loop[1::2]))).buffer(0)
def coords(ring):
    return [round(v,4) for p in list(ring.coords)[:-1] for v in p]
def split(poly,k):
    if poly.is_empty:return
    if poly.geom_type!='Polygon':
        for p in getattr(poly,'geoms',[]):yield from split(p,k)
        return
    poly=orient(poly,-1)
    if poly.area>.001:
        yield [k,coords(poly.exterior)]+[coords(r) for r in poly.interiors if Polygon(r).area>.001]
def plans():
    run="""import {alongTrack} from './src/trackWalk.js'
import './src/homerBeds.js'
import './src/stationPlan.js'
import './src/depotPlan.js'
import './src/stationCircle.js'
import './src/palmDrive.js'
import {northboundArc} from './src/almaBridge.js'
import {trackX} from './src/track.js'
import {quad} from './geo/quad.js'
import {circle} from './geo/circle.js'
import {pathCuts,paving} from './src/pathPaving.js'
console.log(JSON.stringify([alongTrack,pathCuts,paving.filter(q=>q.weight>0&&q.weight<21).map(q=>q.loop),[...quad.s,...circle.s],[...quad.k,...circle.k],paving.filter(q=>q.circle).map(q=>q.loop),paving.filter(q=>q.skin===1&&q.x>-207&&q.z<100).map(q=>q.loop),Array.from({length:1436},(_,z)=>trackX(z,1))]))"""
    return json.loads(subprocess.check_output(['node','--input-type=module','-e',run]))
def join(rows):
    # Inset the perimeter four millimetres beneath the rim. Never rely
    # on equality between a survey edge and a rounded city coordinate.
    return sh.union_all([area(r) for r in rows],grid_size=.00001).buffer(.003,join_style=2).buffer(-.007,join_style=2).simplify(.001)
def build(d,heights):
    center,cuts,allwalk,extra,curbs,loop,asphalt,track=plans()
    d['pathBase']={k:len(d[k]) for k in ['s','k']}
    alma=join(asphalt)
    # The roadway crosses much closer to the railway than the former
    # straight approach. The old deck is an open cut between the loops.
    subway=box(-188.61,-10.56,-163.0299,10.56)
    road=box(-183.0,-99,-165.55,93)
    old=sh.union_all([road,subway])
    bedding=road.difference(subway).difference(alma)
    curbcut=sh.union_all([box(-181,-99,-179,93),box(-166,-10.57,-163,10.57),box(-344,-11,-303,13)])
    # Replace the earlier straight continuation, the original path
    # through the gate, and the flat intersection below the bridge.
    replaced=sh.union_all([box(-770,-.78,-303,27.984),
              box(-485,-2.74,-341.99,64.14),
              LineString([(-458,42),(-728,156)]).buffer(12.61,cap_style=2)])
    hole=join(cuts)
    bedding=bedding.difference(hole)
    western=hole.intersection(box(-772,-159,-303,184))
    curbcut=sh.union_all([curbcut,replaced,western.buffer(.24)])
    lines={}
    for i,r in enumerate(d['k']+curbs):
        if max(r[1::2])<-159 or min(r[1::2])>184 or min(r[::2])>-163 or max(r[::2])<-772:continue
        a=LineString(list(zip(r[::2],r[1::2])))
        if not a.intersects(curbcut):continue
        pieces=sh.get_parts(a.difference(curbcut))
        lines[i]=[[round(val,4)for p in b.coords for val in p] for b in pieces if b.length>.02]
    d['pathKerbs']=lines
    circle=join(loop)
    medial=LineString(center)
    paths=join(allwalk)
    reserve=paths.union(alma).union(circle).union(western).buffer(.4)
    # The new beds and banks preserve the mature oaks and cedars.
    reserve=reserve.difference(box(-199.5,-89.75,-188.21,-55.8))
    for x,z in [(-474.618,36.643),(-465.851,56.993)]:
        # Keep the cross-passages open as far as the outside of each
        # arch, without clearing away the hedges behind the stonework.
        reserve=reserve.union(LineString([(x-2.412,z-5.701),(x+2.412,z+5.701)]).buffer(1.862))
    sh.prepare(reserve)
    # The older city has a straight sidewalk alongside the tracks, plus
    # the OSM cycleways rendered as level paving on top of the railway.
    earlier=sh.union_all([box(-206.2,75,-201.9,1379),box(-229.77,377,-182.99,458),
          box(-230.8,324,-220.8,380),medial.buffer(2.15)])
    walking=hole.union(earlier)
    # Use overrides keyed before survey installation. Renumbering
    # city.s would invalidate the existing curb, circle and quad edits.
    out={}
    for i,s in enumerate(d['s']+extra):
        k=s[0]
        outer=s[1]
        if min(outer[::2])> -163 or max(outer[::2])< -778 or min(outer[1::2])>1405 or max(outer[1::2])< -158:
            continue
        cut=walking if k==2 else hole
        if min(outer[1::2])<94 and max(outer[1::2])>-100 and max(outer[::2])>-205.109:
            cut=sh.union_all([cut,old,alma])
        elif k==1 and min(outer[::2])> -303:continue
        if min(outer[::2])< -231 and min(outer[1::2])<66 and max(outer[1::2])>-29:
            cut=sh.union_all([cut,circle])
        if min(outer[::2])<-303 and min(outer[1::2])<185 and max(outer[1::2])>-40:cut=cut.union(replaced)
        poly=Polygon([p for p in zip(outer[::2],outer[1::2])],[list(zip(r[::2],r[1::2]))for r in s[2:]])
        if not poly.intersects(cut):
            continue
        if str(i) in d['cutwalk']:
            print('Paving on a driveway',i)
            continue
        out[i]=list(split(poly.buffer(0).difference(cut),k))
    # Fresh ground between the new turn and the lip of the trench.
    index=next(i for i in out if i<len(d['s']) and d['s'][i][0]==1 and min(d['s'][i][1][::2])==-180.45)
    out[index].extend(split(bedding,0))
    out[index].extend(split(replaced.difference(hole.union(circle)),0))
    print('Ground edits',len(out),'cut',round(hole.area,2))
    d['pathGrades']=out
    kept=[]
    for r in d['t']:
        x,z=r[:2]
        if -772<x<-165 and -158<z<1405:
            if reserve.intersects(Point(x,z)) or -223<x<-182 and 388<z<455:continue
        kept.append(r)
    print('Reserved tree sites',len(d['t'])-len(kept))
    # Refit the large crowns behind the northbound waiting shelter.
    # The survey identifies deodars. Give them the spreading conifer
    # form instead of the eucalyptus selected by height alone.
    for tree in kept:
        if -196<tree[0]<-192 and -79<tree[1]<-65 and tree[6]!=1:
            tree[8][0]=12
            tree[8][1:3]=[-81,-47]
        elif -193<tree[0]<-190 and -60<tree[1]<-57 and tree[6]!=1:
            tree[8][0]=3
    kept += [[-195.317,-83.452,3,19.32,7.64,.725,3,0,[12,-112,-56,73,-42,94,-198]],
             [-196.087,-71.451,3,24.57,8.15,.853,3,0,[12,-105,-53,-18,48,-57,-91]]]
    d['t']=kept
    s=d['shrub']
    new=[]
    for i in range(0,len(s),3):
        x,z,v=s[i:i+3]
        if -6176<x<-1320 and -1264<z<11240 and (reserve.intersects(Point(x/8,z/8)) or -223*8<x<-182*8 and 388*8<z<455*8):continue
        new.extend((x,z,v))
    d['shrub']=new
    print('Shrub cores cleared',(len(s)-len(new))//3)
    if heights:
        import trailtrees
        trailtrees.add(d,heights,center,paths,track)
    d['bikeway']=1
if __name__=='__main__':
    arg=argparse.ArgumentParser(description=__doc__)
    arg.add_argument('--base',type=Path,required=True)
    arg.add_argument('--output',type=Path,default=Path('geo/world.json'))
    arg.add_argument('--heights',type=Path,help='3DEP canopy grid from geo/scan.py')
    args=arg.parse_args()
    d=json.loads(args.base.read_text())
    if d.get('bikeway'):arg.error('Pass the uncut world as --base')
    build(d,args.heights)
    tmp=args.output.with_suffix('.part')
    tmp.write_text(json.dumps(d,separators=(',',':'),ensure_ascii=False,allow_nan=False))
    tmp.replace(args.output)
