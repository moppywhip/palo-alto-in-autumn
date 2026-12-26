"""Test two scan densities against exactly the same observations.

Pass a point file from the coarse hierarchy, aligned by scan.py. The
higher level tiles add samples to the cloud, so test points must also be
excluded from the older sample. Use a deterministic spatial split. The
comparison is restricted to homes where both fits recover a roof.
"""
from roofmodel import *
import sys

def hidden(a):
    # Coincident hits from different pyramid levels go to the same split.
    u,v=np.rint(a[:,:2]*1000).astype(np.int64).T
    return (((u*6162943) ^ (v*2054657)) % 5)==1

def fit(a,mask):
    a.cloud=a.cloud[~mask]
    a.fit()
    f=Fit(a)
    return stages(f,f.run())

if __name__=='__main__':
    sparse=Survey(sys.argv[1])
    dense=Survey()
    result=[];stats=Counter()
    for b in get('world')['b']:
        if b[1]!=0 or b[8]:continue
        old=sparse.building(b);new=dense.building(b)
        if len(old.cloud)<40 or len(new.cloud)<40:continue
        test=hidden(new.cloud)
        keep=new.cloud[test]
        if len(keep)<8:continue
        first=fit(old,hidden(old.cloud))
        if not first:continue
        second=fit(new,test)
        if not second:continue
        stats['paired']+=1
        xy=keep[:,:2]
        pred=np.stack([top(model,xy) for model in [first,second]],1)
        errors=np.abs(pred-keep[:,2:])
        result.append(errors)
        if np.median(errors[:,1])<np.median(errors[:,0]):stats['improved']+=1
    err=np.vstack(result)
    print(stats,len(err),'identical held-out observations, columns for sparse and full scans')
    print('Median, 75th, 90th, 95th percentile absolute deviations in metres')
    print(np.percentile(err,[50,75,90,95],axis=0).round(3))
    print('Fraction within 40 cm',np.mean(err<.4,axis=0).round(3))
    assert np.isfinite(err).all()
