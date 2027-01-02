"""Join the campus and city surveys in the local street coordinate frame.

The city is close to a plane here. The Arboretum slopes down to the southeast.
Retain the measured slopes and the separation of road markings, curbs and
paths. Taper the change of vertical datum below the tree line along El Camino.
"""
import json
import subprocess

import numpy as np
import shapely as sh

from source import work
from streetscape import faces as pieces, palo
from college_terrace import Yale

outline = np.array(json.loads(subprocess.check_output(
    ['node','--input-type=module','-e',
     "import{campusBoundary as b} from './src/campusBoundary.js'; console.log(JSON.stringify(b))"],cwd=work)))
campus=sh.Polygon(outline)
if not campus.is_valid:
    raise ValueError(sh.is_valid_reason(campus))
walk=sh.LineString(outline[:-2])
sh.prepare(campus)
sh.prepare(walk)
# Find the horizontal part of Stanford Avenue and both angled runs.
elbows=np.flatnonzero((outline[1:,1]==outline[:-1,1]) & (outline[1:,1]>1500) &
                        (outline[1:,0]<outline[:-1,0]))
terrace_edge=outline[elbows[0]+1:-2]
(west,elbow),(amherst,turn),(tail,bottom)=terrace_edge
avenue_slope=(turn-elbow)/(west-amherst)
lot_slope=(tail-amherst)/(bottom-turn)
yale=Yale(elbow)
survey=campus.difference(palo.seam).difference(yale.seam)
seams=sh.MultiLineString([walk,palo.seam.exterior,yale.seam.exterior])
sh.prepare(survey)
sh.prepare(seams)
south_edge=outline[(outline[:,1]>=1404)&(outline[:,1]<=elbow)&(outline[:,0]>west)]
# Limit the extra terrain work to the width of the graded slope.
west_limit=amherst-210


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


# Heights sampled from the bare campus surface at the actual sidewalk
# boundary, including both bends of Quarry Road and both sides of the
# Arboretum / Quarry junction. The hospital and mall have different datums.
quarry_profile=np.array([
 (-1106,-1050,3.5),(-1085,-839,4.2),(-1065,-644,4.44),
 (-1060,-619,4.54),(-1056,-594,4.59),(-1051,-569,4.65),
 (-1047,-544,2.94),(-1042,-519,2.81),(-1037,-494,2.79),
 (-1027,-479,2.84),(-1015.674,-463.345,2.86),
 # Across Arboretum, around the store and back to the sidewalk.
 (-1036.534,-452.378,3.22),(-1059.138,-442.708,3.51),
 (-1081.257,-434.743,3.48),(-1094.738,-429.304,3.56),
 (-1151.013,-407.338,3.88),(-1164.305,-385.251,3.52),
 (-1161.044,-366.792,3.21),(-1133.859,-297.163,4.23),
 (-1130.139,-288.871,4.35),(-1106.501,-296.008,3.87),
 (-1058.048,-311.939,3.95),(-1022.208,-324.553,3.74),
 (-1001.023,-326.375,3.53),(-966.209,-335.195,2.90),
 (-964,-324,2.71),(-959,-295,3.01),(-955,-266,3.1),
 (-950,-237,3.25),(-945,-208,3.37),(-940,-180,3.51),(-922,-187,3.09),
 (-904,-194,3.13),(-886,-202,3.07),(-862,-211,2.94),
 (-839,-220,2.92),(-815,-229,2.83),(-792,-238,2.87),(-768,-247,2.64),
 (-742,-251,2.53),(-695,-249,2.04),(-658,-247,1.69),
 (-620,-245,1.72),(-583,-242,1.36),(-545,-240,.9),
 (-508,-238,1.13),(-470,-235,.86),(-431,-232,.55),
 (-393,-229,.06),(-376,-206,-.14)
])


def quarry_offset(x,z):
    # Use the nearest point *on the survey line*. The level difference
    # tapers off under the groves over roughly a hundred metres.
    x,z=np.broadcast_arrays(x,z)
    idx=np.flatnonzero((x> -1330)&(x< -335)&(z< -88))
    result=np.zeros(x.shape)
    if not idx.size:
        return result
    u,v=x.flat[idx],z.flat[idx]
    best=np.full(idx.size,147.**2)
    height=np.zeros(idx.size)
    for a,b in zip(quarry_profile,quarry_profile[1:]):
        X,Z,Y=a
        dx,dz,dy=b-a
        t=np.clip(((u-X)*dx+(v-Z)*dz)/(dx*dx+dz*dz),0,1)
        r=(u-X-t*dx)**2+(v-Z-t*dz)**2
        keep=r<best
        height[keep]=Y+dy*t[keep]
        best[keep]=r[keep]
    result.flat[idx]=(.105-height)*(1.-fade((np.sqrt(best)-7.)/137.))
    return result


# Bare earth samples along the southern join, in the campus height datum.
# Each profile follows one side of the elbow in campusBoundary.js. Keep the
# heights of the common corners identical so that the two corrections meet.
camino_profile=np.array([
    (1404,-4.62),(1500,-5.33),(1600,-5.84),(1680,-5.99),(1720,-6.22),
    (1760,-6.40),(1800,-6.54),(1860,-6.28),(1900,-6.51),(1960,-6.77),
    (2040,-6.90),(2080,-7.09),(2110,-7.42),(2140,-7.07)])
avenue_profile=np.array([
    (808.903,-7.07),(834,-7.02),(875,-6.87),(918,-6.70),(945,-6.55),
    (995,-6.37),(1040,-6.33),(1110,-6.24),(1153,-6.07),(1180,-5.96),
    (1215,-5.73),(1250,-5.58),(1285,-5.46),(1320,-5.27),(1355,-5.02),
    (1390,-4.81),(1425,-4.47),(1460,-4.03),(1495,-3.57),(1530,-3.16),
    (1565,-2.77),(1600,-2.4),(1635,-1.84),(1670,-1.28),(1705,-.79),
    (1740,-.09),(1775,.64),(1810,1.16),(1845,1.68),(1880,2.52),
    (1915,3.11),(1950,3.73),(1985,4.51),(2011,5.06)])
amherst_profile=np.array([
    (turn,5.06),(2230,4.17),(2250,5.49),(2270,7.11),(2290,8.14),
    (2310,8.19),(2330,7.86),(2350,7.39),(2370,7.1),(2390,5.67),
    (2410,6.99),(2430,7.14),(2450,8.61),(2470,10.04),(2490,11.0),
    (2510,11.42),(2530,12.41),(2550,13.33),(2570,13.76),(2590,14.37),
    (2610,14.98),(2630,15.06),(2650,11.35),(2670,10.71),(2690,9.86),
    (2710,9.8),(2730,10.62),(2750,10.92),(2770,12.55),(2790,11.88),
    (bottom,11.12)])


def terrace_distance(x,z):
    """Distance into campus from the clipped road and the back of the lots."""
    lane=elbow+np.clip(west-x,0.,west-amherst)*avenue_slope
    back=amherst+np.maximum(0.,z-turn)*lot_slope
    return np.hypot(np.maximum(0.,back-x),np.maximum(0.,lane-z))


def southern_rise(x,z):
    """Blend the three height profiles into the source slopes only once.

    The street runs along the campus survey until Amherst. A single offset
    over the full width would leave a six-metre drop at Wellesley and a
    fifteen-metre rise behind the last gardens.
    """
    edge=np.interp(z,south_edge[:,1],south_edge[:,0])
    depth=np.minimum(np.maximum(0.,edge-x),terrace_distance(x,z))
    soil=np.interp(z,*camino_profile.T)
    along=-x+np.maximum(0.,z-turn)*lot_slope
    soil+=(np.interp(along,*avenue_profile.T)-avenue_profile[0,1])*fade((z-1810.)/320.)
    soil+=np.interp(z,*amherst_profile.T)-amherst_profile[0,1]
    return (.105-soil)*(1.-fade((depth-22.)/184.))


def offset(x,z):
    x,z=np.broadcast_arrays(x,z)
    verge=-410.-.157*z-x
    road=np.interp(z,*datum_line.T)
    rise=(.105-road)*(1.-fade((verge-16)/113))*fade((z+250.)/52)
    idx=np.flatnonzero((z>1453)&(x>west_limit))
    if idx.size:
        rise=np.asarray(rise)
        east,south=x.flat[idx],z.flat[idx]
        rise.flat[idx]+=(southern_rise(east,south)-rise.flat[idx])*fade((south-1453.)/150.)
    north=fade((-z-17.)/143.)
    rise=rise*(1.-north)+north*quarry_offset(x,z)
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


def galvez_approach(v,name):
    """Align the two road decks, refuge and walks above the verge.

    Independently sampled campus road, path and terrain triangles can
    depart by more than 30 cm at this corner. Fit them to a common grade
    through the two slip lanes, fading back into the surveyed hillside.
    """
    x,y,z=v['p'].T
    pick=np.flatnonzero((x>-578)&(x< -513)&(z>614)&(z<764))
    if not len(pick):
        return
    X,Z=x[pick],z[pick]
    weight=fade((X+578)/40)*fade((Z-614)/36)*fade((764-Z)/25)
    height={
        'grass':.064, 'earth':.084, 'compacted earth':.078,
        'ground_fdd80779':.167,
        'ground_24d9db6a':.121, 'ground_c61548b2':.121,
        'ground_268dde80':.132, 'ground_1e9f5329':.133,
        'ground_a76e1f4d':.149, 'ground_cf5abbcb':.165,
    }.get(name)
    if height is None:
        return
    y[pick]+=(height-y[pick])*weight
    if name in ('ground_24d9db6a','ground_c61548b2','ground_268dde80','ground_1e9f5329'):
        tint=np.array([.589,.605,.681])
        v['c'][pick,:3]=np.rint(v['c'][pick,:3]*(1.+(tint-1.)*weight[:,None]))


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


def clip_faces(v,indices_to_clip,region):
    """Intersect survey triangles with a horizontal footprint.

    Carry normals, material indices and texture coordinates through each
    cut in the original triangle's barycentric frame. Return only the new
    triangles so terrain and plaza callers can share this operation.
    """
    edge=[]
    for indices in indices_to_clip:
        t=v[indices]
        p=t['p'][:,[0,2]].astype('f8')
        basis=p[1:]-p[0]
        if abs(np.linalg.det(basis))<1.e-8:
            if sh.contains_xy(region,*p.mean(axis=0)):
                edge.append(t)
            continue
        bary=np.linalg.inv(basis)
        for q in pieces(region.intersection(sh.Polygon(p))):
            uv=(q-p[0])@bary
            if np.linalg.det(uv[1:]-uv[0])<0:
                uv=uv[::-1]
            weights=np.column_stack((1.-uv.sum(1),uv))
            r=np.empty_like(t)
            for field in ('p','uv','n','c'):
                m=weights@t[field]
                r[field]=np.rint(m) if field in ('n','c') else m
            edge.append(r)
    return np.concatenate(edge) if edge else v[:0]


# The divided deck at the College Terrace edge has separate painted
# edges, gutters and paths. Fit all layers, including the far curb,
# against the same section instead of levelling only the road triangles.
terrace_levels = {
    'grass':-.034, 'earth':-.034,
    'ground_c61548b2':0., 'ground_268dde80':.004, 'ground_1e9f5329':.008,
    'ground_cf5abbcb':.016, 'ground_eb1b81ca':.021,
    'ground_a76e1f4d':.136, 'ground_3abfe81c':.146,
}


def avenue_grade(x,y,z,name):
    target=terrace_levels.get(name)
    if target is None:
        return
    band=np.flatnonzero((x<west+5.)&(x>amherst-37.)&(z>elbow-34.))
    if not len(band):
        return
    u,t=x[band],z[band]
    depth=terrace_distance(u,t)
    along=1.-fade((t-turn-.3)/4.)
    blend=fade((west+5.-u)/10.)*(1.-fade((depth-.12-10.*along)/(14.+5.*along)))
    if name in ('grass','earth'):
        # Expose lawn under the path verge and behind the back gardens.
        level=.105+(target-.105)*along*(1.-fade((depth-5.7)/4.8))
    else:
        level=target
    y[band]+=(level-y[band])*blend


def cut(v,ix,name):
    """Retain inside faces. Split crossings with original interpolated UVs."""
    x,y,z=v['p'].T
    probe=(x>west_limit)&(z>-1150)&(z<2900)
    if not probe.any():
        return v,ix
    y[probe]+=offset(x[probe],z[probe])
    if name in ('grass','earth'):
        # Depressions near Serra and Stanford Avenue come up
        # against flat city turf. Finish the bank over the last few metres.
        lip=np.flatnonzero(((x> -718)&(x< -696)&(z>1720)&(z<1754)) |
                           ((x> -814)&(x< -790)&(z>2081)&(z<2106)))
        if len(lip):
            depth=np.interp(z[lip],south_edge[:,1],south_edge[:,0])-x[lip]
            y[lip]+=(.105-y[lip])*(1.-fade((depth-.26)/10.))
    avenue_grade(x,y,z,name)
    # The raised landing at the Wellesley return can otherwise create
    # an unwalkable step half a metre past the first row of cut vertices.
    if name=='ground_3abfe81c':
        landing=np.flatnonzero((x> -1093)&(x< -1060)&(z>=2133)&(z<=2140))
        y[landing]+=(.139-y[landing])*fade((z[landing]-2133.)/5.)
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
    extra=clip_faces(v,ix[mixed],survey)
    if not len(extra):
        return v,ix[keep]
    # Adjacent clipped edges have the same world position. Snap only a
    # narrow outside strip, avoiding an abrupt change in the street grade.
    a,b,c=extra['p'].T
    ends=sh.distance(walk,sh.points(a,c))<.0003
    if name not in ('ground_d6dbdbbe','ground_4afa2c9e'):
        b[ends]=border_height(name)
        if name in terrace_levels:
            road=ends & (a<west-.001) & (c<=turn+.001)
            b[road]=terrace_levels[name]
        if name=='ground_3abfe81c':
            b[ends & (a> -1093) & (a< -1060) & (c>2139.)]=.139
    if c.max()>2103 and c.min()<2141:
        yale.join(a,b,c,name)
    result=np.vstack((ix[keep],np.arange(len(v),len(v)+len(extra),dtype='<u4').reshape((-1,3))))
    return np.concatenate([v,extra]),result
