"""B. Gerald Cantor Rodin Sculpture Garden.

The local origin is the back of the Gates of Hell on the top landing.
Positive x follows the front of the wall toward Eve. Positive z faces
the gravel court. Dimensions and relative grades use USGS 3DEP returns.
"""
from functools import lru_cache
import json
from math import sin,cos,tau
import numpy as np
import shapely as sh
from PIL import Image

import cantor
from gltf import Model
from pieces import Pieces, picture, unit
from streetscape import Flatwork
from source import work


basis=np.array([cantor.axis[2],cantor.axis[1],-cantor.axis[0]])
origin=cantor.origin+np.array([-57.576,3.246,-11.297])@cantor.axis
center=np.array([.062,3.807])
stone='rodin limestone'
tread='rodin tread'
bronze='cast bronze'
limestone=(194,184,165)


def ground(node,name,v,ix):
    # Remove both the broad asphalt overlay across the garden and the
    # original misregistered gravel path. Keep adjacent paths.
    if node not in (0,161,419,1007,1469):
        return ix
    u,y,z=cantor.local(v['p']).T
    if node==419 and name=='ground_268dde80':
        court=(u> -87)&(u< -42)&(z> -30)&(z<11.)
        return ix[~court[ix].all(axis=1)]
    if node==1469 and name=='ground_baa596c4':
        apron=(u> -80)&(u< -47)&(z> -24)&(z<15)
        return ix[~apron[ix].all(axis=1)]
    if ((node==1007 and name=='ground_3abfe81c')
            or (node==0 and name=='ground_a76e1f4d')):
        mid_u,mid_z=u[ix].mean(axis=1),z[ix].mean(axis=1)
        on=(mid_z< -21.525)&(mid_z> -37.38)&(mid_u< -51.04)&(mid_u> -86.61)
        circle=(mid_u+97.217)**2+(mid_z+30.315)**2<8.13**2
        cap=(u> -110.)&(u< -50.31)&(z< -23.56)&(z> -38.)
        v['p'][cap,1]=np.minimum(y[cap],upper_fill(u[cap])+.032)
        ix=ix[~(circle|on)]
    if node==161 and name=='grass':
        subgrade(v['p'])
    return ix


@lru_cache(maxsize=1)
def crushed_stone():
    """Seamless pea gravel. Project the same chart across the several paths."""
    n=1024
    rng=np.random.default_rng(531910)
    cell=8
    shape=(n//cell,)*2
    grains=rng.uniform(.06,.94,shape+(2,))
    pigment=rng.normal(0.,23.,shape)
    freckles=rng.uniform(-1.,1.,shape)
    v,u=np.indices((n,n),dtype=np.float32)/cell
    # A little random wobble along the seams between grains.
    u+=rng.normal(0.,.018,(n,n))
    v+=rng.normal(0.,.018,(n,n))
    x,z=np.floor([u,v]).astype('i')
    d0=np.full((n,n),10.,dtype='f')
    d1=d0.copy()
    index=np.empty((n,n),dtype='i')
    for a in (-1,0,1):
        for b in (-1,0,1):
            i,j=(x+a)%shape[0],(z+b)%shape[1]
            p,q=np.moveaxis(grains[i,j],-1,0)
            r=((x+a+p-u)**2+(z+b+q-v)**2).astype('f')
            closer=r<d0
            index[closer]=(i*shape[1]+j)[closer]
            d1=np.where(closer,d0,np.minimum(d1,r))
            d0=np.minimum(d0,r)
    tint=pigment.ravel()[index]
    hot=freckles.ravel()[index]
    edge=np.clip((np.sqrt(d1)-np.sqrt(d0))*5.,0.,1.)
    coarse=rng.normal(0.,9.,(n,n))
    brightness=(.674+edge*.326)*(.982+.00094*coarse)
    albedo=np.dstack([186.+tint+hot*11.,175.+tint+hot*3.,154.+tint-hot*7.])
    albedo=albedo*brightness[:,:,None]+coarse[:,:,None]
    h=edge*.58-d0*.34+.0055*coarse+.12*hot
    dx=np.roll(h,1,axis=1)-np.roll(h,-1,axis=1)
    dz=np.roll(h,-1,axis=0)-np.roll(h,1,axis=0)
    normal=unit(np.dstack([dx,dz,np.full_like(h,.72)]))
    def png(a):
        return picture(Image.fromarray(np.clip(np.rint(a),0,255).astype('uint8')))
    return dict(name='rodin gravel',sheet=png(albedo),relief=png(128+normal*127),
                pbrMetallicRoughness={'roughnessFactor':.876})


def floor_level(u,z):
    # Fine crossfall toward the lawn. The landing under the Gates is
    # level, with a gentle rise to the west end of the gravel garden.
    return (2.615+.0015*np.maximum(0.,-u-78.)+.012*np.maximum(0.,-u-101.)-
            .008*np.maximum(z+7.,0.)+.005*np.maximum(0.,-z-16.))


def upper_fill(u):
    return np.minimum(3.084,2.82+.023*np.maximum(0.,u+96.))


def subgrade(coords):
    # The original grass and its separate soil layer were surveyed
    # independently. A crest up through the steps covers the approach
    # behind the seats. Use the same dip in both layers.
    u,y,z=cantor.local(coords).T
    cap=(u> -111.5)&(u< -50.42)&(z< -21.41)&(z> -42.91)
    coords[cap,1]=np.minimum(y[cap],upper_fill(u[cap]))
    inside=(u> -110)&(u< -50)&(z> -22.)&(z<16.)
    coords[inside,1]=np.minimum(y[inside],floor_level(u[inside],z[inside])-.042)


def garden():
    """Limestone terrace, gravel apron, approach and connection to Lomita."""
    bed=Flatwork(cantor.origin[0],cantor.origin[2],cantor.angle)
    # A row of cypresses separates the gravel court from the
    # upper terrace. The short bridge straddles the planting bed.
    yard=sh.Polygon([(-110.04,-17.78),(-65.68,-17.78),(-64.12,-17.4),
          (-61.394,-16.9),(-59.67,-16.21),(-57.53,-15.22),(-54.42,-13.57),
          (-52.33,-12.07),(-51.14,-11.63),(-50.87,-4.43),(-55.21,-4.56),
          (-57.59,-3.39),(-62.94,-2.64),(-65.99,.85),(-72.79,.85),
          (-74.01,1.076),(-75.18,1.708),(-76.13,2.434),(-77.94,2.816),
          (-80.01,2.514),(-81.24,1.974),(-82.67,1.164),(-84.11,.264),
          (-85.32,-.167),(-86.64,-.558),(-96.99,-.558),(-97.,-6.07),
          (-110.04,-6.07)])
    # Open approach between the large shade trees towards Lomita.
    # The gravel flares around The Three Shades. Ease the edge
    # back into the lawn under the shade tree by the street.
    entry=sh.Polygon([(-71.581,15.322),(-71.599,14.669),(-71.876,13.982),
          (-72.61,13.144),(-73.5,12.748),(-74.853,12.373),(-75.874,11.719),
          (-76.612,10.53),(-76.912,9.201),(-76.798,7.168),(-76.19,5.184),
          (-75.773,3.391),(-76.23,1.59),(-77.02,-1.705),(-62.36,-3.59),
          (-62.54,.86),(-62.69,5.635),(-62.35,8.122),(-62.218,14.977)])
    yard=yard.union(entry).difference(sh.Point(-61.383,-11.235).buffer(7.04,quad_segs=36))
    # Limit triangle extent along the sloped edges and guarantee that
    # both sides of each crossfall break have matching heights.
    for a,b in zip([-111.,-101.,-78.],[-101.,-78.,-48.]):
        for c,d in zip([-20.,-16.,-7.],[-16.,-7.,16.]):
            bed.surface(yard.intersection(sh.box(a,c,b,d)),floor_level,'rodin gravel',0xffffff)
    bed.rise(np.asarray(yard.exterior.coords),lambda u,z:floor_level(u,z)-.292,
              floor_level,'rodin rim',0x97927f)
    yield from paving(bed)


def paving(bed):
    for pos,n,ix,color,m in bed.write():
        if m['name']=='rodin gravel':
            u,_,z=cantor.local(pos).T
            m={**crushed_stone(),'uv':np.stack((u,-z),axis=-1)/2.303}
        yield pos,n,ix,color,m


def asset(filename):
    return Model(work/'assets'/'stanford'/filename)


def artifact(obj,anchor=(0.,0.,0.),yaw=0.):
    axis=pose(yaw)@basis
    start=origin+np.asarray(anchor)@basis
    for i,part,mat in obj.parts():
        data,ix=obj.arrays(part)
        pbr=mat['pbrMetallicRoughness']
        rgb=[round(a**(1./2.2)*255.) for a in pbr['baseColorFactor'][:3]]
        pos=np.einsum('ij,jk->ik',data['POSITION'],axis)+start
        norm=np.einsum('ij,jk->ik',data['NORMAL'],axis)
        yield pos,norm,ix,rgb,{**mat,'uv':data['TEXCOORD_0']}


def steps():
    # Four curved risers, each about 16 cm, with a continuous fan
    # through the top landing. Keep the bridge to the west path level.
    p=Pieces(origin,basis)
    count=160
    angs=np.arange(count+1)*tau/count
    for i in range(4):
        r=6.187+i*.36
        low=-(i+1)*.16 if i<3 else -.91
        high=-i*.16
        inner=0. if i==0 else r-.36
        def vertex(angle,dist,y):
            return center[0]+dist*sin(angle),y,center[1]+dist*cos(angle)
        for j,(a,b) in enumerate(zip(angs,angs[1:])):
            top=vertex(a,r,high)
            end=vertex(b,r,high)
            inside=vertex(a,inner,high)
            last=vertex(b,inner,high)
            p.face([top,end,last,inside],(189,182,167) if i==0 else limestone,tread)
            p.face([vertex(a,r,low),vertex(b,r,low),end,top],(169,161,148),tread)
    # The flat link bridges the two planting beds behind the cypresses.
    p.box((-9.164,3.932),6.99,2.1,-.978,.935,limestone,finish=tread)
    yield from p.finish()


twins=(
    ('Adam',(-2.52,.318,1.746),1.048,1.128),
    ('Eve',(2.846,.329,1.726),.963,.969),
)


def plaque(p,title,x,y,z,w,h,lines=(),dir_x=(1.,0.)):
    face=Image.new('RGB',(512,round(512*h/w)),(53,52,47))
    tan=(226,220,200)
    cantor.typeset(face,'AUGUSTE RODIN',(34,31,271,26),tan,spacing=10)
    cantor.typeset(face,title,(32,92,min(438,len(title)*36),41),tan)
    for j,line in enumerate(lines):
        cantor.typeset(face,line,(32,188+59*j,min(442,len(line)*14),28),tan)
    p.palette(title,face,'bronze inscription')
    p.run([x,z],dir_x,w,y,h,title,.002)


def plinth(p,name,base,width,depth):
    x,y,z=base
    p.box((x,z),width,depth,-.152,y+.141,(195,185,164),finish=stone)
    p.box((x,z),width-.142,depth-.142,y-.015,.016,(168,160,144),finish=stone)
    for s in (-1.,1.):
        p.box((x+s*.5*(width-.06),z),.06,depth,y-.019,.031,limestone,finish=stone)
        p.box((x,z+s*.5*(depth-.06)),width-.12,.06,y-.019,.031,limestone,finish=stone)
    # Small bronze tablets are fixed just under the corner return.
    u=x-width*.352
    v=z+depth*.5+.003
    p.box((u,v),.154,.01,y-.104,.069,(74,69,59),finish=bronze)
    plaque(p,name,u,y-.101,v+.006,.15,.063)


# Bronze name on disk, tablet text, center in the Cantor frame, clockwise
# quarter turns from the Gates, plinth height, width and depth in metres.
# A negative quarter-turn looks toward Lomita. The gallery is level above
# the row of cypresses, while the lower court falls toward the road.
garden_casts=(
    ('Shades','The Three Shades',-73.27,8.82,-1,.191,2.394,1.162),
    ('Meditation','Meditation with Arms',-67.36,1.63,0,.382,.974,.981),
    ('Muse','Meditation without Arms',-66.09,9.52,0,.372,.926,.938),
    ('Martyr','The Martyr',-73.36,-1.53,-1,.387,2.063,1.305),
    ('Prayer','The Prayer',-61.47,-25.62,0,.838,.944,.935),
    ('Cybele','Seated Woman (Cybele)',-66.52,-32.88,-1,1.129,1.22,1.239),
    ('Stone','Fallen Caryatid Carrying Her Stone',-85.66,-2.52,1,.474,1.202,1.181),
    ('Urn','Fallen Caryatid Carrying an Urn',-79.33,1.79,-1,.513,1.174,1.142),
    ('Orpheus','Orpheus',-88.28,-9.1,0,.48,1.18,1.489),
    ('Spirit','Spirit of Eternal Repose',-83.31,-16.72,-1,3.353,.849,.849),
    ('Claude','Monument to Claude Lorrain',-97.86,-7.18,2,2.388,1.425,1.47),
    ('Jules','Jules Bastien-Lepage',-109.08,-19.86,2,1.147,1.255,1.274),
    ('Walking','The Walking Man',-73.23,-29.88,-.69,.422,1.038,1.827),
    ('Torso','Monumental Male Torso',-79.86,-32.92,-1,1.209,1.209,.984),
    ('Jean','Study for Jean d’Aire',-81.79,-25.41,1,.51,.909,.915),
    ('PierreHead','Monumental Head of Pierre de Wissant',-92.09,-32.45,0,1.577,.794,.802),
    ('JeanHead',"Monumental Head of Jean d'Aire",-92.25,-27.55,0,1.538,.756,.757),
)


def pose(yaw):
    return np.array([[cos(yaw),0,sin(yaw)],[0,1,0],[-sin(yaw),0,cos(yaw)]])


def ramp_level(u,v):
    return (2.939+.246*np.clip((u+96.)/9.24,0.,1.)-
            .071*np.clip((-u-105.35)/3.64,0.,1.))


def outdoors():
    for file,title,u,v,turn,height,w,d in garden_casts:
        if v< -21.:
            level=3.185 if u> -86.76 else ramp_level(u,v)
        else:
            level=2.803 if file=='Jules' else floor_level(u,v)
        base=np.array([v+11.297,level-3.246,-u-57.576])
        yield file,title,base,turn*tau/4,height,w,d


def display_bases():
    for file,title,base,angle,h,w,d in outdoors():
        p=Pieces(origin+base@basis,pose(angle)@basis)
        if file=='Spirit':
            # Tapered limestone shaft and flared capital below a square
            # bronze tablet. The label is low enough to read from the path.
            p.pole((0.,0.),-.19,h-.42,.287,limestone,36,.227,finish=stone)
            p.pole((0.,0.),h-.24,.085,.228,limestone,36,.31,finish=stone)
            p.pole((0.,0.),h-.158,.064,.313,limestone,36,.375,finish=stone)
            p.box((0.,0.),w,d,h-.1,.102,(68,65,55),finish=bronze)
            p.box((0.,.276),.207,.023,.578,.113,(60,58,51),finish=bronze)
            plaque(p,title,0.,.591,.292,.192,.09)
            yield from p.finish()
            continue
        if file in ('Cybele','Jules','JeanHead','PierreHead','Torso','Claude'):
            # Two courses, set back slightly from the broader foot.
            step={'Claude':.612,'Torso':.414,'JeanHead':.445,'PierreHead':.434}.get(file,.347)
            p.box((0,0),w+.122,d+.122,-.165,step+.165,limestone,finish=stone)
            p.box((0,0),w+.029,d+.029,step-.007,.02,(146,138,120),finish=stone)
            if file=='Claude':
                p.box((0,0),w+.048,d+.048,h-.476,.029,(159,149,133),finish=stone)
                p.box((0,0),w+.055,d+.055,h-.448,.01,limestone,finish=stone)
        plinth(p,title,(0,h,0),w,d)
        if file=='Martyr':
            # The figure is supported on a thin rectangular block
            # under the torso, with one hand below the top plane.
            p.box((.008,.015),1.13,.494,h-.012,.123,(185,169,139),finish=stone)
        yield from p.finish()


def backing(p):
    # Concealed core, a limestone skin with narrow recessed joints,
    # a small cap and the dedication tablet beside the right leaf.
    p.box((0.,-.539),6.902,1.059,-.075,7.39,(183,173,156),finish=stone)
    rng=np.random.default_rng(70778)
    for k in range(5):
        slab=cantor.cast_panel(rng).resize((640,336),Image.Resampling.LANCZOS)
        p.palette(k,slab,'dressed limestone')
    # Each seam is in the albedo so it keeps its coverage in the mip
    # chain. Deep cracks between separate blocks shimmer at grazing angles.
    for j in range(10):
        h=.732*j
        for side in (-1.,1.):
            for i in range(5):
                x=1.384*(i-2)
                p.run((x,-.539+side*.5375),(side,0.),1.384,h,.732,int(rng.integers(5)))
            p.run((3.46*side,-.539),(0.,-side),1.075,h,.732,int(rng.integers(5)))
    p.box((0.,-.54),6.943,1.095,7.318,.061,(212,202,184),finish=stone)
    p.box((2.259,.023),.242,.058,1.114,.429,(49,53,55),finish=bronze)
    plaque(p,'The Gates of Hell',2.259,1.12,.052,.232,.414,[
        'La Porte de l’Enfer','Modeled 1880–c. 1900','Bronze','Cast in 1981',
        'Fonderie de Coubertin','Saint-Rémy-lès-Chevreuse','France'])


def seat(p,x,z):
    # A flared stem and soft bullnose on the three cast stone seats.
    p.pole((x,z),-.038,.294,.31,(172,162,142),32,end_radius=.344,finish=stone)
    for y,h,r1,r2 in [(.252,.019,.542,.641),(.271,.031,.641,.692),
                       (.302,.052,.692,.713),(.354,.048,.713,.696),
                       (.402,.032,.696,.656),(.434,.012,.656,.601)]:
        p.pole((x,z),y,h,r1,limestone,44,end_radius=r2,finish=stone)


def bench(p):
    # Slats under a curved top rail. Keep the gaps open so sunlight
    # falls through the seat and across the gravel underneath.
    teak='garden teak'
    foot=(107,66,42)
    def timber(x,z,w,d,y,h,color=foot):
        p.box((x,z),w,d,y,h,color,finish=teak)
    for left in (-.928,.928):
        timber(left,.215,.072,.073,-.084,.696)
        timber(left,-.219,.08,.079,-.084,.796)
        timber(left,-.269,.073,.068,.681,.118)
        timber(left,.016,.074,.606,.612,.054,(144,91,55))
        timber(left,-.002,.068,.549,.333,.069)
        for z in (-.217,.217):
            p.tube((left,.367,z), (left+np.sign(left)*.044,.367,z),.008,(97,85,60))
    for z in (-.217,.217):
        timber(0,z,1.834,.047,.356,.072)
    timber(0.,-.244,1.78,.053,.477,.067)
    for i in range(8):
        timber(0.,-.212+i*.061,1.779,.055,.427,.037,
               ((169,111,71),(145,89,55),(158,99,56))[i%3])
    for x in np.linspace(-.816,.816,19):
        top=.928-.134*x*x
        p.tube((x,.526,-.243),(x,top,-.302),.024,(133,82,51),8,finish=teak)
    for x in np.linspace(-.962,.962,27)[:-1]:
        z=x+1.924/26
        p.tube((x,.941-.134*x*x,-.302),(z,.941-.134*z*z,-.302),
               .037,(143,88,54),12,caps=False,finish=teak)
    p.box((0.,-.199),.187,.014,.728,.043,(67,60,44),finish=bronze)


def picnic(p):
    # The seats share the bent tube undercarriage with the tabletop.
    coat=(52,51,45)
    for s in (-1.,1.):
        for a in (-.746,.746):
            points=[(.699,.408),(.699,.189)]
            for i in range(10):
                q=i*tau/36
                points.append((.58+.119*cos(q),.149-.119*sin(q)))
            points.append((.311,.03))
            for i in range(10):
                q=i*tau/36
                points.append((.269-.119*sin(q),.149-.119*cos(q)))
            points.append((.15,.7))
            for (z,y),(v,h) in zip(points,points[1:]):
                p.tube((a,y,s*z),(a,h,s*v),.027,coat,9,caps=False)
            p.box((a,s*.739),.042,.252,.399,.028,coat)
        p.box((0,s*.738),2.095,.309,.42,.041,(83,70,60),finish='perforated table')
        p.box((0,s*.738),1.692,.078,.386,.036,coat)
        p.box((0,s*.183),1.757,.047,.681,.03,coat)
    p.box((0.,0.),2.154,.818,.708,.048,(89,76,64),finish='perforated table')


def furniture():
    for kind,u,v,level,bearing in json.loads((work/'geo/stanford/rodin-seats.json').read_text()):
        axis=np.array([[sin(bearing),0,-cos(bearing)],[0.,1.,0.],[cos(bearing),0,sin(bearing)]])
        p=Pieces(cantor.origin+np.array([u,level,v])@cantor.axis,axis@cantor.axis)
        if kind=='round':
            seat(p,0.,0.)
        elif kind=='teak':
            bench(p)
        elif kind=='table':
            picnic(p)
        else:
            raise ValueError(kind)
        yield from p.finish()


def rail(p,a):
    def point(distance,y):
        x,z=center+[sin(a)*distance,cos(a)*distance]
        return x,y,z
    # Long return loop in stainless steel, sloping by one flight.
    def curve(v,w,h,k):
        for t in np.linspace(.1,1.,10):
            yield (1.-t)**3*v+3*(1.-t)**2*t*w+3*(1.-t)*t*t*h+t**3*k
    points=[(5.674,-.052),(5.674,.289)]
    points.extend(curve(*map(np.array,[points[-1],(5.279,.533),(5.42,1.016),(5.994,.948)])))
    points.append((7.441,.357))
    points.extend(curve(*map(np.array,[points[-1],(7.878,.157),(7.62,-.213),(7.445,-.298)])))
    points.append((7.445,-.731))
    for start,end in zip(points,points[1:]):
        p.tube(point(*start),point(*end),.023,(111,121,124),10,finish='rodin steel rail')


def sculpture_court():
    p=Pieces(origin,basis)
    backing(p)
    for item in twins:
        plinth(p,*item)
    yield from furniture()
    for a in [.849,1.156]:
        rail(p,a)
    yield from p.finish()



def octagon():
    """Opening beside the historic octagonal gallery on the upper court."""
    p=Pieces(cantor.origin,cantor.axis)
    level=3.185
    # Projecting return walls, the nine risers and the broad top landing
    # share a benchmark on the sill of the side door.
    y=4.705
    deep=3.727/9.
    front=-59.16
    for i in range(9):
        top=level+(i+1)*(y-level)/9.
        p.box((front+(i+.5)*deep,-30.48),deep,10.69,level-.39,top-level+.39,
              (191,185,172),finish=tread)
    p.box((-52.429,-30.48),6.008,10.69,2.91,y-2.91,(180,174,160),finish=tread)
    yield from p.finish()


def upper():
    # The raised gallery garden has a compacted gravel centre with a
    # broad aggregate border. The cypress row is against the outer edge.
    bed=Flatwork(cantor.origin[0],cantor.origin[2],cantor.angle)
    walk='rodin tread'
    path=0xb7b6ad
    shape=sh.box(-86.76,-37.41,-58.55,-21.435)
    gravel=sh.box(-84.69,-35.264,-59.082,-25.253)
    y=3.185
    bed.surface(shape.difference(gravel),y,walk,path)
    bed.rise(np.asarray(shape.exterior.coords),2.32,y,'rodin band',0x898579)
    bed.surface(gravel,y,'rodin gravel',0xffffff)
    # The circle of gravel between McMurtry and the two head pedestals.
    circle=sh.Point(-97.217,-30.315)
    pool=circle.buffer(5.326,quad_segs=28)
    outside=circle.buffer(8.133,quad_segs=28)
    # Follow the existing narrow path from Roth. The round rim eases
    # into the cypress walk on the side closest to the museum.
    link=sh.box(-108.99,-32.569,-102.8,-30.865)
    section=sh.box(-96.,-33.84,-86.76,-26.776).union(outside).union(link)
    flat=section.difference(pool)
    for a,b in zip([-109.,-105.35,-96.],[-105.35,-96.,-86.76]):
        for piece,name,rgb in [(flat,walk,path),(pool,'rodin gravel',0xffffff)]:
            bed.surface(piece.intersection(sh.box(a,-39.,b,-21.)),ramp_level,name,rgb)
    bed.rise(np.asarray(section.exterior.coords),2.32,ramp_level,'rodin band',0x898579)
    yield from paving(bed)


def side_entry():
    p=Pieces(cantor.origin,cantor.axis)
    limestone=(190,179,155)
    plaster='sandstone'
    for s in (-1.,1.):
        v=-30.48+s*5.54
        p.box((-54.38,v),9.55,.39,2.38,2.98,limestone,finish=plaster)
        p.box((-54.38,v),9.569,.423,5.36,.063,(196,187,167),finish=plaster)
        rail=(105,109,103)
        p.tube([-59.106,4.091,v-.28*s],[-55.4,5.586,v-.28*s],.025,rail,10)
        for u in [-58.79,-57.13,-55.86]:
            t=4.091+(u+59.106)*.403
            p.tube([u,t,v-.28*s],[u,t-.146,v-.252*s],.015,rail,8)
            p.tube([u,t-.146,v-.252*s],[u,t-.146,v-.176*s],.015,rail,8)
    yield from p.finish()
    # Steel and glass side doors, with a broad transom over the pair.
    p=Pieces(cantor.origin+np.array([-50.294,4.705,-31.89])@cantor.axis,basis)
    def leaf(x,y,w,h,depth,rgb,mat='cast steel',gauge=.032):
        p.box((x,depth),w,gauge,y,h,rgb,finish=mat)
    grey=(60,68,74)
    lead=(36,41,45)
    glass=(80,99,103)
    leaf(0.,0.,2.934,4.384,.048,(35,39,43),gauge=.127)
    for d in (-1.,1.):
        leaf(d*.68,.258,1.213,2.286,.124,glass,'glazing')
        leaf(d*.68,.011,1.344,.245,.142,lead)
        for t in (.704,1.155,1.677,2.17):
            leaf(d*.68,t,1.27,.058 if t!=1.155 else .103,.151,grey)
        for x in (.054,1.312,1.426):
            leaf(d*x,0.,.11 if x<1.4 else .091,2.671,.153,grey)
        leaf(d*1.416,2.65,.11,1.723,.153,grey)
        leaf(d*.286,1.218,.535,.046,.246,(151,155,150))
        for x in (.084,.529):
            leaf(d*x,1.19,.056,.111,.198,(131,131,127),gauge=.09)
        # Sconces on either side of the portal.
        leaf(d*2.908,2.795,.236,.609,.121,grey,gauge=.133)
        leaf(d*2.908,2.834,.185,.525,.197,(209,216,202),'lamp_glass')
        for i in range(3):
            leaf(d*2.908,2.794+.288*i,.24,.024,.181,lead,gauge=.106)
    for t in [2.58,2.794,4.299]:
        leaf(0.,t,2.913,.109,.159,grey)
    # The narrow white lettering sits across the center of the transom,
    # in front of the two folded supports visible behind the glass.
    from PIL import ImageDraw
    face=Image.new('RGB',(1024,512),(40,55,61))
    draw=ImageDraw.Draw(face)
    for s in (-1.,1.):
        for a,b in [(1.071,.477),(.477,.212)]:
            draw.polygon([(512+374*s*x,y) for x,y in
                          [(a,512),(a+.187,512),(b+.165,0),(b,0)]],(64,75,75))
    ivory=(229,231,224)
    for t in (-1,1):
        draw.rectangle((500+t*17,149,512+t*17,174),fill=ivory)
    cantor.typeset(face,'CANTOR ARTS CENTER',(131,212,762,34),ivory,spacing=116)
    cantor.typeset(face,'STANFORD UNIVERSITY',(256,297,512,21),ivory,spacing=101)
    p.palette('transom',face,'painted metal')
    p.run((0.,.145),(1.,0.),2.712,2.851,1.461,'transom')
    yield from p.finish()


def planting(plant,keys):
    """Replace the irregular sampled cypresses with the row at the terrace."""
    u,_,v=cantor.local(plant[:,:3]).T
    ids=[keys['italian_cypress_0'],keys['italian_cypress_1']]
    replace=(u< -53)&(u> -108)&(v> -31.)&(v<10.)&np.isin(plant[:,7],ids)
    # Under the four crossed approaches, leave the gravel circle open.
    circle=(u+97.217)**2+(v+30.315)**2<8.58**2
    plant=plant[~(circle|replace)]
    new=[]
    rng=np.random.default_rng(6108)
    def add(name,u,v,y,h,w,t):
        x,_,z=cantor.origin+np.array([u,y,v])@cantor.axis
        a=rng.uniform(0.,tau)
        new.append((x,y,z,h,w*cos(a),w*sin(a),t,keys[name]))
    # Centres, widths and heights from the clusters above 7.90 m.
    row=[(-56.74,14.49,.66),(-59.59,13.79,.761),(-62.94,12.37,.683),
         (-65.6,13.33,.839),(-68.31,13.47,.789),(-71.29,13.01,.84),
         (-74.21,13.06,.804),(-77.41,11.55,.658),(-80.47,13.67,.794),
         (-83.19,13.33,.747),(-86.03,13.23,.801)]
    for i,(u,top,r) in enumerate(row):
        base=3.185 if i else 2.561
        tag=i%2
        h=(top-base)/(14.54,9.48)[tag]
        w=r/(2.4,1.94)[tag]
        add('italian_cypress_'+str(tag),u,-21.99,base,h,w,rng.uniform(.85,.96))
    # Trimmed hedges in the shaded corners of the terrace.
    for u,v,w,d in [(-55.851,-19.353,4.21,2.139),(-55.12,-15.99,1.601,3.85),
                    (-60.821,-38.11,8.3,.641),(-94.561,-4.89,2.91,2.59)]:
        for a in np.linspace(-w*.5,w*.5,int(w/.89)+1):
            for b in np.linspace(-d*.5,d*.5,int(d/.935)+1):
                y=2.575 if v> -21 else 3.233
                add('shrub_fine_'+str(rng.integers(4)),u+a,v+b,y,
                    rng.uniform(.77,1.105),rng.uniform(.71,.925),rng.uniform(.738,.925))
    return np.concatenate([plant,np.asarray(new,dtype=plant.dtype)])
