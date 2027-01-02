"""The stair behind Packard's folded glass wall, seen from SEQ Plaza.

The survey includes the mullions and all the individual lights. Keep them.
Three kinds of false reflections (including a material named after reflected
leaves) and the four bands between them now use the native glazing pass.
"""
import numpy as np

from pieces import Pieces, along, strip, unit
import packard as k

silver = (177,180,174)
dark = (83,92,91)
riser = (154,150,141)
edge = (207,201,192)
concrete = (206,200,186)
jamb = (129,132,125)
fine = 'gallery metal'
stone = 'cast concrete'
glass = 'clear glazing'
pane = (54,255,0)
levels = (k.base,11.63,15.98)


def material(m):
    key = m['name']
    if key.startswith('ph_packard_clear_') or key=='ph_packard_spandrel':
        return {'name':glass}
    return m


def point(q,y):
    return q[0],y,q[1]


def guard(p,a,b,lo,hi):
    """Brushed rails and posts above the stair stringers."""
    for offset,r in ((.21,.012),(.48,.012),(.78,.018),(.94,.034)):
        p.tube(point(a,lo+offset),point(b,hi+offset),r,silver,6,caps=False,finish=fine)
    length = np.linalg.norm(np.subtract(b,a))
    for t in np.linspace(0.,1.,1+int(np.ceil(length/1.25))):
        p.pole(a+t*np.subtract(b,a),lo+(hi-lo)*t-.08,1.04,.023,dark,6,finish=fine)


def flight(p,lo,hi,start,end,z):
    depth = 1.94
    steps = 13
    xs,ys = np.linspace((start,lo),(end,hi),steps+1).T
    for a,b,y in zip(xs,xs[1:],ys[1:]):
        p.box(((a+b)*.5,z),abs(a-b),depth,y-(hi-lo)/steps,
              (hi-lo)/steps,riser,finish=stone)
    for side in (-1.,1.):
        d = z+side*depth*.5
        for w,h,c in ((.32,-.17,edge),(.05,-.36,dark)):
            corners = [(start,lo+h-w*.5,d),(end,hi+h-w*.5,d),
                       (end,hi+h+w*.5,d),(start,lo+h+w*.5,d)]
            p.face(corners,c,fine)
        guard(p,np.array([start,d]),np.array([end,d]),lo,hi)
    # Sloping soffit and the stair's exposed lower flange.
    for offset,c in ((-.33,concrete),(-.07,riser)):
        p.face([(start,lo+offset,z-depth*.5),(start,lo+offset,z+depth*.5),
                (end,hi+offset,z+depth*.5),(end,hi+offset,z-depth*.5)],c,stone)


def walls(p):
    # The edge of the far wall also carries the clerestory along the
    # south wing. Screening the model at that line keeps the side windows
    # open to the sky. All dimensions here run along the angled glazing.
    bend = np.array([5.61,10.65])
    left = np.array([17.95,5.29])
    for a,b,windows in ((np.array([.09,.17]),bend,True),(bend,left,False)):
        u = unit(b-a)
        length = np.linalg.norm(a-b)
        p.face(strip(a,b,k.base,20.59-k.base),concrete,stone)
        if windows:
            for y in levels[1:]:
                for t in np.arange(1.57,length-.77,1.58):
                    q = a+along(u,t,-.08)
                    p.box(q,1.55,.09,y+.33,2.76,jamb,u,fine)
                    p.box(q+along(u,0.,-.06),1.40,.055,y+.44,2.54,(79,94,96),u,'glass')
        else:
            for t in (length-2.27,length-4.12):
                for y in levels[:2]:
                    q = a+along(u,t,-.07)
                    p.box(q,1.68,.11,y,2.59,jamb,u,fine)
                    p.box(q+along(u,0.,-.07),1.56,.055,y,2.52,(161,158,147),u,fine)
    # Roof trusses meet the skew ridge under the surveyed skylight.
    for t in (3.69,6.71,10.06,13.42,15.05):
        y = 20.83+.17*t
        d = .62+(16.91-t)*5.86/13.5
        a,b,c = (t,y,.22),(t,23.78,d),(t,20.18,d*.57)
        for u,v in ((a,b),(a,c),(b,c)):
            p.tube(u,v,.068,silver,6,caps=False,finish=fine)
    for z in (.48,1.27):
        p.tube((2.82,20.18,z),(16.33,20.18,z),.072,dark,6,caps=False,finish=fine)


def stair():
    """Keep the survey and entry hardware in the plaza frame. Measure
    the four flights separately, from the corner beside the main doors.
    """
    ux,uz = unit(np.array([15.432,6.562]))
    axes = np.array([[ux,0.,uz],[0.,1.,0.],[-uz,0.,ux]])@k.axis
    p = Pieces(k.origin+np.array([-131.164,0.,111.544])@k.axis,axes)
    walls(p)
    for lo,hi in zip(levels,levels[1:]):
        half = (lo+hi)*.5
        flight(p,lo,half,4.25,8.32,1.86)
        flight(p,half,hi,8.32,4.25,4.06)
        p.box((10.15,2.96),3.66,4.14,half-.34,.34,edge,finish=stone)
        guard(p,np.array([8.32,.89]),np.array([11.98,.89]),half,half)
        guard(p,np.array([11.98,.89]),np.array([11.98,5.03]),half,half)
        # Return behind the mullion into the gallery on the angled wall.
        p.box((2.74,1.78),3.02,1.78,hi-.35,.35,edge,finish=stone)
        p.box((3.46,3.85),1.58,2.36,hi-.35,.35,edge,finish=stone)
        guard(p,np.array([1.23,.89]),np.array([4.25,.89]),hi,hi)
        guard(p,np.array([1.23,.89]),np.array([1.23,2.36]),hi,hi)
        if hi==levels[-1]:
            guard(p,np.array([4.25,.89]),np.array([4.25,2.86]),hi,hi)
    for t,z in ((11.82,1.11),(11.82,4.81),(3.02,4.81)):
        p.box((t,z),.24,.24,k.base,12.92,silver,finish=fine)
    return p.finish()


def entry(p):
    # Four narrow door leaves below the aluminum transom and name.
    # Retain the recessed glass, the joints between leaves and the
    # opening light on the right. Fit rails, kick plates and handles.
    u = np.array([.03497,.999388])
    q = np.array([-132.266,108.38])
    for y,h,c in ((0.,.157,jamb),(.81,.16,silver),(2.19,.07,silver)):
        p.box(q+along(u,0.,-.10),4.27,.055,k.base+y,h,c,u,'metal')
    for j in (-1.70,-.70,.30,1.30):
        side = 1 if j in (-1.70,.30) else -1
        mid = q+along(u,j,-.119)
        for s in (-.443,.443):
            p.box(mid+along(u,s),.06,.042,k.base,2.24,silver,u,'metal')
        pivot = mid+along(u,.33*side,-.095)
        p.pole(pivot,k.base+.74,.49,.023,silver,8,finish=fine)
        for y in (.79,1.18):
            p.tube(point(pivot,k.base+y),point(pivot+along(u,0.,.107),k.base+y),
                   .018,dark,6,finish=fine)
    # Powered door control beside the transom.
    plate = q+along(u,2.58,-1.071)
    p.box(plate,.17,.065,k.base+.91,.21,(46,83,115),u,'metal')
    p.tube(point(plate,k.base+1.015),point(plate+along(u,0.,-.078),k.base+1.015),
           .056,edge,10,finish=fine)
    # Paired glass doors beneath the two arches by the olive grove.
    # Keep the recessed fanlights and mullions cut in the survey.
    for at,direction,y,w in (([-124.358,137.744],[1.,0.],7.273,4.58),
                             ([-118.57,131.17],[.1814,-.9834],7.17,4.38)):
        q = np.array(at)+along(direction,0.,.105)
        p.box(q,w,.063,y+2.30,.15,silver,direction,'metal')
        p.box(q,1.616,.064,y,.207,jamb,direction,'metal')
        p.box(q,.081,.065,y,2.3,silver,direction,'metal')
        for s in (-1,1):
            grip = q+along(direction,s*.116,.097)
            p.pole(grip,y+.788,.386,.019,edge,8,finish=fine)
            for h in (.82,1.14):
                p.tube(point(grip,y+h),point(grip+along(direction,0.,-.105),y+h),
                       .015,jamb,6,finish=fine)
