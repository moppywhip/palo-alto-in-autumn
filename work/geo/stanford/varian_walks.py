"""Paving and railings of the Varian courtyard and its three approaches."""
import numpy as np

from huang import panel
from pieces import along
import varian as v

stone = (218,206,184)
clay = (209,193,161)
shade = (163,150,130)
ink = (104,98,85)
turf = (134,143,81)
metal = (82,82,75)
satin = (155,148,129)
garden = 'grass'


def line(p,q,r,radius=.021,color=metal):
    p.tube(q,r,radius,color,7,caps=False,finish='bronze')


def rail(p,points):
    """Dual round rails, vertical stanchions and turned down ends."""
    for i,(x,y,z) in enumerate(points):
        foot = .536 if i in (0,len(points)-1) else -.018
        line(p,(x,y+foot,z),(x,y+.876,z),.023)
        if foot<0.:
            p.pole((x,z),y-.012,.048,.063,metal,8,finish=v.fine)
    for a,b in zip(points,points[1:]):
        for h in (.536,.875):
            line(p,(a[0],a[1]+h,a[2]),(b[0],b[1]+h,b[2]),.022,satin)


def steps(f,p,center,direction,width,run,n,low,high):
    """Cast treads. Only the stone is part of the walking surface."""
    rise = (high-low)/n
    depth = run/n

    def pt(t,w,y):
        x,z = center+along(direction,t,w)
        return x,y,z

    def face(mesh,a,b,left,right,y,h,color,finish):
        mesh.face([pt(a,left,y),pt(a,right,y),pt(b,right,h),pt(b,left,h)],color,finish)

    half = width/2
    for i in range(n):
        a,h = depth*i,low+(i+1)*rise
        face(f,a,a,-half,half,h-rise,h,shade,v.walk)
        face(f,a,a+depth,-half,half,h,h,stone,v.walk)
        face(p,a+.036,a+.071,-half+.093,half-.093,h+.003,h+.003,ink,v.fine)
        for edge in (-half,half):
            if i:
                p.face([pt(a,edge,low),pt(a,edge,h),pt(a+depth,edge,h),
                        pt(a+depth,edge,low)],shade,'concrete')
    for edge in (-half+.096,half-.096):
        rail(p,[pt(-.213,edge,low+rise),pt(.098,edge,low+rise),
                pt(run-depth+.098,edge,high),pt(run+.21,edge,high)])


def side(p,x,z,a,b,low,high,along_x=False):
    """Concrete cheek between two adjacent grades, with a projecting cap."""
    def point(t,h):
        return (x+t,h,z) if along_x else (x,h,z+t)

    for height,color in ((0.,shade),(.084,stone)):
        u,w = low if height==0. else high
        p.face([point(a,u-.036),point(b,w-.036),
                point(b,high[1]+height),point(a,high[0]+height)],color,'concrete')
    ax = np.array([0.,0.,.084]) if along_x else np.array([.084,0.,0.])
    u,w = np.array(point(a,high[0]+.084)),np.array(point(b,high[1]+.084))
    p.face([u-ax,w-ax,w+ax,u+ax],stone,'concrete')


def via(f,p):
    # Short entrance stair in Via Pueblo, about 1.3 m below the upper court.
    a,b = -37.445,-32.084
    c,d = 148.38,149.56
    xs = [v.west,-39.,a,b,-31.,-29.,-24.,-12.,0.,v.corner]
    def paving(x):
        if a<=x<=b:
            return 6.487
        return np.interp(c,[v.north,151.92],[v.via(x),v.sill(x)])

    for x,y in zip(xs,xs[1:]):
        panel(f,x,y,v.north,c,[v.via(x),paving(x),paving(y),v.via(y)],clay)
        if x==a:
            steps(f,p,((a+b)/2,c),(0.,1.),b-a,d-c,3,6.487,6.91)
            panel(f,a,b,d,151.92,6.91,stone)
        else:
            panel(f,x,y,c,151.92,[paving(x),v.sill(x),v.sill(y),paving(y)],turf,garden)
    # The long plinth closes the light wells beneath the original window bays.
    for x,y in ((v.west, v.entrance-1.113),(v.entrance+1.113,v.corner)):
        p.box(((x+y)/2,151.29),y-x,.312,6.25,1.389,shade,finish='concrete')
        p.box(((x+y)/2,151.213),y-x,.26,7.635,.099,stone,finish='concrete')
    for x in (a,b):
        p.box((x,150.11),.175,2.45,6.429,1.021,shade,finish='concrete')
        p.box((x,150.11),.205,2.465,7.45,.063,stone,finish='concrete')


north_run = [v.first,v.last,161.64,163.21,171.62,v.link,v.start]
ramp_y = [v.bottom,6.763,7.347,7.347,8.023,v.top,v.top]
walk_y = [v.bottom,v.landing,7.906,7.918,8.023,v.top,v.top]
banks = [v.north,*north_run,v.finish,v.back,195.,204.,211.,v.apron,v.south]
low = [v.via(v.toe),v.bottom,6.682,6.794,6.816,6.875,6.94,v.street,
       v.street,7.145,7.224,7.33,7.41,7.438,7.44]


def approach(z):
    return np.interp(z,banks,low)


retainer = 8.24
inner,outer = 6.322,8.75


def lane(z):
    return np.interp(z,[v.finish,v.back,195.,v.gate,v.return_wall,211.,v.apron,v.south],
                     [v.top,7.299,7.381,v.east_walk,v.east_walk,7.481,7.566,v.palms(outer)])


def terrace(x,z):
    end = np.clip((z-v.apron)/(v.south-v.apron),0.,1.)
    return v.verge(z)+(v.palms(x)-v.palms(v.corner))*end


def bed(x,z):
    # The low bed starts at the far side of the stairs and becomes
    # level with the path beside the palms.
    t = np.clip((z-v.finish)/(v.back-v.finish),0.,1.)
    h = np.interp(x,[v.lip,v.toe],[v.top,v.street])
    level = lane(z)+(approach(z)-lane(z))*np.clip((x-outer)/(v.toe-outer),0.,1.)
    edge = lane(v.back)+(approach(v.back)-lane(v.back))*(x-outer)/(v.toe-outer)
    return np.where(z>=v.back,level,h*(1.-t)+edge*t)


def bank(x,z):
    return np.where(x<retainer,terrace(x,z),bed(x,z))


def ramp(f,p):
    # At the north corner one can either climb the eight steps or follow
    # the long ramp to the same upper walk, with a landing halfway up.
    for x,y in zip((v.corner,v.stair,v.ramp,v.wall),(v.stair,v.ramp,v.wall,v.toe)):
        panel(f,x,y,v.north,v.first,[v.via(x),v.bottom,v.bottom,v.via(y)],clay)
    panel(f,v.corner,v.stair,v.first,v.last,
          [v.bottom,v.landing,v.landing,v.bottom],turf,garden)
    p.box((5.593,154.566),3.26,.656,6.528,1.914,shade,finish='concrete')
    steps(f,p,((v.stair+v.ramp)/2,v.first),(0.,1.),v.ramp-v.stair,
          v.last-v.first,8,v.bottom,v.landing)
    for i,(a,b) in enumerate(zip(north_run,north_run[1:])):
        u,w = walk_y[i:i+2]
        y,h = ramp_y[i:i+2]
        if i:
            panel(f,v.corner,v.ramp,a,b,[u,w,w,u],clay)
        panel(f,v.ramp,v.wall,a,b,[y,h,h,y],stone)
        panel(f,v.wall,v.toe,a,b,[approach(a),approach(b),approach(b),approach(a)],turf,garden)
        side(p,v.wall,0.,a,b,[approach(a),approach(b)],[y,h])
        if i<4:
            side(p,v.ramp,0.,a,b,[y,h],[u,w])
    for x in (v.ramp+.116,v.wall-.116):
        points = []
        for a,b in zip(north_run[:4],north_run[1:5]):
            points.extend(np.linspace(a,b,int(np.ceil((b-a)/1.91)),endpoint=False))
        points.extend([north_run[4],north_run[4]+.296])
        rail(p,[(x,np.interp(z,north_run,ramp_y),z) for z in points])
    edge = np.arange(v.last+.10,171.3,1.72)
    rail(p,[(v.ramp-.124,np.interp(z,north_run,walk_y),z)
            for z in np.r_[v.last-.13,edge,171.48,171.77]])
    # East stair from Lomita Mall. The piers beside the two beds bound
    # the flight, leaving an uninterrupted walk through its centre.
    panel(f,v.corner,v.lip,v.start,v.finish,v.top,stone)
    steps(f,p,(v.toe,(v.start+v.finish)/2),(-1.,0.),v.finish-v.start,
          v.toe-v.lip,8,v.street,v.top)
    for z in (v.start,v.finish):
        side(p,0.,z,v.lip,v.toe,[v.street,v.street],[v.top,v.street],True)
    for a,b in zip(banks,banks[1:]):
        panel(f,v.toe,v.east,a,b,[approach(a),approach(b),v.lomita(b),v.lomita(a)],stone)
        panel(p,v.toe,v.east,a,a+.012,[approach(a)+.003]*2+
              [v.lomita(a)+.003]*2,shade,v.fine)


def courtyard(f,p):
    import shriram
    f.palette('patio',shriram.pavers(),v.walk,.94)
    xs = [v.court,-30.,-22.,-13.,-2.,v.corner]
    for a,b in zip(xs,xs[1:]):
        y,h = v.patio(a),v.patio(b)
        f.print_face([(a,y,v.link),(a,y,v.back),(b,h,v.back),(b,h,v.link)],
                     'patio',a/5.,v.back/5.,b/5.,v.link/5.)
    # The apron faces the palm rows and Moore Materials Research.
    xs = [v.west,-39.,-29.,-24.,-12.,0.,v.corner]
    for a,b in zip(xs,xs[1:]):
        panel(f,a,b,v.apron,216.02,[v.arcade(a),v.arcade(a),v.arcade(b),v.arcade(b)],clay)
        panel(f,a,b,216.02,v.south,
              [v.arcade(a),v.palms(a),v.palms(b),v.arcade(b)],clay)
        panel(p,a,a+.014,v.apron,v.south,
              [v.arcade(a)+.003,v.palms(a)+.003,v.palms(a)+.003,v.arcade(a)+.003],
              shade,v.fine)


def east(f,p):
    # A second, narrower stair cuts through the pair of hedges on the
    # Lomita face of Physics. The landing lies one metre above the path.
    z = [v.finish,v.back,195.,v.gate,204.,v.return_wall,211.,v.apron,v.south]
    for a,b in zip(z,z[1:]):
        crossing = v.gate<=a<v.return_wall
        if not crossing:
            y,h = terrace(retainer,a),terrace(retainer,b)
            panel(f,v.corner,retainer,a,b,[v.verge(a),v.verge(b),h,y],turf,garden)
            panel(f,retainer,outer,a,b,[lane(a),lane(b),lane(b),lane(a)],turf,garden)
            side(p,retainer,0.,a,b,[lane(a),lane(b)],[y,h])
        # The walk bends slightly west to pass the last hedge at the palms.
        def edges(t):
            offset = np.interp(t,[211.,215.], [0.,-1.11])
            return [outer,10.19+offset,v.lip+offset,v.toe]
        before,after = edges(a),edges(b)
        for i in range(3):
            corners = ((before[i],a),(after[i],b),(after[i+1],b),(before[i+1],a))
            points = [(x,bed(x,z),z) for x,z in corners]
            if crossing or (a>=v.back and i==1):
                f.face(points,stone,v.walk)
            else:
                f.face(points,turf,garden)
    panel(f,v.corner,inner,v.gate,v.return_wall,v.east_door,stone)
    steps(f,p,(outer,(v.gate+v.return_wall)/2),(-1.,0.),v.return_wall-v.gate,
          outer-inner,7,v.east_walk,v.east_door)
    for z in (v.gate,v.return_wall):
        side(p,0.,z,inner,retainer,[v.east_walk]*2,[v.east_door]*2,True)
    for a,b,n in ((v.finish,v.gate,12),(v.return_wall,217.96,9)):
        line = np.unique(np.r_[np.linspace(a,b,n),[z for z in (v.back,195.,211.,v.apron) if a<z<b]])
        rail(p,[(retainer,terrace(retainer,z)+.07,z) for z in line])


def build(f,p):
    via(f,p)
    ramp(f,p)
    courtyard(f,p)
    east(f,p)
