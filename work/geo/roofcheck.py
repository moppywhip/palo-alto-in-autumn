"""Check roof height estimation on held-out returns, including wall noise.

The footprint and the legacy raster-derived story count are fixed. Hold
back a fifth of the individual laser observations during surface fitting.
This is a diagnostic of roof heights, not a survey of façade accuracy.
"""
from roofmodel import *

def previous(a,xy):
    # Vertical section of the old intersecting pitched rectangles. Use
    # full gables as the baseline, before the optional random hip cut.
    _,_,h,rise,*_=a.record
    y=np.full(len(xy),h)
    for idx,(x,z,w,d) in enumerate(a.record[9][1:]):
        u,v=(xy-np.einsum("i,ij->j",np.array([x,z])-a.origin,a.R)).T
        if w>d*(1 if idx else 1.24):
            w,d=d,w
            u,v=v,u
        H=np.clip(max(rise*.84,min(3.42,w*.251))*(1 if not idx else .74),.514,min(w*.453,max(1.1,rise*1.22)))
        q=h+.05-idx*.059+H-(H+.06)*abs(u)/(.453+w*.5)
        y=np.maximum(y,np.where(abs(v)<.453+d*.5,q,h))
    return y

if __name__=='__main__':
    scan=Survey()
    test=[]
    houses=Counter()
    for b in get('world')['b']:
        if b[1]!=0 or b[8]:continue
        a=scan.building(b)
        if len(a.cloud)<40:continue
        k=np.random.default_rng(int(b[0])).permutation(len(a.cloud))
        check=a.cloud[k[::5]]
        a.cloud=np.delete(a.cloud,k[::5],axis=0)
        a.fit();f=Fit(a)
        model=stages(f,f.run())
        if model is None:
            houses['fallback']+=1
            continue
        houses['modelled']+=1
        old=previous(a,check[:,:2])
        new=top(model,check[:,:2])
        test.append(abs(np.stack([old,new],axis=1)-check[:,2:]))
    v=np.vstack(test)
    print(houses,len(v),'held-out points. Columns for previous gables and fitted roofs (metres).')
    print('Median, 75th, 90th, 95th percentile')
    print(np.percentile(v,[50,75,90,95],axis=0).round(3))
    print('Fraction within 40 cm',np.mean(v<.4,axis=0).round(3))
    assert np.median(v[:,1])<.45
    assert (v[:,1]<.4).mean()>(v[:,0]<.4).mean()+.18
