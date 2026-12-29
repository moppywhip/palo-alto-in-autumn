"""Join the campus and city surveys in the local street coordinate frame.

The city is close to a plane here. The Arboretum slopes down to the southeast.
Retain the measured slopes and the separation of road markings, curbs and
paths. Taper the change of vertical datum below the tree line along El Camino.
"""
import json
import subprocess

import numpy as np
import shapely as sh
from shapely.ops import triangulate

from source import work
from streetscape import palo

outline = np.array(json.loads(subprocess.check_output(
    ['node','--input-type=module','-e',
     "import{campusBoundary as b} from './src/campusBoundary.js'; console.log(JSON.stringify(b))"],cwd=work)))
campus=sh.Polygon(outline)
if not campus.is_valid:
    raise ValueError(sh.is_valid_reason(campus))
walk=sh.LineString(outline[:-2])
sh.prepare(campus)
sh.prepare(walk)
survey=campus.difference(palo.seam)
seams=sh.MultiLineString([walk,palo.seam.exterior])
sh.prepare(survey)
sh.prepare(seams)


def belongs(x,z):
    return sh.contains_xy(campus,x,z)


# Height of the undisturbed soil along the outside of El Camino. These are
# sampled in metres from the source terrain, south toward Page Mill.
datum_line=np.array([[-235,-.03],[-200,.27],[-156,.26],[-88,.07],[-49,.16],
                     [-6,.25],[26,.28],[45,.21],[88,-.67],[160,-1.07],
                     [233,-1.36],[330,-2.47],[415,-2.73],[490,-2.82],
                     [600,-3.04],[672,-3.16],[796,-3.48],[932,-3.55],
                     [1140,-4.06],[1410,-4.62],[1630,-5.86],[1820,-6.1]])


def fade(value):
    t=np.clip(value,0.,1.)
    return t*t*(3.-2.*t)


def offset(x,z):
    x=np.asarray(x)
    z=np.asarray(z)
    verge=-410.-.157*z-x
    road=np.interp(z,*datum_line.T)
    rise=(.105-road)*(1.-fade((verge-16)/113))*fade((z+250.)/52)*(1.-fade((z-1614)/210.))
    # Quarry extends between the main corner and the medical campus.
    # Bring the south side of the crosswalks to the same height as the mall.
    north=np.interp(x,[-996,-920,-751,-683,-650,-580,-409,-381],
                    [-.47,-.02,.49,.48,.62,.86,.33,.02])
    quarry=(.105-north)*fade((x+1098)/168)*fade((-z-124)/110)
    rise+=quarry*(1.-fade((-z-390.)/190.))
    # Keep the center of Palm Drive level through the two masonry portals.
    lane=z-46.817+.423*(x+470.195)
    palm=(.119-.091)*fade((x+610)/74.)
    return rise*(1.-fade((x+612.)/147)*(1.-fade((np.abs(lane)-17.)/31)))+palm*(1.-fade((np.abs(lane)-17.)/31))


def border_height(name):
    # Match the corresponding face at the joint. Keep each paint layer
    # separate even at the two tips of a border triangle.
    return {'ground_ddfad42e':.124,'ground_eb1b81ca':.131,
            'ground_3abfe81c':.216,'ground_a76e1f4d':.188,
            'ground_268dde80':.134,'ground_c61548b2':.104,
            'ground_24d9db6a':.168}.get(name,.105)


def palm_approach(v,name):
    # The two portals and the Palo Road refuge lie on a gentle table.
    # The source lawns, base terrain and thin asphalt overlays are not
    # co-tessellated. Bring both banks to the correct layer throughout
    # the transition instead of moving just the cut ends.
    x,y,z=v['p'].T
    cand=np.flatnonzero((x< -524)&(x> -599)&(z>20)&(z<138))
    if not len(cand):
        return
    x,z=x[cand].astype(float),z[cand].astype(float)
    lane=z-46.817+.423*(x+470.195)
    k=fade((x+599)/29)*(1.-fade((np.abs(lane)-22)/18))
    a=(x+551.38)*.9182-(z-69.13)*.3962
    b=(x+551.38)*.3962+(z-69.13)*.9182
    if name=='ground_a76e1f4d':
        # Drop the bike path to street level at the driveway.
        height=.127+.061*fade((np.abs(a)-8.8)/3.)
    elif name in ('ground_d6dbdbbe','ground_3abfe81c'):
        # The vertical inside and outside faces use repeated plan
        # coordinates. Preserve the height of the lip outside the ramps.
        coord=np.round(np.column_stack([x,z])*1000).astype('i4')
        _,idx=np.unique(coord,axis=0,return_inverse=True)
        base=np.full(len(cand),1000.)
        idx=idx.reshape(-1)
        np.minimum.at(base,idx,y[cand])
        rise=np.minimum(.122,np.maximum(0,y[cand]-base[idx]))
        height=.114+rise
        drop=(1.-fade((np.abs(a)-9.2)/.65))*(1.-fade((np.abs(b)-2.2)/.6))
        height=height*(1.-drop)+.115*drop
    elif name=='grass':
        height=.082
    elif name=='earth':
        height=.103
    else:
        height=border_height(name)
    y[cand]=y[cand]*(1.-k)+height*k


def pieces(geometry):
    if geometry.is_empty:
        return
    if geometry.geom_type=='Polygon':
        if geometry.area<1e-10:
            return
        pts=np.asarray(geometry.exterior.coords)[:-1]
        if len(pts)==3:
            yield pts
        elif geometry.area>=geometry.convex_hull.area-1e-10:
            for j in range(2,len(pts)):
                yield pts[[0,j-1,j]]
        else:
            for tri in triangulate(geometry):
                if geometry.covers(tri.representative_point()):
                    yield np.asarray(tri.exterior.coords)[:3]
    elif hasattr(geometry,'geoms'):
        for member in geometry.geoms:
            yield from pieces(member)


def cut(v,ix,name):
    """Retain inside faces. Split crossings with original interpolated UVs."""
    x,y,z=v['p'].T
    probe=(x> -1160)&(z>-1150)&(z<2900)
    if not probe.any():
        return v,ix
    y[probe]+=offset(x[probe],z[probe])
    in_zone=np.ones(len(v),bool)
    in_zone[probe]=sh.contains_xy(survey,x[probe],z[probe])
    inside=in_zone[ix]
    keep=inside.all(axis=1)
    mixed=inside.any(axis=1)&~keep
    # A long road face can cross a concave corner in the edge even with
    # all three corners on the same side. Test it against the actual line.
    near=probe[ix].any(axis=1)&~mixed
    if near.any():
        candidates=np.flatnonzero(near)
        coords=v['p'][ix[candidates]][:,:,[0,2]]
        lo,hi=coords.min(1),coords.max(1)
        bounds=sh.box(lo[:,0],lo[:,1],hi[:,0],hi[:,1])
        hits=sh.intersects(seams,bounds)
        mixed[candidates[hits]]=True
        keep[mixed]=False
    if not mixed.any():
        return v,ix[keep]
    edge=[]
    for indices in ix[mixed]:
        t=v[indices]
        p=t['p'][:,[0,2]].astype('f8')
        basis=p[1:]-p[0]
        if abs(np.linalg.det(basis))<1.e-8:
            if sh.contains_xy(survey,*p.mean(axis=0)):
                edge.append(t)
            continue
        bary=np.linalg.inv(basis)
        for q in pieces(survey.intersection(sh.Polygon(p))):
            uv=(q-p[0])@bary
            if np.linalg.det(uv[1:]-uv[0])<0:
                uv=uv[::-1]
            weights=np.column_stack((1.-uv.sum(1),uv))
            r=np.empty_like(t)
            for field in ('p','uv','n','c'):
                m=weights@t[field]
                r[field]=np.rint(m) if field in ('n','c') else m
            edge.append(r)
    if not edge:
        return v,ix[keep]
    extra=np.concatenate(edge)
    # Adjacent clipped edges have the same world position. Snap only a
    # narrow outside strip, avoiding an abrupt change in the street grade.
    a,b,c=extra['p'].T
    ends=sh.distance(walk,sh.points(a,c))<.0003
    if name not in ('ground_d6dbdbbe','ground_4afa2c9e'):
        b[ends]=border_height(name)
    result=np.vstack((ix[keep],np.arange(len(v),len(v)+len(extra),dtype='<u4').reshape((-1,3))))
    return np.concatenate([v,extra]),result
