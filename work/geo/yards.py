"""Street gardens and clipped property boundaries.

Public lot dimensions limit the inferred landscape. Use the heights of the
small canopy peaks to restore trees absent from the street tree inventory.
"""
from base import *
from math import cos,sin,hypot,atan2,pi
from scipy import ndimage as ndi
import shapely as sh
import subprocess,time

def xy(pts):
    return [round(float(v),2) for q in pts for v in q]

class Garden:
    def __init__(self,rec,lot,info):
        self.b=rec
        self.id=rec[0]
        self.lot=Polygon(lot).buffer(0)
        self.r=Random(self.id*49281)
        x,z,a,w,dx,px,pw,pd,depth,ds,drive,top=info
        self.x=x;self.z=z;self.c=cos(a);self.s=sin(a)
        self.dx=dx;self.px=px;self.pw=pw;self.pd=pd
        self.depth=depth;self.ds=ds;self.drive=drive
        # All dimensions use the same entry as the rendered front door.
        self.start=min(depth*.72,pd+.295*max(1,round((top-.139)/.16)))
        self.width=self.r.choice([1.146,1.233,1.287,1.38,1.53,1.623])
        self.foot=self.walk()
        self.lane=None
        if drive:
            u,v=drive
            self.lane=LineString([self.point(u,ds-.194),self.point(u,-v+.045)])
        self.stop=self.rectangle(px,pd*.5,max(pw,1.66),pd+.32)
    def point(self,u,v):
        return (self.x+u*self.c-v*self.s,self.z+u*self.s+v*self.c)
    def local(self,pos):
        x=pos[0]-self.x;z=pos[1]-self.z
        return (x*self.c+z*self.s,z*self.c-x*self.s)
    def rectangle(self,x,z,w,d):
        return Polygon([self.point(x+w*u,z+d*v) for u,v in ((-.5,-.5),(.5,-.5),(.5,.5),(-.5,.5))])
    def walk(self):
        x=self.dx;d=self.depth
        direction=1 if x<0 else -1
        if self.drive:direction=1 if self.drive[0]>x else -1
        path=[self.point(x,.086)]
        gap=d-self.start
        if gap>2.82 and self.r.random()<.493:
            path.append(self.point(x,self.start+.1))
            shift=direction*min(2.47,self.r.uniform(.131,.395)*gap)
            for i in range(1,9):
                t=i/8
                s=3*t*t-2*t*t*t
                path.append(self.point(x+shift*s,self.start+.1+(gap+.135)*t))
            if self.lot.buffer(.685).covers(LineString(path)):return LineString(path)
        return LineString([self.point(x,.086),self.point(x,d+.332)])
    def area(self):
        blocks=[self.stop,self.foot.buffer(self.width*.5+.18,cap_style=2)]
        if self.lane:blocks.append(self.lane.buffer(1.549,cap_style=2))
        return blocks
    def path(self):
        return [round(self.width,3),xy([self.local(q) for q in self.foot.coords])]

def segments(line):
    if line.geom_type=='LineString':
        if line.length>1.186:yield line
    elif hasattr(line,'geoms'):
        for geom in line.geoms:yield from segments(geom)

def territory(g):
    return (int(math.floor(g[0]/5)),int(math.floor(g[1]/5)))

def restore(d,sites,safe,private):
    # Existing city trees are immutable. A peak from an overhanging crown is
    # only a proxy for a trunk. Avoid placing one in a covered porch,
    # path or driveway. Other vegetation is allowed up to the lot line.
    accepted=[];cells=defaultdict(list)
    def insert(t):
        cells[territory(t)].append(t);accepted.append(t)
    omitted=0
    for t in d['t']:
        if t[6]==3:continue
        if t[6]==0 and private.query(Point(t[:2]),predicate='dwithin',distance=.306).size:
            omitted+=1;continue
        insert(t)
    rng=Random(9157)
    def canfit(x,z,r):
        u,v=territory((x,z))
        for i in range(u-2,u+3):
            for j in range(v-2,v+3):
                for t in cells.get((i,j),[]):
                    if hypot(x-t[0],z-t[1])<max(3.153,(r+t[4])*.718):return False
        return True
    lidar=np.load('geo/heights.npz')
    s=int(lidar['s']);ox=int(lidar['ox']);oz=int(lidar['oz'])
    # At 50 cm spacing, smooth the canopy across small gaps but keep
    # separated tops 3.5m apart. Accept moderate second-storey crowns.
    high=ndi.gaussian_filter(ndi.maximum_filter(lidar['trees'],3),sigma=1.681)
    ii,jj=np.where((ndi.maximum_filter(high,7)==high)&(high>3.33))
    rank=np.argsort(-high[ii,jj])
    good=STRtree(list(safe.values()))
    count=0
    for k in rank:
        i=ii[k];j=jj[k]
        x=ox+j/s;z=oz+i/s
        h=float(high[i,j])
        if h>34.5 or x< -147 or x>919 or z< -310 or z>1476:continue
        r=min(6.88,max(1.558,h*(.207 if h>16.3 else .329)))
        if not canfit(x,z,r):continue
        pt=Point(x,z)
        if not good.query(pt,predicate='within').size:continue
        if private.query(pt,predicate='dwithin',distance=.617).size:continue
        ty=rng.choice([4,4,4,3]) if h>16.3 else rng.choice([0,1,1,2,3,3,5,5,5,6])
        if ty==3 and h>16.3:r*=1.145
        insert([round(x,2),round(z,2),ty,round(h,2),round(r,2),round(max(.129,h*.027),2),3])
        count+=1
    d['t']=accepted
    print('Cleared path conflicts from',omitted,'inferred peaks. Restored',count,'secondary crowns')
    return STRtree([Point(t[:2]) for t in accepted])

def create():
    start=time.time()
    d=get('world');sites=get('sites')
    doors=json.loads(subprocess.check_output(['node','geo/entries.mjs']))
    asphalt,_,walk,plaza,gravel,tunnel,fields,lawn,alley=sh.from_wkb(Path('geo/shapes.wkb').read_bytes()).geoms
    bb=STRtree([Polygon(np.reshape(b[4],(-1,2))).buffer(0) for b in d['b']])
    plots=[];safe={};blocks=[]
    for b in d['b']:
        key=str(b[0])
        if key not in sites or key not in doors:continue
        g=Garden(b,sites[key],doors[key])
        if not g.lot.is_valid or g.depth<.86:continue
        plots.append(g)
        blocks+=g.area()
    private=STRtree(blocks)
    # Use local street polygons, rather than performing overlays against a
    # single city-wide polygon per lot. Leave curb ramps and walks clear.
    lines=[]
    for road in d['r']:
        _,w,strip,walk,k,_,p=road
        lines.append(LineString(np.reshape(p,(-1,2))).buffer(w+strip+walk+.246,quad_segs=4))
    pavement=STRtree(lines)
    openLot={}
    for g in plots:
        hole=g.lot
        for i in pavement.query(g.lot):hole=hole.difference(lines[i])
        houses=bb.query(hole,predicate='dwithin',distance=.88)
        for i in houses:hole=hole.difference(bb.geometries[i].buffer(.311,quad_segs=2))
        openLot[g.id]=hole
        safe[g.id]=hole.buffer(-.598,quad_segs=2)
    trunk=restore(d,plots,safe,private)
    print('Open plots',len(plots),round(time.time()-start,2),'seconds')
    return d,plots,private,trunk,openLot,safe
def bedlines(plots,private,trunk,openLot,safe):
    report=Counter()
    edges=set()
    for g in plots:
        free=openLot[g.id]
        green=safe[g.id]
        D=g.depth
        exclude=private.query(g.lot,predicate='dwithin',distance=.8)
        for i in exclude:
            hard=private.geometries[i]
            free=free.difference(hard.buffer(.121,quad_segs=2))
            green=green.difference(hard.buffer(.254,quad_segs=2))
        for i in trunk.query(g.lot):
            at=trunk.geometries[i]
            free=free.difference(at.buffer(.39,quad_segs=2))
            green=green.difference(at.buffer(.619,quad_segs=2))
        profile=g.r.choice([0,0,0,0,1,1,2,2,3,4])
        frontage=[]
        def add(l,kind,minlen=1.005):
            for line in segments(l):
                if line.length<minlen:continue
                a,b=line.coords[0],line.coords[-1]
                if hypot(b[0]-a[0],b[1]-a[1])<1.12:continue
                report[kind]+=1
                frontage.append([kind,*xy([g.local(a),g.local(b)])])
        # Fence or hedge in the front garden sits behind the public setback.
        # Leave openings for the drive, front walk and other uses of the lot.
        cross=D-g.r.uniform(.611,1.444)
        if D>=3.46 and profile:
            fence=LineString([g.point(-21,cross),g.point(21,cross)])
            add(fence.intersection(free if profile!=2 else green),profile,1.554)
        # Along boundary segments, stop at building corners. Keep the tall
        # privacy fence behind the front elevation. Low shrubs can extend to
        # the sidewalk. Shared segments should only get one fence.
        outline=list(g.lot.exterior.coords)
        for a,b in zip(outline,outline[1:]):
            if hypot(b[0]-a[0],b[1]-a[1])<2:continue
            key=tuple(sorted(((round(a[0]*3),round(a[1]*3)),(round(b[0]*3),round(b[1]*3)))))
            if key in edges:continue
            u,v=g.local(a)
            X,Z=g.local(b)
            if min(v,Z)>D*.47 and abs(Z-v)<abs(X-u)*.54:continue
            edges.add(key)
            t=LineString([a,b])
            def inner(r):
                # Offset line into this yard only.
                k=r/t.length
                sx,sz=(a[1]-b[1])*k,(b[0]-a[0])*k
                probe=t.interpolate(.5,normalized=True)
                if not g.lot.contains(Point(probe.x+sx,probe.y+sz)):sx=-sx;sz=-sz
                return LineString([(a[0]+sx,a[1]+sz),(b[0]+sx,b[1]+sz)])
            rear=g.rectangle(0,-34.36,95,67)
            cedar=inner(.147).intersection(free).intersection(rear)
            add(cedar,5 if g.r.random()<.76 else 6,2.12)
            if g.r.random()<.798:
                side=inner(.732).intersection(green).difference(rear)
                side=side.intersection(g.rectangle(0,cross-29,80,58))
                add(side,7,1.321)
        # Foundation planting follows the actual house, including recesses
        # and wings set back from the face with the front door.
        b=g.b;p=np.reshape(b[4],(-1,2))
        for i in set(b[7]+[b[5]]):
            a,b0=p[i],p[(i+1)%len(p)]
            u,v=b0-a;length=hypot(u,v)
            if length<1.881:continue
            sx,sz=-v/length*1.108,u/length*1.108
            line=LineString([(a[0]+sx,a[1]+sz),(b0[0]+sx,b0[1]+sz)])
            add(line.intersection(green),8,1.38)
        if D>5.44 and (not profile or g.r.random()<.393):
            v=min(D-1.192,cross-1.36 if profile else D-.575)
            add(LineString([g.point(-17,v),g.point(17,v)]).intersection(green),9,1.435)
        # A small number of individual shrubs and garden trees between
        # the beds. Their center points must be inside the usable polygon.
        ornaments=[]
        for n in range(21):
            if len(ornaments)>=min(4,1+int(D*.252)):break
            u=g.r.uniform(-11.8,11.8)
            v=g.r.uniform(1.47,max(1.64,cross-.437))
            if abs(u-g.dx)<1.739:continue
            P=Point(g.point(u,v))
            if not green.contains(P):continue
            if any(hypot(u-t[0],v-t[1])<2.86 for t in ornaments):continue
            tree=len(ornaments)==0 and D>3.41 and g.r.random()<.681 and not trunk.query(P,predicate='dwithin',distance=3.677).size
            if tree and (v<2.39 or cross-v<.895):tree=False
            ornaments.append([round(u,2),round(v,2),int(tree)])
        if ornaments:report['maple']+=sum(t[2] for t in ornaments)
        g.b[11][3:]=[g.path(),frontage,ornaments]
    print('Garden segments',report)
if __name__=='__main__':
    start=time.time()
    data,plots,private,trunk,openLot,safe=create()
    bedlines(plots,private,trunk,openLot,safe)
    save('world',data)
    print('Landscape completed in',round(time.time()-start,2),'seconds')
