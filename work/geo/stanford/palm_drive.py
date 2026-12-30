"""Palm Drive from the Oval at Roth Way to the Campus Drive crossing.

The source linework cuts through the road where adjacent asphalt faces
have different cross slopes. Use the road mesh under every stroke, even
inside a letter. The longitudinal axis increases towards Palo Alto.
"""
import numpy as np
import shapely as sh
from road_letters import stencil

origin=(-1968.68675,693.45)
bearing=-.408504
white=0xede9d9
yellow=0xedbf58


def uncover(part,name,vertices,ix,oval):
    # Preserve the original curbs, stop bars and lettering on the
    # connecting roads. Restrict paint removal to these two survey slots.
    if name=='ground_23cfc1da' and part in (1517,1518,1522,1525):
        centers=oval.local(vertices['p'][ix].mean(1))
        x,z=centers.T
        red=vertices['c'][ix[:,0],0]
        stripe=(red==200)&(x<867.2) if part in (1517,1522) else (red==221)&(x<839.324)
        ix=ix[~(stripe&(x>523.)&(abs(z)<8.1))]
    if name=='ground_cf5abbcb' and part in (290,291):
        x,z=oval.local(vertices['p'][ix].mean(1)).T
        change=(x>863.)&(x<870.56)&(abs(z)<.5)&(vertices['c'][ix[:,0],0]==218)
        ix=ix[~change]
    return ix


def middle(x):
    # Fitted at the crowns of the road where the curb lines change bearing.
    return np.interp(x,[530.,642.,839.32,857.],[-1.04,-1.111,-.481,-.218])


def plant_beds(x,z,tags,keys,models,keep,width,height):
    """Keep the spreading groundcover inside the two strips of Palm Drive.

    The planting file describes centres. Some of its near meshes spread
    another metre beyond that point and hid the kerb and bike lane. Use the
    full radius of both LODs, even where the model is not circular.
    """
    i=keys['groundcover_0']
    c,s=np.cos(bearing),np.sin(bearing)
    u=(x-origin[0])*c+(z-origin[1])*s
    v=(z-origin[1])*c-(x-origin[0])*s
    bed=keep&(tags==i)&(u>519.)&(u<1564.)&(abs(v)<13.)
    # Curb returns and the tactile landings at Roth and Museum ways.
    keep[bed&((u<np.where(v<0,533.42,536.5))|((u>638.)&(u<660.24)))]=False
    bed &= keep
    at=u[bed]
    axis=[527.,642.,730.,781.,839.,869.,947.,1031.,1108.,1207.,1298.,1410.,1535.]
    # Distance from the Oval axis to the inside and outside edge of each
    # bed. Samples follow the kerb line, including the offset at Campus.
    def edge(a,b):
        return np.where(v[bed]<0,np.interp(at,axis,a),np.interp(at,axis,b))
    inner=edge([7.91,7.95,7.66,7.55,7.52,7.32,7.31,7.73,8.06,8.19,7.53,7.63,7.66],
               [5.77,5.76,5.98,6.11,6.23,6.58,6.66,6.28,6.29,6.19,6.48,6.39,6.41])
    outer=edge([11.57,11.57,11.68,11.69,11.72,12.,11.98,11.96,11.99,12.05,12.,11.63,11.18],
               [9.99,10.34,10.41,10.39,10.34,10.33,10.45,10.85,10.94,11.31,10.83,10.41,10.04])
    # Retain the stagger and the gaps in each row.
    width[bed]*=.932
    height[bed]*=.688
    r=width[bed]*models[i][2]+.048
    assert np.all(inner+2*r<outer)
    t=np.clip((abs(v[bed])-inner+.894)/(outer-inner+1.112),0.,1.)
    inset=inner+r+(outer-inner-2*r)*t
    delta=np.copysign(inset,v[bed])-v[bed]
    x[bed]-=delta*s
    z[bed]+=delta*c


def symbol(stroke,x,z,direction):
    # Letter coordinates run left to right and top to bottom as seen by
    # an approaching rider. Offset z follows the local road centre.
    def orient(p):
        u=x-direction*p[:,1]
        return np.column_stack((u,z+middle(u)+direction*p[:,0]))
    return sh.transform(stroke,orient)


def word(text,x,z,direction,width=2.34,height=2.46):
    pitch=width/len(text)
    for i,glyph in enumerate(stencil(text)):
        scaled=sh.transform(glyph,lambda p:(p-.5)*[.807*pitch,height]+[(i+.5)*pitch-width*.5,0])
        yield symbol(scaled,x,z,direction)


def cycle():
    # Two wheels, seatpost, diamond frame, stem, saddle and drop bars.
    def stroke(points,width=.079):
        return sh.LineString(points).buffer(.5*width,quad_segs=2,cap_style='round',join_style='round')
    wheels=[sh.Point(x,.179).buffer(.294,quad_segs=10) for x in [-.509,.509]]
    pieces=[rim.difference(rim.buffer(-.083)) for rim in wheels]
    pieces.extend([stroke([(-.509,.179),(-.082,.179),(.245,-.178),(-.197,-.178),(-.509,.179)]),
                   stroke([(-.082,.179),(-.224,-.314)]),stroke([(-.361,-.314),(-.116,-.314)]),
                   stroke([(.509,.179),(.202,-.368),(.453,-.368),(.514,-.304),(.473,-.24)]),
                   sh.Point(-.082,.179).buffer(.085,quad_segs=5)])
    return sh.union_all(pieces)


arrow=sh.Polygon([(-.105,.96),(.105,.96),(.105,-.276),(.377,-.131),(0,-.96),
                  (-.377,-.131),(-.105,-.276)])


def lines():
    # Yellow double stripe and bike lanes. Interrupt the double yellow
    # for the two white rails of the Museum Way crossing.
    def line(start,end,dz,w):
        x=np.array([start,*[v for v in [642.,839.32] if start<v<end],end])
        return sh.LineString(np.column_stack((x,middle(x)+dz))).buffer(w/2,cap_style='flat')

    for side in [-1,1]:
        for a,b in [(532.712,642.769),(646.486,855.884)]:
            yield line(a,b,.15*side,.117),yellow
        start,end=(557.8,642.45) if side<0 else (532.37,611.61)
        for a,b in [(start,end),(659.15,777.57 if side>0 else 804.1)]:
            yield line(a,b,side*4.39,.126),white
        # Short broken lines where a through bike lane crosses turning traffic.
        for a,b in ([(532.74,557.45)] if side<0 else [(611.79,642.77),(777.71,809.64)]):
            for u in np.arange(a,b,3.6576):
                yield line(u,min(u+1.244,b),side*4.39,.128),white
    yield line(804.1,856.2,-3.226,.119),white
    yield line(809.96,855.919,3.16,.115),white
    # Curb-to-curb crosswalk and stop bar by the divided end of the Oval.
    for u,slope in [(528.14,-.021),(531.52,-.021),(642.94,.042),(646.332,.042)]:
        # Run the rails into the flared corners and meet the return
        # of the path. The extended road mesh crops the outside edges.
        z0,z1=middle(u)-8.96,middle(u)+9.05
        yield sh.LineString([(u+z0*slope,z0),(u+z1*slope,z1)]).buffer(.248/2,cap_style='flat'),white
    # The marked walk continues across Museum Way on the Cantor side.
    for z in [-11.74,-14.98]:
        yield sh.LineString([(645.806,z),(653.557,z+.036)]).buffer(.119,cap_style='flat'),white
    yield sh.box(532.45,middle(532.5)-6.722,532.711,middle(532.5)+.21),white
    # Roth Way and Campus Drive both have a STOP in the approach lane.
    for message,x,z,direction,width in [
        ('STOP',536.3,-2.07,-1,2.27),('XING',617.36,2.14,1,1.94),
        ('STOP',729.37,2.14,1,2.28),('AHEAD',741.64,2.14,1,2.40),
        ('STOP',852.86,1.22,1,1.85)]:
        for letter in word(message,x,z,direction,width,1.836 if x>850 else 2.456):
            yield letter,white
    bicycle=cycle()
    for x,z,s in [(540.3,5.462,1),(565.71,-5.398,-1),
                  (801.32,-5.344,-1),(852.11,-4.17,-1)]:
        yield symbol(bicycle,x,z,s),white
        yield symbol(arrow,x+s*3.271,z,s),white


def draw(oval):
    if not oval.streets or np.max(sh.bounds(oval.faces)[:,2])<532:return
    strokes=list(lines())
    # Keep every overlay inside the asphalt footprint and give each
    # point only one coat, including the angled ends at crossings.
    chalk=sh.union_all([p for p,color in strokes if color==white])
    for shape in sh.get_parts(chalk):
        oval.print_on_road(shape,white)
    for shape,color in strokes:
        if color==yellow:
            oval.print_on_road(sh.difference(shape,chalk),yellow)
    # Paired amber reflectors flank the double yellow. Each one follows
    # the local road plane, including where the slope reverses at the bend.
    for a,b in [(533.41,642.16),(647.47,855.37)]:
        for x in np.arange(a,b,2.4384):
            for side in [-1,1]:
                z=middle(x)+.306*side
                oval.marker(x,z)
    for u in np.arange(-4.26,-.38,.213):
        oval.marker(543.98,middle(543.98)+u,white)
