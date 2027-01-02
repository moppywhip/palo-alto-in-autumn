"""North Service Road between Bass Biology and Gates.

The public route is high on the Gates side. The road and north planting
descend under North-South Axis. A single smoothed terrain surface folds
both paths down into the loading well. Replace just this cut and its edges.

Use CoDa's Jane Stanford Way axes. Heights here are absolute *game*
metres to match the profiles from the 2020 USGS cloud.
"""
import numpy as np
import shapely as sh

from boundary import clip_faces
import coda
import north_stair as stair
from pieces import Pieces

origin = coda.anchor * [1.,0.,1.]
axis = coda.axis
west,portal,east = -191.63,-116.24,-105.73
elbow,nook = -137.24,-117.86
north,south = -41.43,-21.81
court,return_end = -50.62,-55.54
lip,back = -28.42,-27.61
kerb = -24.94

# Stations along the walk, road centre and Bass-side toe of the slope.
# Include the flat at the Gates turnout as well as both changes of pitch.
station = [west,-186.1,-180.,-174.,-166.,-159.,-152.,-148.,-145.,-139.,elbow,
           -135.,-131.,-125.,-120.,portal,-114.,-110.,east]
pavement = [6.515,6.48,6.37,6.28,6.18,6.06,5.97,5.94,5.89,5.81,5.79,
            5.75,5.69,5.50,5.36,5.24,5.19,5.11,5.07]
road = [6.48,6.23,5.72,5.02,4.03,3.19,2.34,1.98,1.89,1.86,1.80,
        1.64,1.20,.49,-.13,-.416]
slope = [6.46,6.42,6.41,5.64,4.67,3.68,2.80,2.35,2.18,2.06,2.,
         1.96,1.48,.73,.24,.07]
verge = [6.51,6.45,6.41,6.32,6.28,6.31,6.48,6.50,6.48,6.46,6.46,
         6.44,6.43,6.38,6.29,5.57,5.26,5.20,5.12]


def city(xz):
    return np.asarray(xz)@axis[::2,::2]+origin[::2]


centre = city([-148.,-31.])
# Keep the grade changes as vertices along the cut. Otherwise a long
# terrain face can bridge the bend in the verge at the east corner.
outline = ([(x,north) for x in station if x<=elbow]+
           [(elbow,court),(nook,court),(nook,return_end)]+
           [(x,return_end) for x in station if x>=portal]+
           [(east,z) for z in (-41.,lip,back,kerb)]+
           [(x,south) for x in reversed(station)]+
           [(west,z) for z in (kerb,back,lip,-32.325,-36.03,-39.13)])
limit = sh.Polygon(city(outline))
outside = sh.box(*limit.bounds).buffer(160.).difference(limit)
sh.prepare(limit)


def path(x):
    return np.interp(x,station,pavement)


def drain(x):
    return np.interp(x,station[:len(road)],road)


def walk(x,z):
    """Raised walk, apron over the portal, and bank up to the Gates wall."""
    bank = np.clip((z-kerb)/(south-kerb),0.,1.)
    rise = np.interp(x,station,verge)-path(x)
    # Small crossfall, then the uphill leg toward the Bass entrance.
    return (path(x)+bank*rise+.012*np.clip(kerb-z,0.,2.65)
            +np.clip((-z-41.)*.012,0.,.19)*np.clip((-x-106.)*.12,0.,1.))


def ramp(x,z):
    """Two shallow gutters flank the lane with a planted shoulder beyond."""
    y = drain(x)
    toe = np.interp(x,station[:len(slope)],slope)
    bank = np.clip((-z-36.03)/3.10,0.,1.)
    return y+.018*np.minimum(abs(z+32.325),3.7)+bank*(toe-y-.066)


def grade(x,z):
    return np.where((x<portal)&(z>=court)&(z<lip),ramp(x,z),walk(x,z))


def crossings(v):
    """Drop the 20 cm kerb where both walks meet North-South Axis.

    The laser points run level across the kerb here. The survey mesh
    continues two narrow raised strips through both crossing lines.
    """
    p = v['p']
    ids = np.flatnonzero(np.all(abs(p[:,::2]-city([-102.,-33.5]))<15.,axis=1))
    u,_,t = coda.local(p[ids]).T
    # Five pairs of upper corners. The lower corners are at 4.92–5.05.
    raised = (abs(u+102.)<.13)&(t>-46.3)&(t<-21.)&(p[ids,1]>5.1)
    p[ids[raised],1] -= .176


def excavate(v,ix):
    """Cut at the walls and stitch the new edge to intersecting faces."""
    if not len(ix):
        return v,ix
    a,b,c,d = limit.bounds
    x,_,z = v['p'].T
    if x.min()>c or x.max()<a or z.min()>d or z.max()<b:
        return v,ix
    xx,zz = x[ix],z[ix]
    near = np.flatnonzero((xx.min(1)<c)&(xx.max(1)>a)&
                          (zz.min(1)<d)&(zz.max(1)>b))
    if not len(near):
        return v,ix
    hits = near[sh.intersects(limit,sh.polygons(v['p'][ix[near]][:,:,[0,2]]))]
    if not len(hits):
        return v,ix
    keep = np.ones(len(ix),bool)
    keep[hits] = False
    edge = clip_faces(v,ix[hits],outside)
    if not len(edge):
        return v,ix[keep]
    p = edge['p']
    rim = sh.distance(limit.boundary,sh.points(p[:,0],p[:,2]))<.0003
    u,_,t = coda.local(p[rim]).T
    # The northern edge lies just inside Bass. Round only to disambiguate
    # a face landing precisely on its lower court in float city coordinates.
    p[rim,1] = grade(u,np.round(t,3))
    indices = np.arange(len(v),len(v)+len(edge),dtype=ix.dtype).reshape(-1,3)
    return np.concatenate((v,edge)),np.concatenate((ix[keep],indices))


def planting(x,y,z,keep):
    ids = np.flatnonzero((abs(x-centre[0])<51.)&(abs(z-centre[1])<54.))
    ids = ids[sh.contains_xy(limit,x[ids],z[ids])]
    u,_,t = coda.local(np.column_stack((x[ids],y[ids],z[ids]))).T
    # Move the edge of the low planting into the Gates bed, including
    # the cedar beside the west approach. Keep the ash in the low court.
    bank = (t<kerb+.30)&(t>lip)
    t[bank] = kerb+.36+(kerb+.30-t[bank])*.35
    # The shrubs by the shaft belong beside the stair and along the
    # wall, clear of the landing and of the walk to the Bass entrance.
    wall = np.flatnonzero((u>=portal)&(u<-112.)&(t<-36.)&(t>-40.))
    t[wall] = np.linspace(-48.7,-30.2,len(wall))
    u[wall] = portal+.70
    beside = (u>stair.left)&(u<stair.right+.64)&(t<stair.turn)&(t>stair.entry)
    u[beside] = stair.right+.64+(u[beside]-stair.right)*.35
    y[ids] = grade(u,t)-.035
    x[ids],z[ids] = city(np.column_stack((u,t))).T
    keep[ids[(u<portal)&(t>=-36.08)&(t<=lip)]] = False
    keep[ids[(u>=portal+.95)&(t>-38.87)&(t<kerb)]] = False


def panel(p,a,b,c,d,height,rgb,finish='concrete',offset=0.):
    def corner(x,z):
        return (x,height(x,z)+offset,z)
    p.face([corner(a,c),corner(a,d),corner(b,d),corner(b,c)],rgb,finish)


def paving():
    p = Pieces(origin,axis)
    soil = (105,105,61)
    apron = (194,184,164)
    for j,(a,b) in enumerate(zip(station,station[1:])):
        # The continuous concrete path turns onto North-South Axis.
        panel(p,a,b,lip,back,walk,apron)
        panel(p,a,b,back,kerb,walk,(197+j%3,185+j%3,163+j%4))
        panel(p,a,b,kerb,south,walk,soil,'grass')
        if a>=portal:
            continue
        # At Bass the north bank steps back into a planted light well.
        if b>elbow:
            panel(p,a,b,court,north,ramp,soil,'grass')
        panel(p,a,b,north,-39.13,ramp,soil,'grass')
        panel(p,a,b,-39.13,-36.03,ramp,soil,'grass')
        panel(p,a,b,-36.03,-35.71,ramp,(152,147,134))
        panel(p,a,b,-35.71,-32.325,ramp,(108,105,100),'asphalt')
        panel(p,a,b,-32.325,-28.78,ramp,(107,104,99),'asphalt')
        panel(p,a,b,-28.78,lip,ramp,(152,147,134))
    # Extend the raised edge around the return of the building.
    panel(p,nook,portal,return_end,court,walk,(115,114,66),'grass')
    # Cut the stair out of the deck. The top landing covers only the
    # north end, leaving daylight above the second flight.
    xs = [portal,portal+.95,-114.,stair.left,-110.,stair.right,east]
    zs = [return_end,court,stair.entry,-41.,stair.turn,lip]
    for a,b in zip(xs,xs[1:]):
        for c,d in zip(zs,zs[1:]):
            if stair.left<=a<stair.right and stair.entry<=c<stair.turn:
                continue
            if (a>=stair.right and d<=stair.turn) or (a==portal and c>=court):
                panel(p,a,b,c,d,walk,soil,'grass')
            else:
                panel(p,a,b,c,d,walk,apron)
    stair.flights(p,walk)
    return p.finish()


stone = (191,174,148)
metal = 'gallery metal'


def wall(p,a,b,lo,hi,rgb,finish='concrete'):
    """A vertical run between two profile lines. Faces the left of a→b."""
    def point(q,f):
        return (q[0],f(*q),q[1])
    p.face([point(a,lo),point(b,lo),point(b,hi),point(a,hi)],rgb,finish)


def coping(x,z):
    return 7.61-.0135*(x+186.1)


def parapet(p):
    # The laser captures the broad cap almost a metre out from the
    # walk. The path falls a little faster than the cap at the east end.
    start = station[1]
    end = -115.36
    seams = np.linspace(start,end,25)
    def top(x,z):
        return coping(x,z)-.102
    for j,(a,b) in enumerate(zip(seams,seams[1:])):
        def low(x,z):
            return drain(x)-.14
        tone = [0,-4,1,-1,2,-2][j%6]
        wall(p,(b,lip),(a,lip),low,top,(162+tone,153+tone,135+tone))
        wall(p,(a,back),(b,back),lambda x,z:path(x)-.09,top,
             (185+tone,168+tone,144+tone),'limestone')
        wall(p,(a,back+.018),(b,back+.018),top,coping,stone,'limestone')
        wall(p,(b,lip-.018),(a,lip-.018),top,coping,stone,'limestone')
        panel(p,a,b,lip-.018,back+.018,coping,(218,204,179),'limestone')
        panel(p,b,a,lip-.018,back+.018,top,(123,114,97),'gallery carving')
        # Align the transverse joints with the panels in the wall.
        panel(p,a-.012,a+.012,back,kerb,walk,(138,125,105),metal,.005)
        if j:
            # Dark saw cuts continue across the coping.
            p.box((a,back+.012),.014,.028,path(a),coping(a,back)-path(a)-.01,
                  (127,111,92),finish=metal)
            panel(p,a-.008,a+.008,lip-.013,back+.013,coping,(121,109,94),metal,.004)
    wall(p,(start,lip),(start,back),lambda x,z:drain(x)-.1,coping,stone,'limestone')
    wall(p,(end,back),(end,lip),lambda x,z:path(x)-.1,coping,stone,'limestone')
    # Close the small curb as the ramp begins at the Campus Drive end.
    wall(p,(start,lip),(west,lip),ramp,walk,(154,143,121))


def joints(p):
    # Narrow ribbons at the toe of the two planting strips. Divide
    # at changes of slope so the reveals stay just above the pavement.
    for a,b in zip(station,station[1:]):
        panel(p,a,b,kerb-.142,kerb,walk,(211,201,177),metal,.009)
        panel(p,a,b,kerb-.157,kerb-.142,walk,(137,121,96),metal,.005)
        if b<=portal:
            for z in (-35.702,-28.79):
                panel(p,a,b,z-.014,z+.014,ramp,(73,69,60),metal,.006)
    for z in (-52.6,-49.6,-46.6,-38.66,-35.66,-32.66,-29.66):
        for a,b in ((portal+.96,-114.),(-114.,-110.),(-110.,-109.1 if z<-41. else east)):
            panel(p,a,b,z-.011,z+.011,walk,(142,129,109),metal,.006)
    # Drainage slot across the foot of the service ramp.
    a,b = -118.73,-118.45
    for c,d in ((-35.88,-32.325),(-32.325,-28.64)):
        panel(p,a,b,c,d,ramp,(45,43,36),metal,.005)
        for z in np.linspace(c+.044,d-.044,32):
            panel(p,a,b,z-.018,z+.018,ramp,(112,108,97),metal,.013)


def service_door(p):
    # This is the end of the playable service lane. The actual dock
    # continues below North-South Axis and the landscape above.
    a,b = -35.79,-29.02
    top = 4.18
    for c,d in [(court,a),(b,lip)]:
        wall(p,(portal,c),(portal,d),ramp,walk,stone)
    wall(p,(portal,a),(portal,b),lambda x,z:top,walk,(157,146,127))
    p.box((portal-.062,(a+b)/2),.124,b-a,-.52,top+.52,(61,62,55),finish='metal')
    # Recess the rolling slats behind heavy guides and two short guards.
    for k in range(21):
        p.box((portal-.134,(a+b)*.5),.056,b-a-.26,top-.219*(k+1),.201,
              (120,123,117),finish=metal)
    for z,side in ((a,1.),(b,-1.)):
        p.box((portal-.14,z),.31,.24,-.53,4.83,(73,73,67),finish='metal')
        x,t = portal-1.02,z-side*.13
        y = ramp(x,t)
        p.pole((x,t),y-.09,1.19,.10,(213,163,51),10)
        for k in range(2):
            p.pole((x,t),y+.73+k*.21,.10,.103,(56,56,54),10,finish=metal)
    p.box((portal-.29,(a+b)/2),.59,b-a+.42,top,.46,(139,130,114),finish='concrete')
    for z in (a+1.2,b-1.2):
        p.box((portal-.52,z),.15,.91,top-.092,.092,(71,68,61),finish=metal)
        p.box((portal-.56,z),.089,.79,top-.108,.046,(254,232,191),finish='gallery lamp_glass')
    # The deck and parapet turn the corner at the edge of the well.
    wall(p,(nook,court),(portal,court),ramp,walk,stone)
    p.box(((nook+portal)*.5,court-.18),portal-nook,.39,5.29,1.24,stone,finish='limestone')
    x = portal+.26
    for k in range(8):
        z = court+1.4+k*2.77
        y = walk(x,z)
        p.box((x,z),.51,2.77,y-.13,1.22,(181,167,143),finish='limestone')
        p.box((x,z),.57,2.768,y+1.09,.092,(209,194,165),finish='limestone')


def retaining():
    p = Pieces(origin,axis)
    joints(p)
    parapet(p)
    service_door(p)
    # Underlay fitting lowers the adjoining grass by up to 84 mm after
    # clipping. Close the exposed edges of the cast paving and soil.
    for a,b in zip(outline,outline[1:]+outline[:1]):
        wall(p,b,a,lambda x,z: grade(x,z)-.135,grade,(137,121,97))
    # Return the lab plinth into the low court. Its previous wall base
    # follows the interpolated ground, up to 2.6 m above the new grade.
    for a,b in zip(station[2:10],station[3:11]):
        wall(p,(a,-41.02),(b,-41.02),lambda x,z:ramp(x,z)-.19,
             lambda x,z:ramp(x,z)+.48,stone,'limestone')
    wall(p,(-136.80,-50.15),(-117.57,-49.99),
         lambda x,z:ramp(x,z)-.46,lambda x,z:3.20,(173,163,143))
    wall(p,(-117.57,-49.99),(-117.57,court),
         lambda x,z:ramp(x,z)-.46,lambda x,z:3.20,(173,163,143))
    return p.finish()


def install(scene):
    scene.overlay(None,paving(),'ground','North Service Road and Gates walk')
    scene.overlay(None,retaining(),'buildings','Bass service court')
    p = Pieces(origin,axis)
    stair.well(p)
    scene.overlay(None,p.finish(),'buildings','North Service stair')
