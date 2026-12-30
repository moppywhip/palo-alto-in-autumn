"""The instrument inside the observation gallery.

Reconstruct the two tiers from photographs taken through the grilles.
The spacing of the smaller bells and the runs of the action are estimates.
Keep all the pieces in the same frame as the gallery.
"""
from math import pi
import numpy as np
from PIL import Image, ImageDraw

from pieces import print_word, strip, unit, revolve
from hoover import axis

metal = 'belfry metal'
wood = 'belfry wood'
steel = (58, 60, 64)
frame = (41, 43, 48)
pin = (152, 144, 123)
brass = (174, 136, 77)
oak = (185, 144, 89)
honey = (221, 187, 134)
# Radius and height in units of the outer mouth radius. Trace both the
# outside and the bore. The inner wall and hanging clapper can be seen
# from below, through the horizontal mesh between the beams.
section = [
    (1., .042), (.999,.069), (.955,.09), (.885,.168), (.844,.225),
    (.84,.253), (.828,.268), (.808,.271), (.743,.412), (.684,.639),
    (.634,1.115), (.625,1.36), (.638,1.376), (.632,1.397),
    (.615,1.403), (.607,1.534), (.615,1.546), (.609,1.571),
    (.583,1.59), (.558,1.68), (.491,1.718), (.379,1.742),
    (.075,1.772), (.075,1.675), (.396,1.637), (.481,1.593),
    (.542,1.485), (.557,1.167), (.61,.653), (.673,.358),
    (.691,.221), (.738,.138), (.825,.041), (.951,0.), (1.,.042)
]


def pitches():
    # The large bells hang from the two long I-beams behind the raked
    # corners of the cage. The outer rows are visible from the arches.
    for z, sizes in ((1.556, (1.207,1.343,1.505)), (-1.556,(1.269,1.132,1.038))):
        for x, width in zip((-1.39, -.061, 1.422), sizes):
            yield x, z, 4.201, width
    for sign in (-1,1):
        yield 1.785*sign, 0, 4.201, .989 if sign>0 else .931
        for x, width in ((-.555, .819), (.555,.767)):
            yield x, .544*sign, 4.201, width+.04*sign
    # The upper bells have narrow yokes. Leave a channel for the wires
    # and a central passage between the rows for the longitudinal girders.
    for sign in (-1,1):
        for j in range(7):
            yield (j-3)*.635, sign*1.786, 5.71, .583-.027*j+.012*sign
        for j in range(5):
            yield 1.838*sign, (j-2)*.561, 5.71, .514-.034*j+.009*sign
        for lane in (-1.,0.,1.):
            for j in (1,3):
                yield sign*j*.336, lane, 5.71, .391-.023*(j-1)+.024*lane


def casting(origin, centre, radius, number):
    """Sweep a hollow casting with smooth normals around the shoulder."""
    segments = 44 if radius>.51 else 30 if radius>.32 else 20
    position, normal, ix = revolve(section, centre, segments, radius)
    tones = ((141,105,87),(128,98,84),(143,109,90),(101,109,95),(88,99,88))
    base = np.array(tones[number%3 if number<6 else (number%5)])
    body = np.tile(base,(len(section)-1,1)).astype(float)
    body[23:] *= .658
    body[[1,5,12,16,19,33]] *= (1.204,1.173,1.065)
    color = np.repeat(body,2*segments,axis=0).astype('u1')
    xyz = np.einsum('ij,jk->ik', position, axis)
    n = np.einsum('ij,jk->ik', normal, axis)
    return xyz+origin, n, ix, color, dict(name='bell bronze',
                                         pbrMetallicRoughness={'roughnessFactor':.401})


def chimes(p):
    for number, (x,z,beam,width) in enumerate(pitches()):
        radius = width*.5
        foot = beam-.138-1.772*radius
        yield casting(p.origin, np.array([x,foot,z]), radius, number)
        p.box((x,z), .55*width, .295*width, beam-.14, .145, steel, finish=metal)
        for side in (-1,1):
            p.pole((x+side*.129*width,z), beam-.176,.203,.024,pin,6,finish=metal)
        p.pole((x,z), foot-.113*radius, 1.91*radius, radius*.046, steel,8,finish=metal)
        for lo,hi,a,b in ((-.088,.015,.067,.135),(.015,.161,.135,.154),
                          (.161,.281,.154,.067),(.281,.329,.067,.043)):
            p.pole((x,z), foot+lo*radius,(hi-lo)*radius, a*radius,
                   (100,89,74), 10, b*radius, False, metal)
        # Clapper links and the crank outboard of each bell.
        sign = 1 if z>0 else -1
        arm = z-sign*radius*.674
        p.tube((x,foot, z),(x,foot-.056,arm), .009, pin, 5, caps=False,finish=metal)
        p.pole((x,arm),foot-.056,.197,.012,steel,6,finish=metal)
        p.box((x,arm),.087,.076,foot+.113,.059,brass,finish=metal)


def yokes(p):
    # Continuous webs, with wider top and bottom flanges.
    def girder(x,z,y,length,depth,across=(1,0)):
        p.box((x,z),length,.044,y,depth,steel,across,metal)
        for h in (y,y+depth):
            p.box((x,z),length,depth*.78,h-.012,.024,frame,across,metal)
    for s in (-1,1):
        girder(0,s*1.556,4.2,4.866,.256)
        girder(0,s*1.786,5.71,4.866,.205)
        girder(s*1.819,0,4.196,3.07,.229,(0,1))
        girder(s*1.839,0,5.715,3.563,.189,(0,1))
        girder(0,s*.544,4.187,3.55,.134)
        girder(0,s,5.71,3.593,.147)
        for x in (-2.224,2.224):
            p.box((x,s*1.544),.106,.124,2.517,3.502,steel,finish=metal)
            p.box((x,s*1.544),.197,.193,5.974,.086,pin,finish=metal)
            p.box((x,s*1.544),.187,.187,2.521,.116,frame,finish=metal)
    girder(0,0,5.71,3.583,.148)
    for x in (-1.423,-.061,1.422):
        girder(x,0,5.915,4.781,.131,(0,1))
    for x in (-1.152,1.157):
        girder(x,0,2.408,4.871,.098,(0,1))

def net(p, a, b, low=2.528, height=3.89):
    """Welded wire screen, open between strands even for the shadow pass."""
    length = np.linalg.norm(b-a)
    u = (b-a)/length
    for y in np.arange(low+.016,low+height,.0358):
        p.face(strip(a,b,y,.0026),steel,metal)
    for d in np.arange(.014,length,.0358):
        p.face(strip(a+u*d,a+u*(d+.003),low,height),frame,metal)


def cage(p):
    # Recess the ends of both long faces. Short angled panels meet the
    # masonry posts at the corners of the glass room.
    for sign in (-1,1):
        for x in (-2.471,2.471):
            # Recess the foot of the pier at the lift landing.
            lift = x<0 and sign>0
            foot = 2.412 if lift else 0.
            p.box((x,2.138*sign),.43,.449,foot,6.984-foot,(216,204,176),
                  finish='dressed travertine')
            if lift:
                p.box((-2.944,2.138),.386,.449,0.,2.427,(219,208,185),
                      finish='dressed travertine')
        grid = np.array([(-2.514,2.301),(-2.15,2.59),(2.15,2.59),(2.514,2.301)])*sign
        for a,b in zip(grid,grid[1:]):
            mid = (a+b)*.5
            u = unit(b-a)
            length = np.linalg.norm(b-a)
            net(p,a,b)
            p.box(mid,length+.022,.1,2.397,.151,frame,u,metal)
            p.box(mid,length+.022,.082,6.366,.086,steel,u,metal)
            for here in (a,b):
                p.box(here,.067,.091,2.446,3.941,frame,u,metal)
        for x in (-.711,.711):
            p.box((x,2.59*sign),.058,.094,2.48,3.941,frame,finish=metal)
        for y in (2.45,5.51,6.368):
            p.box((sign*2.484,0),.083,4.197,y,.054,frame,finish=metal)
        for z in (-.721,.721):
            p.box((sign*2.484,z),.089,.062,2.48,3.941,frame,finish=metal)
        net(p,np.array((sign*2.484,-2.094)),np.array((sign*2.484,2.094)))
    p.box((0,0),5.056,4.75,6.454,.23,(213,201,181),finish='plaster')
    # Two lamps on each long face and transverse ceiling conduits.
    for z in (-2.297,2.297):
        for x in (-1.292,1.292):
            p.pole((x,z),5.886,.57,.011,steel,6,finish=metal)
            p.pole((x,z),5.511,.394,.108,(191,184,164),16,finish=metal)
            p.pole((x,z),5.493,.021,.09,(233,221,175),16,finish='belfry lamp_glass')
    for z in (-1.161,1.161):
        for sign in (-1,1):
            x = sign*2.793
            conduit = (193,179,148)
            p.tube((x,6.366,z),(sign*2.445,6.366,z),.031,conduit,8,finish=metal)
            p.pole((x,z),6.352,.564,.031,conduit,8,finish=metal)
            p.tube((x,6.901,z),(sign*5.993,6.901,z),.03,conduit,8,finish=metal)
            for k in (2.837,4.68):
                p.pole((sign*k,z),6.91,.124,.015,pin,6,finish=metal)
                p.tube((sign*k-.041,6.901,z),(sign*k+.041,6.901,z),
                       .048,brass,10,finish=metal)
    p.box((.686,0),3.479,4.31,2.378,.13,(226,217,199),finish='plaster')
    for x in (-.672,1.84):
        for z in (-1.723,1.723):
            p.pole((x,z),2.369,.009,.091,pin,12,finish=metal)
            p.pole((x,z),2.362,.008,.078,(214,194,156),12,finish='belfry lamp_glass')


def notices(p):
    title = Image.new('RGB',(1536,76),(36,39,44))
    print_word(title,'LOU HENRY HOOVER OBSERVATION DECK & CARILLON',(44,16,1448,45))
    plaque = Image.new('RGB',(680,372),(43,43,43))
    art = ImageDraw.Draw(plaque)
    art.rectangle((6,6,671,363),outline=(174,153,113),width=3)
    print_word(plaque,'RESTORATION OF THE HOOVER TOWER CARILLON',(38,29,603,25))
    print_word(plaque,'RE-DEDICATED JULY 17, 2002',(191,76,300,17))
    for i, row in enumerate(('The first 35 bells arrived in 1941.',
                              '13 bells were added in 2002.',
                              'The instrument spans four octaves.',
                              'The bourdon weighs about 2.5 tons.')):
        print_word(plaque,row,(241,132+i*43,round(len(row)*10.8),20))
    contour = [(107,134),(87,144),(77,171),(73,223),(65,248),(48,267)]
    art.line(contour+[(min(210,241-x),y) for x,y in reversed(contour)]+[contour[0]],
             (230,207,159),4)
    art.ellipse((48,256,193,276),outline=(230,207,159),width=3)
    art.ellipse((112,261,129,282),fill=(230,207,159))
    # Keep the long title at its native aspect ratio, including the
    # black surround. Otherwise the mip filter blurs lettering at eye height.
    sheet = Image.new('RGB',(2048,2048),(38,40,43))
    key = 'carillon signs'
    for source, rect, x, z, w, y, h in [
            (title, (64,64), 2.534, 0., 2.951, 2.406, .145),
            (plaque, (64,224), 2.541, -1.516, .802, 1., .441)]:
        sheet.paste(source, rect)
        u,v = rect
        uv = np.array([u,v,u+source.width,v+source.height])/sheet.width
        p.print_face(strip((x,z+.5*w),(x,z-.5*w),y,h), key, *uv)
    p.palette(key,sheet,metal)
    p.box((2.507,0),.041,2.983,2.395,.162,frame,finish=metal)
    p.box((2.51,-1.516),.045,.828,.987,.472,frame,finish=metal)


def booth(p):
    # Front door towards the Quad, small rectangular panels below the
    # wraparound windows. Leave the clavier visible from both sides.
    ivory = (229,220,203)
    for sign in (-1,1):
        x,z = 2.425, sign*1.414
        p.box((x,z),.167,1.202,0,.961,ivory,finish='plaster')
        p.box((x,z),.179,1.234,.955,.054,frame,finish=metal)
        p.box((x+.083,z),.025,1.109,.047,.848,(198,188,171),finish=metal)
        p.box((x+.09,z),.022,1.054,.064,.81,ivory,finish=metal)
        for t in (.033,.766,1.953):
            p.box((x,sign*t),.093,.065,0,2.395,frame,finish='iron')
        for y in (.079,.966,2.324):
            p.box((x,sign*.397),.089,.736,y-.036,.072,frame,finish='iron')
        # Clear panes use the optical pass. The red component is
        # reflectance, green marks both sides of structural glazing.
        pane = (52,255,0)
        p.face(strip((x,sign*.744),(x,sign*.055),.102,2.197),pane,'clear glazing')
        p.face(strip((x,sign*1.943),(x,sign*.796),.999,1.352),pane,'clear glazing')
        # Threshold and vertical pulls on the two glass leaves.
        p.box((x,sign*.397),.107,.746,.002,.073,frame,finish='iron')
        p.pole((x+.114,sign*.107),.893,.521,.015,steel,8,finish=metal)
        for h in (.937,1.37):
            p.tube((x,h,sign*.107),(x+.114,h,sign*.107),.012,pin,6,finish=metal)
        x,z = .689, sign*2.101
        p.box((x,z),3.43,.143,0,.961,ivory,finish='plaster')
        p.box((x,z),3.462,.172,.958,.051,frame,finish=metal)
        for t in (-.977,.155,1.247,2.324):
            p.box((t,z),.066,.094,.992,1.391,steel,finish=metal)
        p.box((x,z),3.45,.171,2.329,.077,frame,finish=metal)
        p.face(strip((-.987,z),(2.347,z),.982,1.36),pane,'clear glazing')
    p.box((-.982,0),.174,4.224,0.,2.411,(223,214,197),finish='plaster')
    p.box((.555,0),3.751,4.287,.003,.027,(99,91,87),finish='plaster')
    p.box((2.442,0),.187,1.512,.002,.033,(137,124,101),finish='iron')
    notices(p)

def clavier(p):
    """The two rows of oak batons, pedalboard and vertical action."""
    x, z = .731, -.154
    def timber(u,v,w,d,y,h,tone=honey):
        p.box((x+u,z+v),w,d,y,h,tone,finish=wood)
    # Broad oak music desk, ends with a pair of narrow reed mouldings.
    for s in (-1,1):
        for t in (-.408,.158):
            timber(s*.934,t,.131,.12,.028,1.688)
            timber(s*.934,t,.148,.138,1.703,.036,oak)
            timber(s*.934,t,.145,.138,.033,.064,oak)
        for dx in (-.032,.032):
            timber(s*.934+dx,.218,.007,.009,.221,1.388,oak)
        for h in (.182,.66,1.276,1.582):
            timber(s*.934,-.091,.076,.489,h,.077,oak)
    for h in (.134,.689,1.401):
        timber(0,-.409,1.752,.071,h,.092,oak)
    timber(0,.076,1.816,.083,1.206,.423)
    timber(0,.091,1.83,.121,1.61,.042,oak)
    timber(0,.176,1.821,.214,1.168,.044)
    timber(0,.071,1.796,.132,.885,.047)
    timber(0,.056,1.771,.099,1.109,.051)
    p.box((x,z+.225),.222,.012,1.165,.056,brass,finish=metal)
    p.box((x,z-.139),1.856,.171,2.333,.064,steel,finish=metal)
    timber(0,.314,1.436,.922,.051,.061,oak)
    timber(0,.798,1.48,.057,.065,.138)
    # Seven lower and five raised positions to an octave. Slightly
    # stagger the wire turnbuckles along the two rows.
    for i in range(48):
        octave, pitch = divmod(i,12)
        raised = pitch in (1,3,6,8,10)
        key = (0,.5,1,1.5,2,3,3.5,4,4.5,5,5.5,6)[pitch]
        u = (7*octave+key-13.5)*.0616
        v = -.214 if raised else -.088
        y = 1.057 if raised else .974
        end = .326 if raised else .489
        p.tube((x+u,y,z-.374),(x+u,y,z+end),.0158,(99,61,36) if raised else (140,88,49),
               8,.0174,False,wood)
        p.tube((x+u,y,z+end),(x+u,y,z+end+.026),.0176,oak,8,.0083,False,wood)
        p.pole((x+u,z+v),y,2.41-y,.0029,pin,4,caps=False,finish=metal)
        p.pole((x+u,z+v),1.804+.067*raised,.086,.0115,steel,6,finish=metal)
        p.pole((x+u,z+v),y+.019,.039,.009,brass,6,finish=metal)
        if i<24:
            pedal = (7*octave+key-6.5)*.0966
            timber(pedal,.217 if raised else .349,.045,.525 if raised else .808,
                   .224 if raised else .139,.068,(115,78,47) if raised else oak)
            p.tube((x+pedal,.203,z-.03),(x+u,.949,z-.027),.005,pin,4,caps=False,finish=metal)
        # Continue above the booth, spreading the transmission across
        # an overhead rack. The bells are fixed to the yokes.
        p.pole((x+u,z+v),2.485,.416,.0036,steel,4,caps=False,finish=metal)
        p.tube((x+u,2.886,z+v),(-.838+u,3.173,z+v),.0037,pin,4,caps=False,finish=metal)
    for side in (-1,1):
        timber(side*.598,1.021,.093,.281,.034,.571)
        timber(side*.598,1.021,.144,.449,.031,.059,oak)
    timber(0,1.021,1.68,.354,.576,.094)
    timber(0,1.021,1.65,.334,.663,.029,(230,205,161))
    for h in (.171,.394):
        timber(0,1.021,1.147,.043,h,.074)
    # The narrow back bench behind the railing in the glass booth.
    timber(0,1.954,2.263,.279,.442,.055,oak)
    for side in (-1,1):
        timber(side*1.011,1.954,.063,.233,.03,.416)
        timber(side*1.011,2.055,.062,.049,.493,.268)
    timber(0,2.054,2.094,.056,.755,.051,honey)
