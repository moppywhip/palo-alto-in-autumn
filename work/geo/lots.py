"""Relate the public building outlines to street frontages and architectural
periods. Only the profile, period and local dimensions go to the game. The
garden paths and vehicle entrances are inferred, not cadastral features."""
from base import *
import re
import shapely as sh
from shapely.ops import nearest_points
from shapely.geometry import LineString
from math import hypot,atan2,cos,sin
import time

def register():
    source=survey/'residential'/'professorville.txt'
    lines=source.read_text().splitlines()
    entries={}
    for i,line in enumerate(lines):
        m=re.match(r'^ *(120-\d+-\d+) +.*? +(1[89]\d\d|20\d\d) +(.+?) +(?:Profess|N/A|Not applic)',line)
        if not m:continue
        key,date,title=m.groups()
        if title.endswith('/'):title+=lines[i+1][m.start(3):m.start(3)+19].strip()
        if 'Shingle' in title:style='shingle'
        elif 'Queen Anne' in title:style='queen'
        elif title.startswith('Prairie'):style='prairie'
        elif 'Craftsman' in title:style='craft'
        elif title.startswith(('Tudor','French')):style='tudor'
        elif title.startswith(('Mission','Spanish')):style='mission'
        elif title.startswith(('Modern','Contemporary')):style='modern'
        elif title.startswith('Ranch'):style='ranch'
        elif 'Classical' in title:style='classic'
        elif title.startswith('Colonial'):style='colonial'
        elif title.startswith('Neo'):style='new'
        else:style='early'
        if key not in entries or int(date)<entries[key][0]:entries[key]=(int(date),style)
    return entries

def roadname(s):
    if not s:return ''
    a=s.lower().split()
    return ' '.join(a[:-1]) if len(a)>1 else a[0]

def center(p,i):
    A=p[i]
    B=p[(i+1)%len(p)]
    dx,dz=B-A
    w=hypot(dx,dz) or .001
    return (A+B)*.5,w,np.array([-dz/w,dx/w])

def dimensions(row,geom,property,roads,roadtree,spans,buildings,cache,gardens,cuts):
    id,kind,h,rise,points,old,old_d,faces,tag=row[:9]
    p=np.reshape(points,(-1,2))
    street,year,style,lot=property
    centerpt=geom.centroid
    ways=roadtree.query(centerpt.buffer(49.5))
    options=[]
    for i in set(range(len(p))):
        x,w,n=center(p,i)
        if w<1.94:continue
        P=Point(x)
        for j in ways:
            rd=roads[j]
            path=spans[j]
            target=path.interpolate(path.project(P))
            v=np.array(target.coords[0])-x
            d=hypot(*v)
            if d<rd[1] or d>44:continue
            c=n[0]*v[0]/d+n[1]*v[1]/d
            if c<.908:continue
            line=LineString([x+n*.21,x+n*(d-rd[1])])
            if cuts.intersects(line) or geom.intersects(line):continue
            if any(buildings[k][0]!=id for k in cache.query(line.buffer(.61,cap_style=2),predicate='intersects')):continue
            aligned=(street and street==roadname(rd[0]))
            ds=(d-rd[1])/max(.97,c)
            front=ds-rd[2]-rd[3]
            if front<-1.82 and not aligned:continue
            score=min(9.5,w)*1.25+10*c-.39*ds+(25 if aligned else 0)+(.69 if old==i else 0)
            if w<3.2:score-=4.72
            if front<1:score-=2.16
            if lot is not None and front>2.4:
                along=lot.intersection(LineString([x,x+n*max(1,front-1.047)]))
                if along.length<front-2.174:score-=21
            options.append((score,i,j,ds,front))
    if not options:return None
    _,i,j,ds,front=max(options)
    if ds>30.5 or front<-.92:return None
    x,w,n=center(p,i)
    right=np.array([n[1],-n[0]])
    def coord(u,v):return x+u*right+v*n
    outx,outz=coord(0,ds)
    main=roads[j]
    # Street-facing garden dimensions measured perpendicular and parallel
    # to the chosen entrance. Trim beds against flanking buildings on corner
    # parcels. Avoid projecting a rectangular lawn across an angled street.
    span=min(1.25,front*.32)
    left=-w*.5;end=w*.5
    if lot and front>1.26:
        limits=[]
        for v in [span,front*.56,max(span,front-1.01)]:
            seg=LineString([coord(-24,v),coord(24,v)])
            inter=lot.intersection(seg)
            cross=Point(coord(0,v))
            parts=inter.geoms if hasattr(inter,'geoms') else [inter]
            for part in parts:
                if not part.is_empty and part.distance(cross)<.16 and part.length>=1.37:
                    ts=[(u-x[0])*right[0]+(t-x[1])*right[1] for u,t in part.coords]
                    limits.append([min(ts),max(ts)])
        if limits:
            left=max(-15.5,max(t[0]for t in limits))
            end=min(15.5,min(t[1]for t in limits))
    # Clip the side dimensions to other houses on the lot.
    for s in [-1,1]:
        line=LineString([coord(0,max(.49,front*.71)),coord(s*20,max(.49,front*.71))])
        for k in cache.query(line,predicate='intersects'):
            if buildings[k][0]==id:continue
            other=cache.geometries[k]
            reach=Point(line.coords[0]).distance(line.intersection(other))
            if s<0:left=max(left,-reach)
            else:end=min(end,reach)
    # Find a straight, unobstructed car-width lane down a side of the lot.
    # Numbers are offsets from the centre line of the entry path.
    turn=None
    if front>2.12 and front<22.7 and lot and end-left>7.15:
        treeCenters=gardens.query(Point(coord(0,ds)).buffer(22))
        carspace=[]
        for side in [-1,1]:
            edge=-left if side<0 else end
            if edge<3.98:continue
            dev=1.72
            u=(edge-dev)*side
            if abs(u)<2.39:continue
            longest=max(7,min(37,lot.area/max(8,end-left)-front+1))
            start=coord(u,ds-.31)
            inward=LineString([start,coord(u,-longest)])
            cut=lot.intersection(inward)
            if cut.length<front+.3:continue
            space=inward.buffer(1.345,cap_style=2)
            occupied=cache.query(space,predicate='intersects')
            length=longest
            garage=False
            for k in occupied:
                cross=cache.geometries[k].intersection(space)
                if cross.is_empty:continue
                pts=sh.get_coordinates(cross)
                depth=-np.einsum('ij,j->i',pts-x,n).max()
                if depth<length:
                    length=depth
                    garage=buildings[k][1]==5
            if length<-1.68 or length+front<5.28:continue
            # Trees in the parkway are permanent, do not grow a driveway
            # across them. The curb remains continuous in the walking mesh.
            if any(inward.distance(gardens.geometries[k])<1.736 for k in treeCenters):continue
            reach=min(length,24.65 if garage else 10.14)
            score=(9 if garage else 0)+min(12,reach)+.1*edge
            if reach<1 and abs(u)<w*.47:continue
            carspace.append((score,u,reach))
        if carspace:
            _,u,v=max(carspace)
            turn=[round(float(u),2),round(float(v),2)]
    if left>-.93 or end<.93:left,end=-w/2,w/2
    return i,round(float(ds),2),[round(float(max(0,front)),2),round(float(left),2),round(float(end),2),turn]

def bake():
    start=time.time()
    original=get('world')
    # Alternate outlines fully inside taller structures, plus a duplicate
    # Middlefield footprint. A second house here creates phantom porch walls.
    original['b']=[b for b in original['b'] if b[0] not in {50621,56034,64623,51064}]
    buildings=original['b']
    cuts=sh.from_wkb(Path('geo/shapes.wkb').read_bytes()).geoms[5]
    sh.prepare(cuts)
    regs=register();pars=[];used=set()
    with city_layer(survey/'residential'/'parcels.zip') as r:
        for sr in r.iterShapeRecords(fields=['APN','STREET','YEARBUILT'],bbox=[6076100,1981000,6088100,1993400]):
            key=sr.record.APN
            if not key or key in used:continue
            poly=Polygon([p(*pt) for pt in sr.shape.points]).buffer(0)
            if poly.is_empty or poly.area<14:continue
            yr,st=regs.get(key,(sr.record.YEARBUILT or 0,''))
            used.add(key)
            pars.append((roadname(sr.record.STREET),yr,st,poly))
    pTree=STRtree([p[3] for p in pars])
    roads=[r for r in original['r'] if r[4]!=4]
    spans=[LineString(list(zip(r[-1][::2],r[-1][1::2]))) for r in roads]
    roadtree=STRtree(spans)
    geoms=[Polygon(np.reshape(b[4],(-1,2))).buffer(0) for b in buildings]
    cache=STRtree(geoms)
    gardens=STRtree([Point(t[:2]) for t in original['t']])
    settings={};groups=defaultdict(list)
    for idx,b in enumerate(buildings):
        if b[1] not in [0,1]:continue
        poly=geoms[idx]
        candidates=[(poly.intersection(pars[j][3]).area,j) for j in pTree.query(poly,predicate='intersects')]
        if not candidates:continue
        cover,j=max(candidates)
        if cover<.44*poly.area:continue
        groups[j].append((cover,idx));settings[idx]=j
    sites={}
    prof=Counter();changes=Counter();ages=Counter()
    for j,properties in groups.items():
        _,primary=max(properties)
        street,year,style,lot=pars[j]
        for count,idx in properties:
            b=buildings[idx]
            isMain=primary==idx
            date=year if isMain and 1840<year<=2026 else 0
            era=1 if 0<date<=1900 else 2 if 1900<date<1919 else 3 if 1919<=date<=1939 else 4 if 1940<=date<=1959 else 5 if 1960<=date<=1987 else 6 if date else 0
            ages[era]+=1
            typ=style if isMain else ''
            if typ:prof[typ]+=1
            d=None
            if isMain and b[0] not in (50677,50636,50678,67629,50561,50679,50605) and not b[8] and b[0]>1050:
                d=dimensions(b,geoms[idx],pars[j],roads,roadtree,spans,buildings,cache,gardens,cuts)
            plan=None
            if d:
                new,ds,plan=d
                changes['plots']+=1
                if 74<lot.area<2000 and lot.geom_type=='Polygon':sites[b[0]]=list(lot.simplify(.14).exterior.coords)
                if plan[-1]:changes['drives']+=1
                if new!=b[5]:
                    n=len(b[4])//2
                    poly=np.reshape(b[4],(-1,2))
                    a=center(poly,b[5])[2];f=center(poly,new)[2]
                    changes['changed street' if np.dot(a,f)<.51 else 'changed edge']+=1
                b[5]=new;b[6]=ds
                if new not in b[7]:b[7].append(new)
            if len(b)<11:b.append(None)
            b[11:]=[[typ,era,plan]]
    print('Parcels',len(groups),'eras',ages,'entries',changes)
    print(len(regs),'guide records',sum(prof.values()),prof)
    print('Seconds',round(time.time()-start,2))
    save('sites',sites)
    save('world',original)
if __name__=='__main__':bake()
