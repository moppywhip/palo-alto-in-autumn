"""Jane Stanford Way, the two walks on Lomita Mall and the CoDa forecourt.

In the source mesh a small traffic circle protrudes from both directions
of travel. The county image shows uninterrupted paving here. Regrade the
crossing and its four approaches together, keeping the oaks in Serra Grove
and the through path to Sequoia. Distances follow the CoDa survey axes.
"""
import numpy as np
import shapely as sh

from boundary import clip_faces
import coda
from pieces import Pieces

axis = coda.axis
origin = coda.anchor*[1.,0.,1.]


def city(xz):
    return np.asarray(xz)@axis[::2,::2]+origin[::2]


centre = city((51.,53.))
terrain = ('ground/terrain.glb','ground/sol-land-memorial-court-terrain-00.glb',
           'ground/sol-land-oval-terrain-00.glb')
layers = (0,9,150,161,419,479,707,708,1007,1526,1535)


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


# Follow the drainage fall to the east and the short climb south. Both
# ends of the crossing tie into the original walks outside the junction.
way = Profile([-3.,2.,7.,12.,16.85,19.88,23.,30.,35.,39.,43.,47.,51.,55.,59.,65.,71.],
              [45.58,48.78,52.7,56.62,60.],[
    [5.39,5.30,5.30,5.24,5.29,5.27,5.27,5.38,5.27,5.09,4.99,4.96,4.91,4.92,4.98,4.99,4.98],
    [5.36,5.28,5.28,5.21,5.17,5.14,5.12,5.13,5.08,5.02,4.94,4.88,4.84,4.83,4.86,4.87,4.84],
    [5.43,5.37,5.28,5.26,5.18,5.14,5.10,5.04,5.00,4.99,4.97,4.91,4.85,4.82,4.81,4.80,4.80],
    [5.55,5.50,5.37,5.26,5.21,5.19,5.19,5.20,5.16,5.09,5.04,4.99,4.89,4.84,4.85,4.89,4.95],
    [5.65,5.56,5.48,5.36,5.30,5.30,5.25,5.27,5.30,5.23,5.13,5.06,4.99,4.90,4.95,5.00,5.06]])
drive = Profile(way.x[8:15],[32.,36.,40.,43.,45.58],[
    [3.78,3.94,4.31,4.63,4.74,4.77,4.80],
    [3.83,4.26,4.55,4.78,4.91,4.95,4.96],
    [4.46,4.62,4.82,4.93,4.96,4.96,5.00],
    [4.95,4.91,4.97,4.96,4.95,4.94,5.02],
    way.levels[0,8:15]])
grove = Profile(way.x[4:7],[60.,64.,68.,73.,79.,85.,91.],[
    way.levels[-1,4:7],[5.47,5.46,5.39],[5.54,5.51,5.38],[5.48,5.48,5.35],
    [5.41,5.43,5.35],[5.37,5.38,5.35],[5.43,5.39,5.37]])
mall = Profile(way.x[10:16],[60.,64.,72.,79.,85.,91.],[
    way.levels[-1,10:16],[5.18,5.11,5.07,5.00,5.03,5.12],
    [5.22,5.10,5.12,5.11,5.12,5.16],[5.30,5.16,5.11,5.14,5.20,5.19],
    [5.36,5.28,5.18,5.25,5.31,5.31],[5.36,5.32,5.26,5.31,5.36,5.42]])
verge = Profile([65.,68.,71.],[60.,64.,72.],[
    [5.00,5.03,5.06],[5.12,5.15,5.18],[5.16,5.20,5.24]])
# A narrow break in the hedge opens onto the bike court. Bridge both
# seams here, leaving the original pad and the rise at its back intact.
gate = Profile([65.,68.,71.],[72.,75.,79.],[
    [5.16,5.20,5.24],[5.173,5.247,5.30],[5.19,5.22,5.32]])
profiles = (way,drive,grove,mall,verge,gate)
patch = sh.union_all([p.area for p in profiles])
cut = sh.Polygon(city(patch.exterior.coords))
outside = sh.box(*cut.bounds).buffer(180.).difference(cut)


def grade(x,z):
    x,z = np.broadcast_arrays(x,z)
    value = way.height(x,z)
    # A single precision city coordinate can fall a fraction of a
    # millimetre across a boundary when brought back into the local axes.
    for profile in profiles[1:]:
        a,b,c,d = profile.area.bounds
        inside = (x>=a-.0004)&(x<=c+.0004)&(z>=b-.0004)&(z<=d+.0004)
        value = np.where(inside,profile.height(x,z),value)
    return value


def excavate(v,ix):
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


def install(scene):
    import lomita_corner
    fixtures = Pieces(origin,axis)
    lomita_corner.street_fittings(fixtures)
    scene.overlay(None,lomita_corner.surfaces(),'ground','Jane Stanford Way at Lomita')
    scene.overlay(None,fixtures.finish(),'buildings','Lomita street fittings')
    scene.overlay(None,lomita_corner.parking(),'buildings','Math Corner bicycle racks')


def pedestrian(ni,mid):
    """Asphalt in the hedge bay and the two mouths of the bike route.

    The source also uses this material on traffic lanes. Without a
    distinction the planner leaves the bike route to hop two curbs, or
    sends people from the hedge opening around to the far entrance.
    """
    x,_,z = coda.local(mid).T
    if ni==419:
        return (x>65.)&(x<91.)&(z>71.)&(z<92.)
    return (x> -16.85)&(x<98.)&(z>47.8)&(z<56.88)


def planting(plant,keys):
    """Keep the oak trunks, open the two drives and the bike parking."""
    near = np.flatnonzero((abs(plant[:,0]-centre[0])<81.)&
                          (abs(plant[:,2]-centre[1])<81.))
    if not len(near):
        return plant
    x,_,z = coda.local(plant[near,:3]).T
    tags = plant[near,7]
    # The planting file reads the rows of cycle stands as identical
    # saplings. The survey has dense returns on the hedge but none above
    # these rows. A cedar is also standing in the CoDa service entrance.
    skip = ((tags==keys['young_tree_0'])&(x>72.)&(x<88.)&(z>77.)&(z<93.))
    skip |= (tags==keys['deodar_cedar_1'])&(np.hypot(x-46.56,z-43.57)<.045)
    # Follow the north hedge's spiral and the separate straight return
    # south of the opening. In the source the tips nearly touch over
    # the path, closing the gap in the routing grid.
    hedge = np.isin(tags,[keys['hedge_'+i] for i in '012'])
    curve = hedge&(x>65.)&(x<80.)&(z>72.)&(z<75.83)
    z[curve] = np.interp(x[curve],[65.,69.,73.,75.,77.,79.,80.],
                        [73.47,73.44,73.76,73.92,74.33,75.58,76.55])
    top = hedge&(x>63.8)&(x<69.4)&(z>76.)&(z<83.)
    x[top] = 67.68+.437*(x[top]-66.61)
    z[top] = 77.55+.80*(z[top]-76.19)
    fit = sh.contains_xy(patch,x,z)
    # Place the former apron shrubs in the bed inside the curve.
    shrubby = np.isin(tags,[keys[k] for k in ('shrub_fine_0','shrub_fine_1','juniper_1')])
    border = fit&shrubby&(x>40.)&(x<49.5)&(z>38.)
    z[border] = 37.47+(z[border]-38.)*.53
    plant[near[border],3:6] *= .71
    low = fit&(tags==keys['groundcover_0'])&(x>42.)&(z<36.55)
    z[low] = 36.21+(z[low]-32.)*.37
    # Preserve the date palm on the east side of the bike path, fitting
    # its canopy to the smaller crown visible in the overhead image.
    palm = fit&(tags==keys['canary_island_date_palm_1'])
    plant[near[palm],3] *= .72
    plant[near[palm],4:6] *= .57
    # Allow the undergrowth beside Sequoia to grow up to the walk.
    side = fit&(x>16.85)&(x<23.)&(z>60.)
    left = side&(x<19.88)
    x[left] = 16.85+(x[left]-16.85)*.66
    x[side&~left] = 23.-(23.-x[side&~left])*.69
    moved = curve|top|low|side|border
    plant[near[moved],0],plant[near[moved],2] = city(np.column_stack([x[moved],z[moved]])).T
    plant[near[fit],1] = grade(x[fit],z[fit])-.028
    return np.delete(plant,near[skip],axis=0)
