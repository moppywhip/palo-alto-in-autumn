"""Stanford Stadium seating and front-of-house equipment.

The actual extents of each of the two decks come from the Stanford Open
Campus Map survey, including its cutouts around the boxes and stair aisles.
"""
import numpy as np
from PIL import Image, ImageDraw

from gridiron import axis, origin, relative, floor, yard, centre, cardinal, chalk, glyph
from pieces import panels, print_word, unit, Pieces, strip, along


def seats(vertices,indices):
    # Each original four-sided bench is a single span. Its first edge
    # follows the front lip of the seat, left to right when seen from
    # the field. In this frame local positive z always faces the field.
    rows=relative(vertices[indices.reshape(-1,8,3)[:,0]])
    left,right=rows[:,0],rows[:,1]
    up=np.array([0.,1.,0.])
    x=unit(right-left)
    z=np.cross(x,up)
    mid=(left+right)/2
    length=np.linalg.norm(right-left,axis=1)
    assert np.all(length>1.) and np.max(np.sum(z*mid,axis=1))<-30.
    # Sections 111-115 and 131-135, plus their upstairs counterparts.
    chair=(abs(mid[:,0])>33.) & (abs(mid[:,2])<30.)
    count=np.maximum(2,np.rint(length/np.where(chair,.523,.463)).astype(int))
    gauge=length/count
    for bank in [False,True]:
        selected=np.where(chair==bank)[0]
        if bank:
            # Use local spacing, rather than a fixed pitch, to avoid a
            # partial seat or an arm projecting into an adjacent aisle.
            row=np.repeat(selected,count[selected])
            offset=np.arange(len(row))-np.repeat(np.cumsum(count[selected])-count[selected],count[selected])
            at=left[row]+x[row]*((offset+.5)*gauge[row])[:,None]
            across=x[row]*gauge[row,None]
            depth=z[row]
        else:
            row=selected
            at=mid[row]
            across=right[row]-left[row]
            depth=z[row]
        def point(t,h,d):
            return at+across*t+up*h+depth*d
        faces=[]
        inks=[]
        # Per-chair differences are subtle. Sunny, exposed upper decks
        # have slightly faded shells. Base the variation on position.
        age=.963+.053*np.sin(231.8*at[:,0]+117.7*at[:,2])+.0043*at[:,1]
        red=age[:,None]*np.array([154.,47.,58.])
        def band(t,profile,levels,color=red):
            # Sweep successive sections horizontally.
            p=[(point(-t,h,d),point(t,h,d)) for h,d in profile]
            for (a,b),(d,c),shade in zip(p,p[1:],levels):
                faces.append(np.stack([a,b,c,d],1))
                inks.append(np.broadcast_to(color*shade,red.shape))
        if bank:
            # Curved waterfall edge and tilted seat pan.
            band(.423,[(-.051,-.014),(-.012,.022),(.008,.005),(.018,-.261),(-.013,-.356)],
                 [.67,1.14,1.04,.76])
            # The pressed backs have shoulders, a rounded lip, a shadowed
            # lower slot and a stronger outer panel visible from behind.
            band(.447,[(.038,-.323),(.096,-.365),(.365,-.421),(.408,-.445),
                       (.418,-.466),(.386,-.484),(.096,-.403),(-.038,-.383)],
                 [.72,.994,1.104,1.36,1.10,.887,.694])
            for side in [-1.,1.]:
                lo=side*.447
                faces.append(np.stack([point(lo,.043,-.323),point(lo,.40,-.444),
                                       point(lo,.39,-.484),point(lo,.025,-.39)],1))
                inks.append(red*.78)
            # Shared metal supports and armrests.
            frame=np.array([75.,72.,70.])
            for h,d,k,e,m in [(.189,-.009,.207,-.023,1.24),(.207,-.023,.229,-.351,1.56),
                              (.191,-.116,-.259,-.244,.854)]:
                faces.append(np.stack([point(.437,h,d),point(.546,h,d),point(.546,k,e),point(.437,k,e)],1))
                inks.append(np.broadcast_to(frame*m,red.shape))
            faces.append(np.stack([point(.482,.199,-.018),point(.482,.212,-.321),
                                   point(.482,-.228,-.344),point(.482,-.228,-.215)],1))
            inks.append(np.broadcast_to(frame,red.shape))
        else:
            band(.5,[(-.053,.0),(-.005,.013),(.0,-.022),(.01,-.334),(-.055,-.359)],
                 [.71,1.22,1.,.71])
            band(.5,[(.115,-.364),(.15,-.36),(.334,-.41),(.354,-.434),
                     (.358,-.459),(.325,-.473),(.08,-.408)],
                 [.736,.939,1.06,1.253,1.14,.807])
        p=np.stack(faces,axis=1).reshape(-1,4,3)
        colors=np.stack(inks,axis=1).reshape(-1,3)
        yield panels(axis,origin,p,colors,{'name':'stadium chair metal','pbrMetallicRoughness':{'roughnessFactor':.45}})
        if not bank:
            # A narrow mounting rib and through bolts every four places.
            spans=np.maximum(2,np.rint(length[selected]/1.91).astype(int))
            posts=np.repeat(selected,spans)
            offset=np.arange(len(posts))-np.repeat(np.cumsum(spans)-spans,spans)
            at=left[posts]+(right[posts]-left[posts])*((offset+.5)/np.repeat(spans,spans))[:,None]
            across=x[posts]
            depth=z[posts]
            fs=[]
            for t in [-.025,.025]:
                fs.append(np.stack([point(t,-.287,-.105),point(t,.297,-.399),
                                    point(t,.314,-.467),point(t,-.299,-.306)],1))
            fs.append(np.stack([point(-.025,-.287,-.105),point(.025,-.287,-.105),
                                point(.025,.308,-.393),point(-.025,.308,-.393)],1))
            yield panels(axis,origin,np.stack(fs,axis=1),[88,76,72],{'name':'dark metal'})

slate=(48,49,53)
bronze=(95,89,79)
aluminum=(182,181,173)
orange=(242,79,30)


def wordmark(im,text,rect,ink=chalk):
    draw=ImageDraw.Draw(im)
    x,y,w,h=rect
    tile=w/len(text)
    for j,ch in enumerate(text):
        cx=x+tile*(j+.5)
        bg=im.getpixel((int(cx),int(y+h/2)))
        for k,line in enumerate(glyph(ch)):
            pts=[(cx+u*tile*.893,y+h*(v+.5)) for u,v in line]
            draw.polygon(pts,fill=ink if k==0 else bg)


def welcome():
    im=Image.new('RGB',(1024,420),(115,10,29))
    draw=ImageDraw.Draw(im)
    for j in range(-1,9):
        u=j*157
        draw.polygon([(u,0),(u+74,0),(u-78,420),(u-152,420)],fill=(128,16,34))
    for y in [65,319]:
        draw.line([(52,y),(972,y)],fill=(213,160,128),width=4)
    print_word(im,'W E L C O M E    T O    T H E    F A R M',(261,15,502,35),stroke=4)
    wordmark(im,'STANFORD',(56,97,912,188))
    print_word(im,'C A R D I N A L    F O O T B A L L',(213,342,598,54),stroke=5)
    return im


def fascia(panel):
    im=Image.new('RGB',(1024,128),cardinal)
    draw=ImageDraw.Draw(im)
    for y in (5,120):
        draw.line((0,y,1024,y),(195,100,85),3)
    if panel==0:
        wordmark(im,'STANFORD',(162,23,700,82))
    elif panel==1:
        print_word(im,'C A R D I N A L',(167,29,690,69),stroke=8)
    else:
        for hand in [-1,1]:
            for j in range(9):
                x=512+hand*(63+j*54)
                color=(209-j*5,69-j*5,65-j*3)
                draw.polygon([(x,13),(x+hand*24,13),(x-hand*7,64),(x+hand*24,114),
                              (x,114),(x-hand*31,64)],fill=color)
        wordmark(im,'S',(471,20,82,88))
    return im


def ribbon(vertices,indices):
    # The lowest exposed riser of the upper bowl gives all 48 chords
    # around the stadium. Bridge the stair gaps and mitre the corners.
    front=relative(vertices[indices])
    r=front[:,:,1]
    spans=front[(r.min(1)<.9)&(r.max(1)>.9)][::2]
    assert len(spans)==48
    a,b=spans[:,0,:][:,[0,2]],spans[:,1,:][:,[0,2]]
    landings=np.roll(b,1,axis=0)
    assert np.max(np.linalg.norm(a-landings,axis=1))<1.12
    a=(a+landings)*.5
    d=unit(np.roll(a,-1,axis=0)-np.roll(a,1,axis=0))
    face=np.column_stack((-d[:,1],d[:,0]))
    pts=a+face*.46
    frame=a+face*.28
    cabinet=Pieces(origin,axis)
    for k in range(3):
        cabinet.palette(k,fascia(k),'lamp_glass')
    for j in range(len(a)):
        p,q=pts[j-1],pts[j]
        v,w=frame[j-1],frame[j]
        cabinet.face(strip(v,w,-.018,1.175),slate)
        for y in [-.015,1.11]:
            cabinet.face(strip(p,q,y,.055),bronze)
        cabinet.face(((p[0],1.165,p[1]),(q[0],1.165,q[1]),(w[0],1.165,w[1]),(v[0],1.165,v[1])),slate)
        panel=[2,0,2,1][j%4]
        repeats=2 if panel==2 and np.linalg.norm(q-p)>12.6 else 1
        cabinet.print_face(strip(p,q,.037,1.078),panel,right=repeats)
    yield from cabinet.finish()


def boards(p):
    p.palette('video',welcome(),'lamp_glass')
    # The southern panel is canted slightly with respect to the goal line.
    for base,d,w,h,y in [((-.45,-118.798),(1,0),19.83,8.14,16.46),
                         ((-.692,115.651),(-1,-.0112),19.91,6.69,14.153)]:
        p.run(base,d,w,y,h,'video')
        for i in [-1,1]:
            p.box(base+along(d,i*(w/2+.061)),.122,.18,y-.05,h+.10,slate,d)
        for yy in [y-.092,y+h]:
            p.box(base,w,.15,yy,.092,slate,d)

def field_stations(p):
    # A padded lower post, narrow tie straps, and bright corner pylons.
    cover=Image.new('RGB',(128,512),cardinal)
    for i,ch in enumerate('STANFORD'):
        wordmark(cover,ch,(31,15+i*61,66,50))
    p.palette('pad',cover,'vinyl')
    for end in [-1,1]:
        d=np.array([-end,0.])
        at=np.array([0.,end*58.266])
        p.pole(at,floor,1.925,.246,cardinal,16)
        for y in [.107,.723,1.213,1.794]:
            p.pole(at,floor+y,.027,.25,(110,24,34),16,caps=False)
        p.run(at,d,.29,floor+.092,1.758,'pad',.253)
        for side in [-1,1]:
            for line in [50,60]:
                corner=(side*(yard*80/3+.125),end*(line*yard+.108)+centre)
                p.box(corner,.105,.105,floor,.452,orange)
                p.box(corner,.107,.107,floor+.414,.012,(254,154,70))
    # Numbered foam markers are two sided and canted toward the field.
    for number in range(10,51,10):
        side=Image.new('RGB',(256,192),(36,35,39))
        wordmark(side,str(number),(22,23,212,146),(252,159,45))
        p.palette(number,side,'vinyl')
    for j in range(-40,41,10):
        for hand in [-1,1]:
            at=np.array([hand*(26.655 if abs(j)>=30 else 28.98),centre+j*yard])
            d=np.array([0.,hand])
            for sign in [-1,1]:
                x=d*sign
                f=strip(at+along(x,-.273,.183),at+along(x,.273,.183),floor,.40)
                top=strip(at-.273*x,at+.273*x,floor,.40)
                p.print_face(f[:2]+top[2:],50-abs(j))
                e=at+along(x,.273,-.183)
                p.face((f[1],(e[0],floor,e[1]),top[2],top[2]),slate)
    # Coated aluminium benches with vented backs, an under-seat extrusion
    # and foot plates. Leave the team access area at midfield unobstructed.
    logo=Image.new('RGB',(1024,96),cardinal)
    wordmark(logo,'STANFORD',(229,11,566,74))
    p.palette('bench',logo,'powder coated metal')
    for hand in [-1,1]:
        d=np.array([0.,hand])
        for j in [-19.81,-14.95,-8.613,-3.761,3.345,8.197,14.649,19.50]:
            pt=np.array([hand*30.07,j])
            for depth in [-.102,.07,.242]:
                p.box(pt+along(d,0,depth),4.51,.164,floor+.429,.044,aluminum,d)
            for dy in [.549,.726]:
                p.box(pt+along(d,0,-.197),4.51,.052,floor+dy,.171,cardinal,d)
            p.run(pt,d,4.42,floor+.605,.241,'bench',-.168)
            for step in [-1.785,0.,1.785]:
                center=pt+along(d,step,.05)
                p.box(center,.116,.647,floor,.035,slate,d)
                p.box(center,.064,.07,floor,.451,aluminum,d)
                p.box(center+along(d,0,-.257),.054,.053,floor+.379,.501,bronze,d)
                p.box(center,.091,.526,floor+.364,.068,bronze,d)
        for j in [-11.886,11.466]:
            cart=hand*30.327,j
            p.box(cart,1.461,.798,floor+.172,.625,(86,83,80),d)
            p.box(cart,1.50,.826,floor+.787,.052,aluminum,d)
            for sign in [-1,1]:
                for l in [-1,1]:
                    loc=cart+along(d,.556*sign,.299*l)
                    p.pole(loc,floor,.194,.103,slate)
                at=cart+along(d,.336*sign)
                p.pole(at,floor+.839,.53,.239,(235,101,31),16)
                p.pole(at,floor+1.367,.083,.264,chalk,16)
                p.box(at+along(d,0,.245),.081,.078,floor+.91,.082,chalk,d)


def lamps(vertices,indices):
    # Six banks face inwards, with the western pair above the boxes.
    arrays=relative(vertices[indices]).reshape(6,-1,3)
    p=Pieces(origin,axis)
    im=Image.new('RGB',(256,144),(61,62,66))
    draw=ImageDraw.Draw(im)
    for i in range(6):
        for j in range(4):
            a,b=8+i*41,8+j*33
            draw.ellipse((a,b,a+32,b+28),(181,176,152))
            draw.ellipse((a+4,b+5,a+28,b+24),(243,237,207))
    p.palette('diode',im,'stadium floodlight')
    for array in arrays:
        a,b=array.min(0),array.max(0)
        sign=1 if a[0]>0 else -1
        d=np.array([0.,sign])
        here=(a[0],(a[2]+b[2])*.5)
        for j in range(3):
            for i in range(7):
                light=here+along(d,(i-3)*.661,.072)
                y=a[1]+j*.64-.033
                p.box(light,.629,.19,y,.403,slate,d)
                p.run(light,d,.563,y+.033,.34,'diode',.105)
    yield from p.finish()


def interior():
    p=Pieces(origin,axis)
    boards(p)
    field_stations(p)
    yield from p.finish()
