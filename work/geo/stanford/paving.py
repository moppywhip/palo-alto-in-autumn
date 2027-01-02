"""Join survey surfaces and paving along the Jane Stanford Way axes."""
import numpy as np
import shapely as sh

from boundary import clip_faces
import coda


class Profile:
    """Spot elevations in metres. Split each cell SW to NE for paving."""
    def __init__(self,x,z,levels):
        self.x,self.z,self.levels = map(np.asarray,(x,z,levels))
        assert self.levels.shape==(len(z),len(x))
        # Carry each station to the boundary. Terrain triangles longer
        # than a single grade segment must be split at these knots too.
        self.area = sh.Polygon([(u,z[0]) for u in x[:-1]]+
                               [(x[-1],v) for v in z[:-1]]+
                               [(u,z[-1]) for u in x[:0:-1]]+
                               [(x[0],v) for v in z[:0:-1]])

    def height(self,x,z):
        def interval(v,line):
            i = np.searchsorted(line,v).clip(1,len(line)-1)
            return i,np.clip((v-line[i-1])/(line[i]-line[i-1]),0.,1.)
        i,t = interval(x,self.x)
        j,u = interval(z,self.z)
        p = self.levels
        # Bilinear interpolation would put a lamp or a bike off its pad
        # between stations. Use the same facets for the roots and fixtures.
        diagonal = np.maximum(t+u-1.,0.)
        return (p[j-1,i-1]*np.maximum(1.-t-u,0.)+p[j,i]*diagonal+
                p[j-1,i]*(t-diagonal)+p[j,i-1]*(u-diagonal))

    def cells(self):
        for a,c in zip(self.x,self.x[1:]):
            for b,d in zip(self.z,self.z[1:]):
                yield sh.Polygon([(a,b),(a,d),(c,b)])
                yield sh.Polygon([(a,d),(c,d),(c,b)])


def excavate(v,ix,cut,outside,grade):
    """Clip the surveyed edges and fit new vertices to the adjoining walk.

    cut and outside use city coordinates. grade takes horizontal distances
    in the CoDa frame and returns absolute elevations in metres.
    """
    if not len(ix):
        return v,ix
    a,b,c,d = cut.bounds
    x,_,z = v['p'].T
    if x.min()>c or x.max()<a or z.min()>d or z.max()<b:
        return v,ix
    u,w = x[ix],z[ix]
    affected = (u.min(1)<c)&(u.max(1)>a)&(w.min(1)<d)&(w.max(1)>b)
    if not affected.any():
        return v,ix
    border = clip_faces(v,ix[affected],outside)
    if not len(border):
        return v,ix[~affected]
    p = border['p']
    seam = sh.distance(cut.boundary,sh.points(p[:,0],p[:,2]))<.00035
    u,_,w = coda.local(p[seam]).T
    p[seam,1] = grade(u,w)
    fresh = np.arange(len(v),len(v)+len(border),dtype=ix.dtype).reshape(-1,3)
    return np.concatenate((v,border)),np.concatenate((ix[~affected],fresh))
