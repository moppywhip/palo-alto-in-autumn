"""Slatted seats in the courtyard and open-air cafe furniture at Tresidder."""
import numpy as np
from PIL import Image

from old_union_site import (along, point, radial, circle, iron, timber, bronze, trim,
                            seats)


paints = ((193,60,48),(151,184,75),(47,131,190),(55,162,162),(73,99,174))
enamel = (49,51,52)
mesh = 'perforated table'
reach = .848


def bench(p,q,y,d):
    # Narrow vertical staves, an eased front rail and turned pegs at the arms.
    for i in range(6):
        p.box(q+along(d,0.,.212-.085*i),1.78,.079,y+.412,.043,
              (166+3*(i%3),94+4*(i%3),52),d,'wood')
    for i in range(21):
        a = q+along(d,.083*(i-10),-.227)
        p.beam(point(a,y+.481),point(a+along(d,0.,-.066),y+.883),d,.055,.031,
               (152+3*(i%4),86+4*(i%4),47),'wood')
    for z,h,depth in ((.206,.349,.079),(-.225,.401,.123),(-.291,.869,.106)):
        p.box(q+along(d,0.,z),1.889,.069,y+h,depth,timber,d,'wood')
    for s in (-1.,1.):
        r = q+along(d,.886*s)
        p.box(r,.079,.556,y+.361,.055,timber,d,'wood')
        p.box(r,.082,.602,y+.633,.048,(175,103,61),d,'wood')
        p.box(r+along(d,0.,.217),.072,.076,y-.094,.74,timber,d,'wood')
        p.beam(point(r+along(d,0.,-.163),y-.094),
               point(r+along(d,0.,-.304),y+.958),d,.069,.061,timber,'wood')
        for v in (-.247,.213):
            p.pole(r+along(d,0.,v),y+.678,.005,.011,(110,64,39),6,finish=trim)


def lounge(p,q,y,d,paint):
    # Adirondack seat. The back fans gently and has a crown across the
    # seven planks. Leave enough tilt for sitting at the centre of the seat.
    tint = paints[paint]
    colour = 'weathered paint'
    dark = np.rint(.87*np.array(tint))
    def at(x,z,h):
        return point(q+along(d,x,z),y+h)
    for s in (-1.,1.):
        u = s*.278
        p.beam(at(u,-.531,-.089),at(u,.278,.418),d,.04,.116,dark,colour)
        p.box(q+along(d,u,.161),.053,.087,y-.068,.665,tint,d,colour)
        p.beam(at(u,-.196,.269),at(u,-.436,.863),d,.038,.061,tint,colour)
        p.box(q+along(d,u*1.108,-.027),.14,.703,y+.583,.046,tint,d,colour)
        for z in (.145,-.288):
            p.pole(q+along(d,u*1.092,z),y+.629,.002,.009,(107,117,112),6,finish=bronze)
    for z,b in ((.246,.378),(-.208,.276),(-.422,.804)):
        p.box(q+along(d,0.,z),.53,.046,y+b,.077,dark,d,colour)
    for i in range(7):
        a = i-3
        p.beam(at(a*.067,-.198,.363),at(a*.083,-.467,1.017-.008*a*a),
               d,.063,.031,tint,colour)
        p.box(q+along(d,0.,-.157+i*.073),.527,.068,y+.338+i*.0165,.033,tint,d,colour)


def wire():
    # The diamond weave is cut through rather than painted on the metal.
    v,u = np.mgrid[:256,:256]
    a,b = (u+v)%16,(u-v)%16
    im = np.empty((256,256,4),dtype='u1')
    im[:,:,:3] = (49,50,48)
    im[:,:,3] = np.where((a<5)|(b<5),255,0)
    return Image.fromarray(im)


def chair(p,q,y,d):
    def pt(x,z,h):
        return point(q+along(d,x,z),y+h)
    def rail(a,b,r=.014,finish=bronze):
        p.tube(a,b,r,enamel,5,caps=False,finish=finish)
    # A rolled edge around the expanded metal pan.
    p.box(q,.455,.413,y+.433,.034,(67,67,61),d,mesh)
    for s in (-1.,1.):
        x = s*.216
        rail(pt(x,.193,.443),pt(x,-.192,.443),.021,'iron')
        for v in (-1.,1.):
            foot = pt(x*1.033,v*.22,-.061)
            knee = pt(x*.966,v*.122,.197)
            rail(foot,knee,.016,'iron')
            rail(knee,pt(x,v*.152,.445),.016,'iron')
        rail(pt(x,-.17,.44),pt(x,-.212,.852),.016,'iron')
        rail(pt(x,.16,.443),pt(x*1.117,.156,.593))
        rail(pt(x*1.117,.156,.593),pt(x*1.119,.094,.655))
        rail(pt(x*1.119,.094,.655),pt(x*1.11,-.13,.65))
        rail(pt(x*1.11,-.13,.65),pt(x,-.186,.593))
    lo,hi = [],[]
    for x in np.linspace(-1.,1.,5):
        lo.append(pt(.216*x,-.227+.057*x*x,.46))
        hi.append(pt(.216*x,-.268+.056*x*x,.909-.061*x*x))
    for j in range(4):
        p.print_face((lo[j],lo[j+1],hi[j+1],hi[j]),'wire',j/4.,0.,(j+1)/4.,1.)
        rail(hi[j],hi[j+1],.017,'iron')
        rail(lo[j],lo[j+1],.013)


def parasol(p,q,y,rotation):
    # Timber spars meet at a sliding collar. The smaller octagon at the
    # crown is a separate rain cap over the wind vent.
    linen = [(241,237,222),(232,227,209),(236,233,220),(227,223,208)]
    rib = (141,89,49)
    p.pole(q,y+.731,2.173,.026,rib,8,finish='wood')
    p.pole(q,y+1.889,.151,.043,(96,65,36),8,finish=bronze)
    p.pole(q,y+2.895,.08,.046,(166,117,73),8,finish=bronze)
    sides = circle(8,rotation)
    for i,b in enumerate(sides):
        a = sides[i-1]
        p.tube(point(q,y+2.85),point(q+b*1.316,y+2.157),.017,rib,5,caps=False,finish=trim)
        p.tube(point(q,y+1.94),point(q+b*.834,y+2.396),.014,rib,4,caps=False,finish=trim)
        for j,(x,z,h,k) in enumerate(((.312,1.342,2.754,2.172),(.041,.386,2.93,2.764))):
            p.face((point(q+x*a,y+h),point(q+x*b,y+h),point(q+z*b,y+k),point(q+z*a,y+k)),
                   linen[(i+j)%4],'canvas')
        # A little droop between points at the bound hem.
        a,b = q+1.342*a,q+1.342*b
        mid = (a+b)*.5
        for r,s,low,high in ((a,mid,2.145,2.119),(mid,b,2.119,2.145)):
            p.face((point(r,y+low),point(s,y+high),point(s,y+2.172),point(r,y+2.172)),
                   linen[i%4],'canvas')


def coffee(p,q,y,i):
    c = (239,226,205) if i%3 else (180,85,57)
    p.pole(q,y,.124,.034,c,9,end_radius=.045,finish=trim)
    p.pole(q,y+.039,.054,.039,(175,126,75),9,end_radius=.044,finish=trim)
    p.pole(q,y+.123,.009,.049,iron,10,finish=trim)
    p.pole(q,y+.132,.01,.045,iron,10,end_radius=.043,finish=trim)


def study(p,q,y,d,i):
    if i%2:
        # The two leaves of a notebook, rough cut pages and wire binding.
        p.box(q,.311,.196,y,.014,(78,110,108),d,trim)
        for side in (-1.,1.):
            a = q+along(d,side*.071)
            p.box(a,.137,.189,y+.013,.012,(230,222,198),d,trim)
            for j in range(5):
                p.box(a+along(d,0.,.064-.014*j),.089+.009*(j%3),.0027,y+.024,.002,
                      (157,153,143),d,trim)
        p.tube(point(q+along(d,.087,-.069),y+.031),point(q+along(d,.17,.052),y+.031),
               .005,(49,61,82),5,finish=bronze)
        return
    a = q+along(d,0.,.096)
    p.box(q,.311,.211,y,.014,(156,154,150),d,bronze)
    p.box(q+along(d,0.,.032),.276,.107,y+.013,.003,(56,57,55),d,trim)
    p.beam(point(a,y+.007),point(a+along(d,0.,.059),y+.214),d,.309,.012,
           (128,133,132),bronze)
    for k,b,c in ((.009,.146,(64,72,78)),(.018,.124,(152,170,173))):
        x = a+along(d,0.,-.008+.28*k)
        z = x+along(d,0.,.28*(b+.036))
        p.face((point(x-.142*d,y+k+.013),point(x+.142*d,y+k+.013),
                point(z+.142*d,y+k+b+.049),point(z-.142*d,y+k+b+.049)),c,trim)


def cafe(p,rows):
    p.palette('wire',wire(),'painted metal')
    p.maps['wire'].update(alphaMode='MASK',alphaCutoff=.454)
    for i,(x,z,y,sun,group) in enumerate(rows):
        q = np.array([x,z])
        p.pole(q,y+.712,.044,.561,(63,65,61),20,finish=mesh)
        p.pole(q,y+.706,.032,.565,enamel,20,finish='iron')
        p.pole(q,y+.097,.615,.051,enamel,8,finish='iron')
        for d in circle(4,.617*i):
            p.tube(point(q,y+.166),point(q+d*.386,y+.004),.031,enamel,5,
                   end_radius=.017,finish=bronze)
            p.pole(q+d*.386,y-.065,.095,.019,enamel,5,finish=bronze)
        if sun:
            parasol(p,q,y,.918*i)
        for j,(a,base,guest) in enumerate(group):
            face = radial(a)
            d = np.array([face[1],-face[0]])
            chair(p,q-reach*face,base,d)
            if guest or (j==0 and i%4==0):
                coffee(p,q+along(d,.237,-.31),y+.756,i+j)
                if j==0 or (guest and len(group)<=3):
                    study(p,q+along(d,-.037,-.302),y+.756,d,i+j)


def furniture(p):
    plan = seats()
    for x,z,y,a,_ in plan['benches']:
        bench(p,np.array([x,z]),y,radial(a-np.pi/2))
    for x,z,y,a,paint,_ in plan['lounge']:
        lounge(p,np.array([x,z]),y,radial(a-np.pi/2),paint)
    cafe(p,plan['tables'])
