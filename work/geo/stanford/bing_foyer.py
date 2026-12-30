"""The inside face of the lobby at Bing Concert Hall.

The main hall turns away from the centre of the plaza. Work relative to
the arc of the acoustic wall up to the glazed gardens. The service rooms
and the turn at the windows are in the frame of the entrance instead.
"""
from math import pi, sin, cos
import numpy as np
from pieces import along, strip, unit
from bing import level, ring, wall, rail, auditorium, atrium, portals, vestibule
from bing_bowl import exit_sign
from bing_garden import wells, edge
from bing_lobby import bronze, satin, oak, buff, ink, metal, brass, boards, glass, pane

mullion = 'house trim'
light = 'house lamp_glass'
alder = 'bing slat'
copper = (149,88,47)
cedar = (185,115,58)
low = (76,48,34)
bone = (209,194,163)
amber = (254,227,179)
top = level+2.76


def plaque(p,at,u,y,w,h,key,back=ink):
    """Bronze frame, gold reveal and a flush print facing the visitor."""
    p.box(at,w+.048,.071,y-.024,h+.048,back,u,mullion)
    p.box(at+along(u,0.,.04),w+.009,.026,y-.005,h+.01,brass,u,mullion)
    p.run(at,u,w,y,h,key,.056)


def standoff(p,at,u,y,w,h,key):
    # Lit cases. Allow space for the printed sheet behind a glazed leaf.
    p.box(at,w+.128,.18,y-.064,h+.128,bronze,u,metal)
    p.box(at+along(u,0.,.09),w+.055,.028,y-.028,h+.056,amber,u,light)
    p.box(at+along(u,0.,.102),w+.029,.031,y-.014,h+.028,ink,u,mullion)
    p.run(at,u,w,y,h,key,.123)
    p.face(strip(at+along(u,-w*.5,.138),at+along(u,w*.5,.138),y,h),
           (36,238,0),glass)


def pull(p,at,u,y,length=.924):
    pos = at+along(u,0.,.093)
    p.pole(pos,y,length,.016,satin,10,finish=mullion)
    for dy in (.076,length-.076):
        rail(p,at,pos,y+dy,.013,satin,mullion)


def held(p,a,b,key):
    """Outer door frame and two open timber leaves against the reveals."""
    u = unit(b-a)
    v = along(u,0.,1.)
    width = np.linalg.norm(b-a)
    centre = (a+b)*.5
    lintel = top-.114
    p.box(centre,width+.174,.672,lintel,.163,low,u,boards)
    p.box(centre+.339*v,width+.237,.09,lintel-.039,.209,copper,u,boards)
    p.box(centre+.388*v,width+.24,.056,lintel+.171,.032,bronze,u,mullion)
    p.box(centre-.114*v,width-.202,.07,lintel-.012,.015,amber,u,light)
    plaque(p,centre+.306*v,u,top+.211,1.786,.457,key)
    p.box(centre-.376*v,.58,.184,top+.206,.295,low,u,mullion)
    exit_sign(p,centre-.49*v,-u,-v,top+.278)
    # Recess the hinge just inside the arch. Retain the clear opening
    # and avoid a step where the lobby becomes an acoustic lock.
    for s in (-1,1):
        at = centre+u*s*width*.5
        p.box(at,.135,.672,level,lintel-level,low,u,boards)
        p.box(at+.345*v,.191,.097,level,lintel-level,copper,u,boards)
        p.box(at+.406*v,.048,.028,level,lintel-level-.047,brass,u,mullion)
        p.box(at-.36*v,.186,.093,level,lintel-level+.11,copper,u,boards)
        face = at-s*.097*u-.35*v
        p.box(face,.093,1.131,level+.016,lintel-level-.045,(136,82,47),u,boards)
        p.box(face-s*.051*u,.019,1.094,level+.054,.153,satin,u,mullion)
        pull(p,face-s*.121*u-.42*v,v*s,level+.589,1.147)
        # Floating wall washers on the exterior jamb.
        p.box(at+.652*v,.038,.031,top+.063,.19,satin,u,mullion)
        p.box(at+.498*v,.043,.325,top+.239,.047,satin,u,mullion)
        p.box(at+.652*v,.092,.112,top+.05,.031,amber,u,light)


def curved(p):
    # Dark baseboard and recessed oak lining at the eaves. The outer
    # soffit and inner light wells are separated by two fine black slots.
    extra = [t for a,b in wells for t in (a,b)]
    for a,b in portals:
        held(p,ring(b,.195),ring(a,.195),'chorus' if abs(a)<1.5 else 'hall')
    small = pi-vestibule
    angles = np.unique(np.r_[np.linspace(-pi,pi,121),extra,np.ravel(portals),-small,small])
    for a,b in zip(angles,angles[1:]):
        mid = (a+b)*.5
        garden = any(x<=mid<=y for x,y in wells)
        opening = any(x<=mid<=y for x,y in portals) or abs(mid)>small
        A,B = ring(a,-.083),ring(b,-.083)
        if not opening:
            wall(p,A,B,level,level+.126,bronze,mullion,.177)
        if garden:
            c,d = ring(a)*edge,ring(b)*edge
            # The sky remains open between the bamboo and the concrete.
            lip = (ring(a)*1.125,c,d,ring(b)*1.125)
            p.face([(q[0],8.114,q[1]) for q in lip],cedar,alder)
            continue
        for h,t,depth,col,mat in [(7.845,.183,.223,cedar,alder),
                                  (8.027,.091,.331,ink,mullion),
                                  (8.118,.041,.327,amber,light)]:
            wall(p,A,B,h,h+t,col,mat,depth)
        rail(p,ring(a,-.348),ring(b,-.348),8.128,.022,bronze,mullion)
    # The vestibule at the centre is one sweeping opening. The point
    # of the curved balcony is visible just inside the timber reveal.
    for side in (-1,1):
        q = ring(side*small,.195)
        p.box(q,.699,.158,level,top-level,copper,finish=boards)
        p.box(q+[-.38,0.],.081,.211,level,top-level+.176,bronze,finish=mullion)
        p.box(q-[.427,0.],.022,.034,level+.23,top-level-.37,amber,finish=light)
    knots = np.linspace(small,2*pi-small,11)
    for a,b in zip(knots,knots[1:]):
        wall(p,ring(a,.18),ring(b,.18),top-.127,top+.18,copper,alder,.754)
        wall(p,ring(a,-.248),ring(b,-.248),top+.122,top+.164,bronze,mullion,.114)
        wall(p,ring(a,.12),ring(b,.12),top-.146,top-.124,amber,light,.113)
    front = np.array([0.,1.])
    for s in (-1,1):
        here = np.array([-30.96,s*3.761])
        standoff(p,here,front,level+.701,.789,1.115,'seating')
        p.box(here,.081,.175,level,.691,bronze,front,metal)
        p.box(here,.391,.568,level,.047,bronze,front,mullion)
    # Exhibition posters between the return and the two curved courtyards.
    for s in (-1,1):
        for j,key in enumerate(['Recital','Chamber','Orchestra']):
            theta = s*(2.232+j*.088)
            u = unit(ring(theta-.01)-ring(theta+.01))
            standoff(p,ring(theta,-.158),u,level+.612,.955,1.528,key)


def foyer(print_set):
    p = auditorium()
    p.maps.update(print_set)
    curved(p)
    yield from p.finish()


def terminal(p,at,u,base):
    p.box(at,.187,.178,base,.026,ink,u,mullion)
    p.box(at,.061,.039,base+.019,.253,ink,u,mullion)
    p.box(at,.33,.07,base+.121,.238,(38,35,33),u,mullion)
    p.box(at+along(u,0.,.038),.286,.016,base+.145,.183,(36,84,94),u,mullion)
    p.box(at+along(u,0.,-.038),.059,.011,base+.225,.024,satin,u,mullion)
    p.box(at+along(u,0.,.196),.288,.126,base+.006,.019,(39,37,32),u,mullion)


def sales(p):
    """The two curved windows between the plaza door and the return."""
    # Both ledges follow the surveyed bronze glazing bars.
    centres = [[-35.731,-22.043],[-35.538,-20.663],[-35.44,-19.269]]
    for i,(a,b) in enumerate(zip(centres,centres[1:])):
        u = unit(np.subtract(b,a))
        v = along(u,0.,1.)
        at = .5*np.add(a,b)
        counter = 2.736 if i else 2.898
        p.box(at-.102*v,1.396,.124,1.809,counter-1.784,copper,u,alder)
        p.box(at-.042*v,1.367,.784,counter-.067,.064,(116,92,71),u,boards)
        p.box(at-.046*v,1.384,.802,counter-.013,.031,bone,u,mullion)
        p.box(at+.205*v,.411,.212,counter+.017,.009,bronze,u,mullion)
        p.box(at+.195*v,.393,.184,counter+.026,.004,satin,u,mullion)
        p.box(at-.065*v,1.398,.104,4.213,3.923,low,u,boards)
        p.box(at+.067*v,1.387,.171,4.077,.138,bronze,u,metal)
        p.box(at+.164*v,1.299,.062,4.079,.045,amber,u,light)
        p.box(at+.067*v,1.368,.147,3.985,.096,bronze,u,metal)
        # A small microphone grille through the laminate and a counter
        # display behind it. Leave a clear sightline into the office.
        port = at+v*.031+u*.117
        for r,d,col in ((.112,.037,satin),(.094,.049,ink),(.082,.058,bronze)):
            a,b = port,port+d*v
            p.tube((a[0],3.34,a[1]),(b[0],3.34,b[1]),r,col,16,finish=mullion)
        for j in range(-3,4):
            p.box(port+v*.061,.147-j*j*.007,.009,3.34+j*.021,.008,satin,u,mullion)
        terminal(p,at-v*.301-u*.392,-u,counter+.023)
    axis = unit(np.subtract(centres[2],centres[0]))
    origin = np.array(centres[1])
    p.box(origin+along(axis,0.,-.105),5.354,.146,4.137,3.984,(157,101,69),axis,boards)
    plaque(p,origin+along(axis,0.,.206),axis,4.364,2.404,.749,'sales')
    p.box(origin+along(axis,0.,-1.13),4.022,2.059,4.031,.165,bone,axis,boards)
    p.box(origin+along(axis,0.,-.645),2.957,.091,3.994,.038,amber,axis,light)
    p.box(origin+along(axis,0.,-2.132),4.276,.15,level-.252,6.449,cedar,axis,alder)
    for s in (-1,1):
        p.box(origin+along(axis,1.444*s,-.961),.118,2.067,level-.116,2.317,copper,axis,boards)
    # Ticket-office access from the lobby, by the angled side door.
    u = np.array([1.,0.])
    counter_front = np.array([-32.77,-24.82])
    wall(p,(-35.601,-18.021),(-35.468,-19.272),level,8.109,copper,boards)
    wall(p,(-35.747,-22.038),(-36.524,-24.766),level,8.109,copper,boards)
    wall(p,(-35.611,-18.024),(-34.371,-18.387),level,8.109,bone,boards)
    wall(p,(-34.371,-18.387),(-34.371,-24.984),level,8.109,bone,boards)
    wall(p,(-36.524,-24.766),(-34.371,-24.984),level,8.109,bone,boards)
    standoff(p,[-34.17,-19.739],np.array([0.,-1.]),level+.563,.817,1.151,'seating')
    p.box(counter_front,3.052,.226,level,6.251,(152,90,54),u,alder)
    plaque(p,counter_front+[0.,.195],u,4.178,1.88,.482,'tickets')


def north_door(p):
    a,b = np.array([-38.105,-17.945]),np.array([-36.979,-18.3])
    u = unit(b-a)
    v = along(u,0.,1.)
    mid = (a+b)*.5
    crown = 4.592
    p.box(mid,1.214,.176,crown,.127,bronze,u,metal)
    p.face(strip(a,b,crown+.12,8.126-crown-.12),pane,glass)
    leaf = atrium()
    leaf.face(strip(a,b,1.96,2.57),pane,glass)
    for q in (a+u*.046,b-u*.049):
        leaf.box(q,.072,.071,level+.017,crown-level-.028,bronze,u,metal)
    for y,h in ((level+.016,.13),(crown-.133,.115)):
        leaf.box(mid,1.064,.07,y,h,bronze,u,metal)
    pull(leaf,b-u*.162-v*.029,-u,level+.716)
    rail(leaf,a+.082*u+.151*v,b-.083*u+.151*v,level+1.05,.023,satin)
    for at in (a+.106*u,b-.112*u):
        rail(leaf,at,at+.156*v,level+1.05,.018,satin)
    yield from leaf.hinged(a,-1)


def service(print_set):
    p = atrium()
    p.maps.update(print_set)
    sales(p)
    guest(p)
    spine(p)
    yield from north_door(p)
    yield from p.finish()


def flush(p,at,u):
    """Recessed service doors with flush push plates in the oak."""
    v = along(u,0.,1.)
    p.box(at,2.153,.105,level,2.557,low,u,boards)
    p.box(at+v*.052,2.011,.036,level,2.47,ink,u,mullion)
    for s in (-1.,1.):
        pos = at+v*.117+u*s*.5
        p.box(pos,.986,.09,level+.009,2.427,(150,87,45),u,boards)
        p.box(pos+v*.046,.975,.017,level+.028,.149,satin,u,mullion)
        p.box(pos+v*.057-u*s*.356,.092,.027,level+.616,.681,satin,u,mullion)
        p.box(pos+v*.078-u*s*.374,.186,.059,level+.965,.033,bronze,u,mullion)


def leaflets(p,at,u,y,name):
    # Folded programmes in a thin bronze rack on the counter.
    v = along(u,0.,1.)
    p.box(at,.198,.104,y,.022,(78,54,39),u,mullion)
    p.box(at-.037*v,.189,.023,y,.182,(88,67,47),u,mullion)
    for j in range(4):
        centre = at+v*(.017*j-.026)
        bottom = y+.023
        p.box(centre,.166,.016,bottom,.267,buff,u,mullion)
        p.run(centre,u,.164,bottom,.267,name,.011)
    p.box(at+.052*v,.196,.014,y+.014,.07,brass,u,mullion)


def guest(p):
    u = np.array([1.,0.])
    # Slatted returns on either side of the elevator. The bar of
    # polished stone steps down at the end towards the ticket counter.
    for left,right in [(-31.17,-25.33),(-25.3,-20.464)]:
        wall(p,(left,-24.839),(right,-24.839),level,8.143,(173,108,63),alder,.29)
        wall(p,(left,-24.636),(right,-24.636),level,level+.149,bronze,mullion,.14)
    desk(p,[-30.126,-22.23],u,5.873,'service')
    q = np.array([-23.517,-24.371])
    p.box(q,3.162,.677,level,4.45,(201,178,142),u,boards)
    p.box(q+[0.,.358],2.063,.24,level,2.658,bronze,u,metal)
    p.box(q+[0.,.427],1.817,.131,level,2.522,ink,u,metal)
    for s in (-1,1):
        p.box(q+[s*.446,.517],.883,.066,level+.016,2.459,satin,u,'brushed metal')
        p.box(q+[s*1.008,.476],.126,.038,level+1.229,.166,ink,u,mullion)
        p.box(q+[s*1.006,.497],.065,.019,level+1.269,.034,amber,u,light)
    p.box(q+[1.221,.357],.137,.041,level+.901,.309,bronze,u,metal)
    p.box(q+[1.221,.396],.073,.032,level+.992,.076,satin,u,mullion)
    plaque(p,q+[0.,.391],u,level+2.786,1.628,.423,'elevator')


def desk(p,at,u,width,key):
    u = np.array(u)
    v = along(u,0.,1.)
    at = np.array(at)
    for s in (-1,1):
        h = .884 if s<0 else 1.119
        p.box(at+u*s*(width*.5-.251)-1.18*v,.5,1.637,level,h-.041,copper,u,boards)
        p.box(at+u*s*(width*.5-.251)-1.228*v,.513,1.545,level+h-.064,.079,bone,u,mullion)
    for left,right,h in [(-width*.5,-width*.277,.884),(-width*.277,width*.5,1.119)]:
        col = .5*(left+right)
        spot = at+u*col
        p.box(spot,right-left,.72,level+.008,h-.022,copper,u,alder)
        p.box(spot+v*.37,right-left,.057,level,.086,bronze,u,mullion)
        p.box(spot+v*.379,right-left,.044,level+h-.107,.037,amber,u,light)
        p.box(spot,right-left,.91,level+h-.064,.079,bone,u,'limestone')
    plaque(p,at+v*.404+.218*u,u,level+.329,1.63,.421,key)
    terminal(p,at-u*width*.179,-u,level+1.135)
    leaflets(p,at+.331*width*u,u,level+1.135,'Chamber')
    leaflets(p,at+.368*width*u,u,level+1.135,'Orchestra')


def spine(p):
    u = np.array([1.,0.])
    a,b = -19.26,31.042
    # Recede below the overhang of the office wing. The campus mesh
    # ends above the ceiling of this corridor. The inner wall follows
    # the main level drawing, clear of the tight turn at the north end.
    p.box([.5*(a+b),-23.451],b-a,4.024,4.723,.147,bone,u,boards)
    p.box([.5*(a+b),-24.651],b-a,.218,level,3.142,(197,175,135),u,boards)
    p.box([.5*(a+b),-24.512],b-a,.165,level,.177,bronze,u,mullion)
    for x in np.arange(a+1.5,b,3.082):
        p.pole((x,-23.144),4.697,.056,.132,bronze,12,finish=mullion)
        p.pole((x,-23.144),4.687,.021,.091,amber,12,finish=light)
    for x in (-16.916,-9.744,-1.22,11.49,22.104,28.8):
        flush(p,np.array([x,-24.474]),u)
    for x in (-14.223,14.646,26.271):
        standoff(p,np.array([x,-24.351]),u,level+.616,.842,1.17,'seating')
    wall(p,(30.982,-24.699),(30.982,-21.41),level,5.25,bone,boards,.311)
    # Choral terrace side. The toilet and support rooms follow the
    # twelve-degree axis of the hall.
    a,b = np.array([30.439,-19.647]),np.array([37.071,11.62])
    u = unit(b-a)
    inward = along(u,0.,1.)
    wall(p,a,b,level,8.15,(165,102,54),alder,.224)
    wall(p,a+inward*.163,b+inward*.163,level,level+.134,bronze,mullion,.125)
    for dist in (4.105,8.369,15.536,20.413,27.018,30.651):
        at = a+dist*u+inward*.159
        flush(p,at,u)
        if dist>25.:
            plaque(p,at+inward*.156,u,level+2.662,1.52,.395,'toilets')
    for d in (12.462,23.661):
        standoff(p,a+u*d+inward*.227,u,level+.597,.921,1.281,'seating')
    wall(p,b,b-inward*6.736,level,8.146,bone,boards)
    wall(p,a,a-inward*6.416,level,8.146,bone,boards)
