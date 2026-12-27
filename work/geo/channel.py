"""High-resolution cross sections for the seasonal San Francisquito Creek.

The game normalizes ordinary streets to grade. Recover relief relative to
the natural top of the bank here, preserving both channels of split bars
and removing bridge decks misclassified as soil. Output is sampled on a
half-metre grid for navigation and shading, finer gravel is instanced.
"""
from base import *
from scipy import ndimage as ndi
from scipy.spatial import cKDTree
from scipy.interpolate import PchipInterpolator
from math import hypot
north=Path('build/northbank')
left,top,right,bottom=-704,-864,1088,-432
spacing=.5
width,height=[int(s/spacing)+1 for s in [right-left,bottom-top]]
# Neighbourhood-scale valley tilt. These are measured bed elevations,
# used to trace the route and reject returns on surrounding streets.
station=np.array([[-704,16.13],[-418,15.37],[-300,15.11],[-194,14.71],[-141,14.15],
 [6,13.7],[181,13.18],[325,12.72],[422,12.35],[560,12.05],[718,11.09],[812,10.92],[885,10.61],[1098,9.85]])
natural=PchipInterpolator(station[:,0],station[:,1])

def smooth(a,b,x):
    t=np.clip((x-a)/(b-a),0,1)
    return t*t*(3-2*t)

def bed_surface():
    pts=np.load(north/'ground.npy',mmap_mode='r')
    ix=np.rint((pts['x']-left)/spacing).astype(np.int32)
    iz=np.rint((pts['z']-top)/spacing).astype(np.int32)
    mask=(ix>=0)&(ix<width)&(iz>=0)&(iz<height)
    index=iz[mask]*width+ix[mask]
    count=np.bincount(index,minlength=width*height).reshape(height,width)
    sums=np.bincount(index,weights=pts['y'][mask],minlength=width*height).reshape(height,width)
    grid=sums/np.maximum(1,count)
    z,x=coords()
    valid=count>0
    # Class 2 includes the Middlefield bridge and some of the El Camino
    # pavement. Keep the bank wall returns below the span at each end.
    middle=(x-811)*.963-(z+619)*.270
    along=(x-811)*.270+(z+619)*.963
    valid&=~((abs(middle)<13.6)&(along<9)&(along> -14)&(grid>14.92))
    real=(x+300)+.058*(z+766)
    valid&=~((abs(real)<21.4)&(abs(z+765)<15.4)&(grid>19.04))
    # Local median removes isolated echoes. Diffuse unsupported areas
    # from their boundaries, preserving fine profile changes on the banks.
    center=ndi.distance_transform_edt(~valid,return_distances=False,return_indices=True)
    mv=ndi.median_filter(grid[tuple(center)],3)
    good=valid&(abs(grid-mv)<.73)
    dense=ndi.gaussian_filter(good.astype('f4'),1.02)
    measured=ndi.gaussian_filter((grid*good).astype('f4'),1.02)/np.maximum(.001,dense)
    keep=np.clip(dense*4,0,1)
    sm=mv.astype('f4')
    for sigma,n in [(5.5,5),(2.6,7),(1.32,9)]:
        for j in range(n):
            sm=measured*keep+ndi.gaussian_filter(sm,sigma)*(1-keep)
    sm=ndi.gaussian_filter(sm,.81)
    return sm

def coords():
    z,x=np.ogrid[:height,:width]
    return (top+z*spacing).astype('f4'),(left+x*spacing).astype('f4')

def sample(a,x,z):
    return ndi.map_coordinates(a,[(np.asarray(z)-top)/spacing,(np.asarray(x)-left)/spacing],order=1,mode='nearest')

def trace(A):
    """Find the path of the low summer bed. Avoid diagonal short cuts on
    bends by penalising both elevation and proximity to a steep bank."""
    import heapq
    z,x=coords()
    rel=A-natural(x)
    d=ndi.distance_transform_edt(rel<1.75)*spacing
    e=1+2.6*np.maximum(0,rel-.18)**2+1.6*np.exp(-.47*d)
    cost=ndi.gaussian_filter(e,.71)[::2,::2]
    rows,cols=cost.shape
    pad=np.pad(cost,1,constant_values=1e6).ravel()
    stride=cols+2
    start=(1+cost[:,0].argmin())*stride+1
    finish=(1+cost[:,-1].argmin())*stride+cols
    offsets=[(i*stride+j,hypot(i,j))for i in [-1,0,1]for j in [-1,0,1] if i or j]
    prev=np.full(pad.size,-1)
    score=np.full_like(pad,np.inf)
    score[start]=0
    q=[(0.,start)]
    while q:
        t,i=heapq.heappop(q)
        if t>score[i]:continue
        if i==finish:break
        for off,L in offsets:
            j=i+off
            if pad[j]>=1e6:continue
            w=t+.5*L*(pad[j]+pad[i])
            if w<score[j]:
                prev[j]=i;score[j]=w;heapq.heappush(q,(w,j))
    raw=[]
    i=finish
    while i!=-1:
        raw.append([left+i%stride-1,top+i//stride-1])
        i=prev[i]
    pts=ndi.gaussian_filter1d(np.array(raw[::-1],float),3.15,axis=0,mode='nearest')
    pts[0,0]=left;pts[-1,0]=right
    line=LineString(pts)
    path=np.array([line.interpolate(s).coords[0]for s in np.linspace(0,line.length,round(line.length)+1)])
    print('Channel',round(line.length,1),'m, relief along bed',np.round(np.percentile(sample(A,*path.T)-natural(path[:,0]),[0,25,50,75,95,99,100]),2))
    return path


def spans(A):
    # Interpolate sections across the laser shadows. In particular the
    # Middlefield road surface is classified as ground instead of deck.
    z,x=coords()
    for stations,r,w,m,h in [
        ([[-619,-797],[-598,-795],[-581,-784],[-568,-782]],3.2,12.7,8.,.23),
        ([[-564,-782],[-550,-779],[-535,-778]],3.3,12.1,8.,.28),
        ([[-329,-762.2],[-318,-765.7],[-302,-765.5],[-280,-766.9],[-271,-764.1]],5.7,14.6,8.1,.14),
        ([[-206,-702.3],[-195,-702.25],[-186,-701.3],[-172,-698.1],[-163,-697.75]],3.89,10.6,8.13,.13),
        ([[783,-618.8],[794,-627.4],[809,-625.85],[821,-620.9],[828,-616.45],[835,-606.2]],4.2,10.71,7.24,.12)]:
        xp,zp=np.array(stations).T
        active=(x>=xp[0])&(x<=xp[-1])
        ct=PchipInterpolator(xp,zp)
        xx=np.clip(x,xp[0],xp[-1])
        v=np.abs(z-ct(xx))/np.hypot(1,ct.derivative()(xx))
        u=np.minimum(xx-xp[0],xp[-1]-xx)
        k=active*smooth(0,7.8,u)
        cross=natural(x)+h+.164*(np.minimum(v/r,1)**1.85)+m*np.maximum(0,(v-r)/(w-r))**1.24
        A-=np.maximum(0,A-cross)*k
    return A

def find_grade(A,P):
    # Compute the height of the surrounding ground just outside the bank.
    # Filter the small kerbs, trees and occasional retaining wall spikes,
    # then collapse the gentle fall through downtown onto the street plane.
    tree=cKDTree(P)
    t=np.gradient(P,axis=0)
    lateral=np.column_stack((-t[:,1],t[:,0]))/np.linalg.norm(t,axis=1)[:,None]
    levels=[]
    for sign in [-1,1]:
        outer=P[:,None,:]+sign*lateral[:,None,:]*np.arange(10,24,1)[None,:,None]
        levels.append(np.quantile(sample(A,outer[:,:,0],outer[:,:,1]),.864,axis=1))
    grade=ndi.gaussian_filter1d(np.mean(levels,axis=0),6.1)
    grade=np.clip(grade,natural(P[:,0])+6.25,natural(P[:,0])+9.01)
    z,x=coords()
    X,Z=np.broadcast_arrays(x,z)
    d,i=tree.query(np.column_stack((X.ravel(),Z.ravel())),distance_upper_bound=32.1,workers=4)
    d=d.reshape(A.shape);i=np.minimum(i,len(P)-1).reshape(A.shape)
    depth=grade[i]-A
    # Pin the verge back to the sidewalks on the crown. Most of the
    # terrain is unchanged between 20 cm and 7.5 m below the bank.
    taper=smooth(24,13.5,d)
    depth=np.clip(depth-.054,0,10.218)*taper
    depth*=smooth(0,.246,depth)
    return depth,d,grade

def generate():
    A=spans(bed_surface())
    np.save(north/'dem.npy',A)
    P=trace(A);np.save(north/'line.npy',P)
    D,d,R=find_grade(A,P)
    np.save(north/'depth.npy',D)
    np.save(north/'grade.npy',R)
    print('Elevation range below street grade',np.round(np.percentile(sample(D,*P.T),[0,10,50,90,100]),2),'m, area',round((D>.04).sum()/4),'sq m')
    print('Rough segments',[(i,fmt(P[i]))for i,t in enumerate(np.abs(np.diff(sample(D,*P.T))))if t>.281][:20])

if __name__=='__main__':generate()


# These are routes in the game, not a trail inventory. Each one leads down
# a different shoulder of the creek. Fit an unpaved tread into the slope
# without changing the surveyed elevation of the gravel bar it reaches.
entries=[
    [[-174.01,-677.52],[-170.87,-679.77],[-166.51,-680.91],[-162.01,-680.06],[-157.16,-678.69],[-151.7,-676.52],[-145.55,-673.12],[-140.52,-668.63],[-136.33,-663.76],[-131.29,-658.12],[-126.21,-655.21]],
    [[1.37,-591.12],[6,-592.4],[13,-593.36],[21.38,-592.71],[29.1,-592.3],[36,-592.9],[43,-594],[50,-598],[55.81,-603.8]],
    [[306.75,-717.07],[311.5,-716.42],[317.18,-710.64],[321.48,-705.05],[325.65,-696.71],[327.26,-690.8],[329.83,-682.81],[331.66,-677.81],[332.02,-671.69]],
    [[549.67,-685.84],[546.85,-690.53],[546.2,-697.85],[550.1,-702.01],[554.2,-705.41],[560.79,-709.32],[568.38,-712.24],[576.08,-715.48],[583.09,-721.39],[588.16,-726.92]],
    [[788.02,-596.38],[781.27,-591.65],[777.37,-588.58],[772.18,-584.26],[767.48,-580.79],[761.96,-575.99],[752.87,-571.8],[745.51,-571.25],[739.51,-574.37],[736.57,-578.53]],
    [[-280,-739],[-273,-740],[-268,-734],[-263,-729],[-259,-725],[-252,-720],[-245,-716]]
]
def shape_paths(D):
    paths=[]
    for raw in entries:
        l=LineString(raw);length=round(l.length*4)
        t=np.linspace(0,1,length+1)
        p=np.array([l.interpolate(u,normalized=True).coords[0]for u in t])
        p=ndi.gaussian_filter1d(p,4.2,axis=0,mode='nearest')
        v=np.gradient(p,axis=0)
        normal=np.stack([-v[:,1],v[:,0]],axis=1)/np.linalg.norm(v,axis=1)[:,None]
        level=sample(D,*p.T)
        target=level[-1]*smooth(.062,.978,t)
        # A short lateral adjustment follows a natural terrace when doing
        # so limits the amount of earth to be moved. Pin both trailheads.
        offsets=np.linspace(-3.59,3.59,57)
        options=p[:,None,:]+normal[:,None,:]*offsets[None,:,None]
        observed=sample(D,options[:,:,0],options[:,:,1])
        score=abs(observed-target[:,None])+.122*abs(offsets)
        good=ndi.gaussian_filter1d(offsets[score.argmin(axis=1)],12)
        p+=normal*(good*smooth(0,.15,t)*smooth(1,.82,t))[:,None]
        level=sample(D,*p.T)
        profile=.61*target+.39*ndi.gaussian_filter1d(level,18,mode='nearest')
        profile*=smooth(0,.139,t)
        profile+=smooth(.874,1,t)*(level[-1]-profile[-1])
        # Grade within a constant width. Preserve very shallow crossfall,
        # then blend the outside shoulders into the existing hillside.
        x,z=np.maximum(0,np.floor((p.min(axis=0)-[left,top]-5)/spacing).astype(int))
        X,Z=np.ceil((p.max(axis=0)-[left,top]+5)/spacing).astype(int)
        rows,cols=np.mgrid[z:Z,x:X]
        near=cKDTree(p)
        r,i=near.query(np.column_stack((left+cols.ravel()*spacing,top+rows.ravel()*spacing)))
        r=r.reshape(rows.shape);i=i.reshape(rows.shape)
        frac=smooth(3.16,.93,r)*smooth(.97,.893,t[i])*smooth(0,.046,t[i])
        grid=D[z:Z,x:X]
        grid+=frac*((profile[i]-grid)*.971-.015*np.minimum(r,.82))
        np.maximum(grid,0,out=grid)
        h=sample(D,*p.T)
        print('Bank path',fmt(raw[0]),round(l.length,1),'m, depth',round(float(h.max()),1),'m, max step',round(float(np.max(abs(np.diff(h)))),3))
        pts=LineString(p).simplify(.046).coords
        paths.append([round(float(v),2)for pt in pts for v in pt])
    return paths

def encode(depth,line):
    """Tile the bed on 16-metre boundaries. A two-character code per
    sample holds a centimetre of relief. Avoid quotes and backslashes so
    the array stays compact both on disk and at JavaScriptCore load."""
    tiles=[]
    q=np.rint(depth*100).astype(np.int32)
    assert q.min()>=0 and q.max()<=1023
    # The contiguous surface along the outer edge of this grid meets the
    # flat fallback ground. Fold out of the grid outside the walkable area.
    q[-5:,:]=np.rint(q[-5:,:]*np.linspace(1,0,5)[:,None])
    q[:5,:]=np.rint(q[:5,:]*np.linspace(0,1,5)[:,None])
    char=np.array([chr(49+i)for i in range(32)])
    for i in range(0,height-1,32):
        for j in range(0,width-1,32):
            values=q[i:i+33,j:j+33]
            if values.max()==0:continue
            x,z=left+j//2,top+i//2
            packed=np.stack([char[values>>5],char[values&31]],axis=-1).ravel()
            start=0;parts=[]
            # Most tiles have large completely level margins. Encode
            # every run longer than three zero heights with one sentinel.
            cells=values.ravel()
            t=np.flatnonzero(np.diff(np.r_[0,cells==0,0]))
            for a,b in t.reshape(-1,2):
                if b-a<4:continue
                parts.extend([''.join(packed[2*start:2*a]),'~',chr(49+(b-a)//40),chr(49+(b-a)%40)])
                start=b
            parts.append(''.join(packed[2*start:]))
            tiles.append([x,z,''.join(parts)])
    print(len(tiles),'creek tiles,',sum(len(p[2])for p in tiles),'bytes')
    alignment=[round(float(s),2) for p in line for s in p]
    from rasterio.features import shapes
    from affine import Affine
    m=q>0
    active=m[:-1,:-1]|m[1:,:-1]|m[:-1,1:]|m[1:,1:]
    tr=Affine(0.5,0,left,0,0.5,top)
    edge=unary_union([shape(g).buffer(0)for g,k in shapes(active.astype('uint8'),mask=active,transform=tr)])
    return {'tile':tiles,'axis':alignment},edge

