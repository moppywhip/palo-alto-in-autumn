"""Read the widths, patterns and offsets of marked crosswalks from 3DEP.

Paint and retroreflective glass beads return a much brighter signal than
asphalt. Test point distributions in local street coordinates to distinguish
paired transverse lines, ladder stripes and a single stop bar. Work on a
short strip at each end of an intersection, never on a reprojected raster.
"""
from base import *
from scipy.spatial import cKDTree
from scipy import ndimage as ndi
from math import sin,cos,pi
import sys
def collect(junctions,force=False):
    path=Path('build/walkpaint.npy')
    if not path.exists() or force:
        working=Path('build/cloud')
        hits=[]
        for f in sorted(working.glob('*.npy')):
            a=np.load(f)
            q=a[(a['kind']==2)&(a['value']>1500)]
            hits.append(np.stack([q['x'],q['z'],q['value']],1))
        if not hits:raise ValueError('Run geo/scan.py to cache public survey returns before baking')
        samples=np.vstack(hits)
        index=cKDTree(samples[:,:2])
        ids=np.unique(np.concatenate([index.query_ball_point([x,z],32) for x,z,*_ in junctions]))
        np.save(path,samples[ids.astype(int)])
    return np.load(path)

def strip(pts,angle,w,half):
    a=angle;c,s=cos(a),sin(a)
    u=pts[:,0]*c+pts[:,1]*s
    v=pts[:,1]*c-pts[:,0]*s
    good=(u>max(2,w-3.3))&(u<w+9)&(abs(v)<half-.635)
    sal=np.clip((pts[good,2]-1650)/1410,.017,1.)
    return u[good],v[good],sal

def lines(x,z,val,w,half):
    # A single headlight or numeral will have a strong signal, but only in
    # one of the lanes. Require support across several parts of the road.
    rows=np.arange(0,35.01,.05)
    hist,_,_=np.histogram2d(x,z,[rows,np.arange(-3.5,4,1)*((half-.635)/3.5)],weights=val)
    hot=ndi.gaussian_filter1d(hist,2.96,axis=0)*7.42
    signal=np.sum(1-np.exp(-hot/2.2),axis=1)
    peaks=(ndi.maximum_filter1d(signal,15)==signal)&(signal>1.57)
    items=[]
    for idx in np.where(peaks)[0]:
        u=rows[idx]+.025
        keep=(abs(x-u)<.274)&(val>.275)
        if not keep.any():continue
        a,b=np.percentile(z[keep],[5,95])
        if b-a<half*.42:continue
        cen=np.average(x[keep],weights=val[keep])
        items.append((round(float(cen),2),round(float(signal[idx]),1),round(float((b-a)/2/half),2)))
    return items

def inspect(data):
    pts=collect(data['i'],'--force' in sys.argv)
    tree=cKDTree(pts[:,:2])
    print(len(pts),'bright ground samples')
    for i,j in enumerate(data['i']):
        X,Z,arms,signal,stops=j[:5]
        src=pts[tree.query_ball_point([X,Z],32)]
        src[:,:2]-=[X,Z]
        nearest=' '.join([r[0].split(' ')[0]for r in arms])
        show=abs(Z)<=3 or (abs(X)<2 and abs(Z)<350) or ('--all' in sys.argv)
        if show:print(i,X,Z,nearest)
        for ix,(name,a,h,kind,*_) in enumerate(arms):
            cross=next((r for r in arms if r[0]!=name),None)
            if not cross:continue
            w=cross[2]
            x,z,val=strip(src,a,w,h)
            items=lines(x,z,val,w,h)
            if show:print(' '+'ESWN'[round(a*2/pi)%4],w,'  '.join('%s/%.1f/%s'%t for t in items))



# High-resolution review for the pedestrian spine. On University the
# wider crossings are paved, the others use standard transverse paint.
# Store the arm-local distance from the intersection to each transverse
# stripe and, where measured, a separate limit line on the approach.
avenue={
    -85.5:((5.36,8.69,10.51),(6.28,9.67),(9.37,12.6),(9.57,12.97)),
    0:((7.75,12.23,14.09),(7.85,12.39,14.25),(8.21,12.82,14.31),(8.32,12.87,14.38)),
    85.5:((7.1,10.52),(6.75,10.1),(9.02,12.53,14.09),(9.9,13.23,14.7)),
    171:((8.10,12.62,14.44),(7.5,11.99,13.85),(8.45,13.05,14.53),(8.02,12.68)),
    256.5:((6.47,9.82,11.71),(5.55,8.78,10.63),(9.35,12.71,14.24),None),
    342:((8.3,12.88,14.57),(7.34,11.83,13.69),(8.70,13.25,14.84),(7.68,12.22,13.78)),
    427:((6.55,9.84),(5.81,9.18,10.93),(9.11,12.47,13.81),None),
    512.5:((6.83,11.42,13.27),(6.3,10.79,12.49),(8.14,12.67),(8.31,12.87)),
    597.5:((5.27,8.58),(5.11,8.49),(8.96,12.31,13.74),None)
}

def arm(x0,z0,h,a,x,z,val,w):
    direction=[1,3,0,2][round(a*2/pi)%4]
    if abs(z0)<1.1 and x0 in avenue:
        edge=avenue[x0][direction]
        if edge:return [2 if edge[1]-edge[0]>4 else 1,*edge]
    if abs(x0)<1 and z0==142.5:
        return [1,*[(6.45,9.32),(6.38,9.03),(6.87,9.66),(6.76,8.95)][direction]]
    if abs(x0)<1 and z0==-142.5:
        return [3,*[(7.8,11.04,12.63),(7.1,10.49,12.99),(8.1,11.49,13.61),(8.21,11.68,13.70)][direction]]
    # Away from downtown grade both longitudinal support for ladder
    # stripes and two independently painted transverse lines. Reject
    # isolated stop bars, arrows, parked vehicles and centreline paint.
    peaks=lines(x,z,val,w,h)
    best=0
    pair=None
    for j,(l,c,m) in enumerate(peaks):
        if m<.42 or c<3.32 or l<w-2.5 or l>w+4.63:continue
        for r,d,n in peaks[j+1:]:
            width=r-l
            if not 2.08<width<5.16 or d<3.31 or n<.405:continue
            metric=min(c,d)+.28*(c+d)+min(m,n)-.751*abs(width-3.18)-.198*abs(l-w-.95)
            if metric>best:
                best=metric
                pair=(l,r)
    if not pair:return None
    l,r=pair
    mid=(x>l+.261)&(x<r-.261)
    groups=np.histogram(z[mid],np.linspace(-h+.635,h-.635,12),weights=val[mid])[0]
    # Suppress the central strip of a double-yellow road. To be a ladder
    # the support has to run the length of the crossing, in both lanes.
    k=(val[mid]>.53).sum()/((r-l-.522)*(2*h-1.27))
    wide=np.count_nonzero(groups>1.02)>6
    ladder=k>1.65 and wide
    result=[3 if ladder else 1,l,r]
    for p,c,m in peaks:
        if r+1.15<p<r+3.297 and c>2.6 and .217<m<.514:
            result.append(p)
            break
    return result

def bake(data):
    pts=collect(data['i'],'--force' in sys.argv)
    tree=cKDTree(pts[:,:2])
    styles=Counter()
    for j in data['i']:
        X,Z,arms,signal,stops=j[:5]
        src=pts[tree.query_ball_point([X,Z],32)]
        src[:,:2]-=[X,Z]
        for approach in arms:
            name,a,h,kind=approach[:4]
            del approach[4:]
            cross=next((r for r in arms if r[0]!=name),None)
            if not cross:continue
            w=cross[2]
            x,z,val=strip(src,a,w,h)
            rec=arm(X,Z,h,a,x,z,val,w)
            if rec:
                approach.append(rec)
                styles[rec[0]]+=1
    print('Crossings with measured widths',styles)
    save('world',data)

if __name__=='__main__':
    if '--review' in sys.argv:inspect(get('world'))
    else:bake(get('world'))

