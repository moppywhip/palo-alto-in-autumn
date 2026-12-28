"""House frontage profiles from USGS 3DEP, in the local frame of each lot.

Requires the two normalized airborne scan caches (geo/scan.py and
geo/northscan.py). Sample the *unfiltered* elevations to distinguish
a return on the sloping roof from one on a vertical wall, ground
showing below an overhang, or a tree in front. Private development
caches are not needed at runtime and must not ship with the game.
"""
from base import *
from lots import center
from scipy import ndimage as nd
from northscan import domain,north
from scan import pitch
from scipy.spatial import cKDTree

cache=Path("build/porches")
def frame(b):
    a=np.reshape(b[4],(-1,2))
    c,w,n=center(a,b[5])
    return c,np.array([[n[1],-n[0]],n]),w

def margin(b):
    _,_,w=frame(b)
    edges=(b[11][4]or[]) if len(b)>11 and b[11] and len(b[11])>4 else []
    tips=[abs(u)for k,x,z,X,Z in edges if k<5 for u in (x,X)]
    return max([.5*w+4,*tips])

def extract(rows,depth=8.4):
    cache.mkdir(exist_ok=True)
    cells=[]
    for b in rows:
        c,t,w=frame(b)
        m=margin(b)
        s=np.array([[-m,-depth],[m,-depth],[m,18.5],[-m,18.5]])
        cells.append(Polygon(c+s@t))
    lookup=STRtree(cells)
    data=[[]for _ in cells]
    grid=np.load(north/'surface.npy')
    for bank,root in enumerate([Path('build/cloud'),north/'lidar']):
        tiles=sorted(root.glob('*.npy'))
        if not tiles:raise RuntimeError(f'No survey tiles in {root}')
        for f in tiles:
            a=np.load(f)
            a=a[(a['z']< -480)==bank]
            if not len(a):continue
            x=a['x'];z=a['z']
            hits=lookup.query(box(x.min(),z.min(),x.max(),z.max()))
            if not len(hits):continue
            if bank:a['y']-=nd.map_coordinates(grid,[(z-domain[1])/pitch-.5,(x-domain[0])/pitch-.5],mode='nearest',order=1)
            q=np.column_stack([a[n]for n in ['x','z','y','kind','value']]).astype('f')
            # Very coarse LAS tiles span much of the town. Enumerate cells
            # instead of repeatedly testing every sample in these tiles.
            tree=cKDTree(q[:,:2]) if len(hits)>32 and len(q)>3000 else None
            for i in hits:
                c,t,w=frame(rows[i])
                m=margin(rows[i])
                if tree:
                    ids=tree.query_ball_point(c+(18.5-depth)*.5*t[1],math.hypot(m,(18.5+depth)*.5+.02))
                    if not ids:continue
                    v=q[ids]
                else:v=q
                dx,dz=(v[:,:2]-c).T
                u=dx*t[0,0]+dz*t[0,1]
                y=dx*t[1,0]+dz*t[1,1]
                ok=(np.abs(u)<m)&(y> -depth)&(y<18.5)
                if ok.any():
                    v=v[ok];v[:,0]=u[ok];v[:,1]=y[ok]
                    data[i].append(v)
        print(root,sum(sum(map(len,a))for a in data),flush=True)
    for b,slices in zip(rows,data):
        np.save(cache/(str(b[0])+'.npy'),np.concatenate(slices)if slices else np.empty((0,5),'f'))

def sample(b):
    return np.load(cache/(str(b[0])+'.npy'))

def houses():
    return [b for b in get('world')['b'] if b[1] in (0,1)]

def frontlines(b):
    if len(b)<12 or not b[11] or len(b[11])<5:return []
    return [(i,q)for i,q in enumerate(b[11][4]or[]) if 0<q[0]<5]

def evidence(q,seg):
    kind,x,z,X,Z=seg
    length=math.hypot(X-x,Z-z)
    dx=(X-x)/length;dz=(Z-z)/length
    u,v,y,k,value=q.T
    a=(u-x)*dx+(v-z)*dz
    d=(v-z)*dx-(u-x)*dz
    m=(a>.076)&(a<length-.076)&(abs(d)<1.16)
    ground=m&(k==2)
    # Local grade, not necessarily the grade at the house.
    base=np.median(y[ground]) if ground.sum()>5 else 0
    h=y-base
    live=m&(h>.293)&(h<1.655)&(k!=7)
    bins=math.ceil(length/.527)
    def coverage(match):return float(np.sum(np.histogram(a[match],bins=bins,range=(0,length))[0]>0))/bins
    floor=coverage(ground)
    if not live.any():return floor,0,0,0,0,0
    # A plausible rail must be supported along the run, not just at a
    # gatepost. Fit the strongest band parallel to the street. Also
    # check the larger volume, which can indicate a hedge instead.
    broad=coverage(live)
    offsets=np.histogram(d[live],bins=26,range=(-1.17,1.17))[0]
    mid=int(np.argmax(np.convolve(offsets,[1,2,2,2,1],mode='same')))
    line=live&(abs(d-(-1.125+.09*mid))<.19)
    count=line.sum()
    band=coverage(line)
    height=float(np.quantile(h[line],.84)) if count else 0
    thin=count/live.sum()
    return floor,broad,band,height,thin,float(count)/length

def edgeSurvey(rows):
    for b in rows:
        edges=frontlines(b)
        if not edges:continue
        q=sample(b)
        for j,seg in edges:yield b,j,seg,evidence(q,seg)


def edgeResult(e):
    floor,broad,band,h,thin,density=e
    if broad<.38 and band<.33 and floor>=.49:return 0
    if band>=.553 and density>=1.63 and thin>=.441:
        return 1 if h>.679 else 3
    if broad>=.577 and density>1.355:return 2
    if floor>.711 and broad<.58 and density<1.526:return 0
    return -1

def fences(rows):
    # Per frontage segment, negative means no conclusive reading. Never
    # infer a new lot boundary or move a gate through an approach path.
    groups=defaultdict(list)
    for b,i,seg,e in edgeSurvey(rows):
        groups[b[0]].append([i,seg[0],e,edgeResult(e)])
    result={};stats=Counter()
    for key,entries in groups.items():
        segments=[-1]*(max(t[0]for t in entries)+1)
        hard=[h[2][3]for h in entries if h[3]in(1,3)]
        typ=entries[0][1]
        for i,kind,e,prediction in entries:
            if prediction<0:
                stats['ambiguous']+=1
                continue
            if prediction==0:
                stats['open']+=1
                segments[i]=0
                continue
            if prediction==2:
                which=2
                height=np.clip(e[3]-.073,.46,1.524)
                stats['hedge']+=1
            else:
                # The height and alignment are measured. Slat shape,
                # material and paint remain interpretations.
                height=np.clip(np.median(hard)-.105,.356,1.21)
                which=3 if height<.591 else 1 if typ==1 else 4
                stats['wall' if which==3 else 'fence']+=1
            segments[i]=int(1000*which+round(height*100))
        if any(a>=0 for a in segments):result[key]=segments
    print('Front garden segments',stats,len(result),'sites')
    return result

def export(name,data,comment):
    dest=Path('geo')/(name+'.js')
    prefix='// '+comment+'\n// Produced by geo/streetside.py from local survey caches.\n'
    lines=[f' {key}:'+json.dumps(values,separators=(',',':')) for key,values in sorted(data.items())]
    dest.write_text(prefix+'export const '+name+'={\n'+',\n'.join(lines)+'\n}\n')


if __name__=='__main__':
    import sys
    rows=houses()
    if '--extract'in sys.argv:extract(rows)
    export('gardenEdges',fences(rows),'Front segment order as in the yard. -1 is uncertain, 0 clear, else style * 1000 + cm.')
