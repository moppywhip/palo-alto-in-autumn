"""Furnished exhibit wings of Hoover Tower.

From either doorway the long illuminated case is on the left. The local
origin is the middle of the entrance wall and -z points away from it.
Clear panes can be viewed from both sides. Solid plinths, benches and
tables are taken into account by the player and third-person camera.
"""
from math import sin, cos
import numpy as np
from pieces import Pieces, strip, along
from hoover import axis
from hoover_lobby import base, span
from hoover_labels import introduce, issues, prints, lange, teal, plum, ivory
import hoover_radio
import berlin_fragment

glass = 'clear glazing'
steel = 'gallery metal'
lamp = 'gallery lamp_glass'
wood = 'oak_wood'
metal = (45,41,37)
oak = (160,111,76)
wall = (230,223,211)
shadow = (69,56,45)
suede = (218,207,186)
back = -12.006
half = 4.511
lhs = (0.,-1.)
rhs = (0.,1.)
across = (1.,0.)
transmission = (30,255,0)


def shell(p, sign):
    jamb = 1.3545*sign
    # Two short returns close the gaps behind the plaster piers.
    p.box((0,back-.069),half*2+.17,.14,0,4.029,wall,finish='museum plaster')
    p.box((0,back+.018),half*2,.048,0,.233,shadow,finish=wood)
    # Terminate the ceiling and the two rows of track at the room
    # side of the plaster piers. Pushing the boards up to zero puts
    # their end grain on the same plane as the opposite lobby wall.
    end = -.191
    at,depth = (back+end)*.5,end-back
    p.box((0,at),9.121,depth,4.003,.103,(122,101,81),finish=wood)
    for a,b in [(-half,jamb-1.17),(jamb+1.17,half)]:
        p.box(((a+b)*.5,-.126),b-a,.243,0,4.031,wall,finish='museum plaster')
        p.box(((a+b)*.5,-.256),b-a,.065,0,.227,shadow,finish=wood)
    p.box((jamb,-.127),2.35,.25,2.815,1.24,wall,finish='museum plaster')
    # The letters lie on the rotunda side of the pier. The second
    # infill wall starts at the inner jamb, clearing the glass leaves.
    p.run((sign*3.147,.009),across,1.067,1.585,.097,'entrance')
    p.box((jamb+1.993,-.309),1.02,.084,.535,1.816,shadow,finish=wood)
    p.run((jamb+1.993,-.356),(-1.,0.),.983,.581,1.749,'title')
    for s in (-1,1):
        p.box((s*(half+.055),at),.112,depth,0,4.024,wall,finish='museum plaster')
        p.box((s*(half-.023),at),.052,depth,0,.223,shadow,finish=wood)
        p.box((s*(half-.13),at),.27,depth,3.238,.776,(169,155,135),finish='museum plaster')
    # Staggered grain boards, acoustic slots, beams and two pairs of tracks.
    colors = [(194,156,104),(162,115,72),(223,194,155),(127,92,70),(217,197,162)]
    for i in range(-21,22):
        p.box((i*.199,at),.192,depth,3.936,.077,colors[(9*i+i//3)%5],finish=wood)
    for z in (-1.451,-4.511,-7.482,-10.596):
        p.box((0,z),8.53,.302,3.727,.228,(125,86,64),finish=wood)
    for v in (-3.03,-.901,.913,3.117):
        p.box((v,at),.061,depth,3.676,.055,metal,finish=steel)
        for j in range(7):
            x,z = v,-1.129-1.654*j
            d = -.092 if v<0 else .092
            p.pole((x,z),3.521,.16,.017,metal,8,finish=steel)
            a = np.array((x,3.55,z))
            b = np.array((x+d,3.391,z-.084 if j%2 else z+.039))
            p.tube(a,b,.073,metal,11,finish=steel)
            p.tube(b,b+.025*(b-a),.053,(241,215,183),12,finish=lamp)


def bench(p, z):
    p.box((0,z),.64,1.728,.332,.088,metal,finish='iron')
    for s in (-1,1):
        p.box((0,z+s*.761),.581,.065,.042,.293,shadow,finish='iron')
        p.box((0,z+s*.761),.663,.077,.001,.074,metal,finish='iron')
    # Rolled edges and piping around the two cushion panels.
    for k in (-1,1):
        c = (0,z+k*.432)
        for y,w,h,d,color in [(.39,.67,.043,.861,(187,172,155)),
                              (.432,.677,.086,.856,suede),(.518,.649,.018,.837,ivory)]:
            p.box(c,w,d,y,h,color,finish='upholstery')


def lightbox(p, west):
    tone = (163,139,166) if west else teal
    z0,z1 = -11.413,-.779
    mid = .5*(z0+z1)
    width = z1-z0
    for x,w,y,h,c,finish in [(-4.37,.067,0,3.18,tone,'museum plaster'),
                               (-3.94,.824,.017,.112,metal,'iron'),
                               (-3.933,.864,.125,.626,ivory,'wood'),
                               (-3.97,.781,.743,.063,ivory,steel),
                               (-3.974,.747,2.849,.05,(243,226,197),lamp),
                               (-3.956,1.051,2.896,.196,ivory,'wood'),
                               (-3.927,1.088,2.971,.027,metal,steel)]:
        p.box((x,mid),w,width,y,h,c,finish=finish)
    for z in [z0,z1]:
        p.box((-3.967,z),.921,.076,0,2.963,ivory,finish='iron')
    # A narrow reveal separates the panes and lets the recessed light
    # pick out the vertical joints in the glass.
    for i in range(8):
        a = z1-i*width/8
        b = z1-(i+1)*width/8
        z = .5*(a+b)
        p.face(strip((-3.521,a),(-3.521,b),.742,2.141),transmission,glass)
        p.box((-3.521,b),.011,.016,.728,2.125,(119,123,112),finish=steel)
        p.box((-4.301,z+.256),.048,.564,1.284,.452,(115,105,83),finish=steel)
        p.run((-4.273,z+.256),lhs,.557,1.301,.428,'story%d'%i)
        p.box((-4.301,z),.052,1.297,1.082,.012,(198,171,128),finish=steel)
        p.box((-4.233,z),.126,.919,.802,.14,ivory,finish=steel)
        if not west and i<4:
            p.box((-4.253,z-.266),.047,.328,1.697,.433,shadow,finish=steel)
            p.run((-4.227,z-.266),lhs,.42*issues[i][3],1.702,.42,'paper%d'%i)
        if i==6 and west:
            # No bevel in this bay. Both the coiled cable and the headset
            # rest on the flat desk, level with the front of the case.
            yield from hoover_radio.station(p,(-4.004,.806,z))
        else:
            p.face([(-3.619,.743,a),(-3.619,.743,b),(-3.849,.879,b),(-3.849,.879,a)],
                   ivory,steel)
            p.print_face([(-3.625,.751,z+.131),(-3.625,.751,z-.131),
                          (-3.797,.852,z-.131),(-3.797,.852,z+.131)],'story%d'%i)
    if west:
        # Two 1917 food administration posters and the original survey
        # photographs of the entrance arch and arcades.
        for z,w,h,y,key,uv in [
                (-1.68,.559,.826,1.783,'wheat',(.155,.094,.841,.916)),
                (-2.617,.749,.494,1.865,'ration',(0,0,1,1)),
                (-4.202,1.169,.845,1.833,'view1',(.026,.049,.956,.948)),
                (-5.886,.613,.875,1.772,'view20',(.067,.053,.949,.937)),
                (-7.028,.585,.814,1.86,'view22',(.061,.055,.951,.941))]:
            p.box((-4.269,z),.03,w+.035,y-.015,h+.032,ivory,finish=steel)
            p.print_face(strip((-4.251,z+w*.5),(-4.251,z-w*.5),y,h),key,*uv)


def cloche(p, x,z,w,d,y,h):
    corners = [(x-i*w*.5,z+j*d*.5) for i,j in [(1,1),(-1,1),(-1,-1),(1,-1)]]
    for a,b in zip(corners,corners[1:]+corners[:1]):
        p.face(strip(a,b,y,h),transmission,glass)
        p.tube((a[0],y+h,a[1]),(b[0],y+h,b[1]),.004,(140,162,167),5,finish=steel)
    p.face([(a,y+h,b) for a,b in corners],transmission,glass)


def table(p,x,z,w,d):
    for s in (-1,1):
        for t in (-1,1):
            p.box((x+s*(w*.5-.081),z+t*(d*.5-.081)),.079,.079,0,.868,metal,finish='iron')
        p.box((x+s*(w*.5-.081),z),.056,d-.139,.706,.057,shadow,finish=steel)
    p.box((x,z),w,d,.768,.09,(89,58,44),finish='iron')
    p.box((x,z),w+.011,d+.011,.857,.055,oak,finish=wood)
    p.box((x,z),w-.069,d-.072,.912,.018,ivory,finish=steel)


def banner(p, x,z,dx,index):
    _,_,_,uv,aspect = prints[index]
    w = 1.557
    width = w-.055
    height = width/aspect
    y = 2.366-height*.5
    p.box((x,z),w,.063,.587,3.111,plum,dx,'wood')
    a = (x,z)+along(dx,-width*.5,.038)
    b = (x,z)+along(dx, width*.5,.038)
    p.print_face(strip(a,b,y,height),'archive%d'%index,*uv)
    p.run((x,z),dx,1.315,y-.447,.342,'date%d'%index,.037)
    for v in [y-.019,y+height]:
        p.box(along(dx,0,.04)+(x,z),w-.019,.017,v,.018,ivory,dx,steel)
    for v in (.583,3.691):
        p.box((x,z),w+.098,.089,v,.046,metal,dx,steel)


def wall_section(p):
    # Chipped Berlin Wall fragment with paint on the broken front face.
    # It stands in a clear hood on a steel cradle with four castors.
    x,z = -.116,-11.336
    for s in (-1,1):
        p.box((x,z+s*.224),1.411,.054,.159,.092,metal,finish='iron')
        for t in (-1,1):
            u,v = x+t*.583,z+s*.214
            p.tube((u-.049,.076,v),(u+.049,.076,v),.076,metal,14,finish=steel)
            p.box((u,v),.109,.107,.114,.071,(145,145,141),finish=steel)
    p.box((x,z),1.384,.484,.236,.084,shadow,finish='iron')
    for s in (-1,1):
        p.box((x+s*.591,z+.223),.068,.058,.266,.12,(94,86,79),finish='iron')
    berlin_fragment.chipped(p,x,z)
    cloche(p,x,z,1.644,.736,.022,1.368)

def history_room(p):
    for x,index in [(-1.087,5),(1.077,6)]:
        banner(p,x,back+.057,across,index)
    wall_section(p)
    for i,z in enumerate([-1.651,-3.734,-5.817,-7.9,-9.983]):
        banner(p,half-.055,z,rhs,i)
    p.box((3.081,back+.223),1.568,.37,0,2.684,ivory,finish='museum plaster')
    p.run((3.081,back+.417),across,1.538,1.586,1.065,'view1')
    p.run((3.081,back+.417),across,.997,.476,.767,'story1')
    for i,z in enumerate([-3.363,-6.124,-8.898]):
        table(p,3.381,z,1.18,2.391)
        # Low acrylic covers over these flat, mounted prints.
        for j in range(3):
            v = z+.642*(j-1)
            sheet = [('wheat','ration','story0'),('view20','view1','story2'),
                     ('view22','story6','story7')][i][j]
            a,b = (3.019,3.628) if sheet!='ration' else (3.183,3.534)
            w = .434 if sheet.startswith('view') else .515
            h = .942 if j else .957
            p.box(((a+b)*.5,v),b-a,w,.931,h-.931,(221,206,183),finish=steel)
            uv = (.155,.094,.841,.916) if sheet=='wheat' else (0,0,1,1)
            p.print_face([(a,h+.002,v-w*.5),(a,h+.002,v+w*.5),
                          (b,h+.002,v+w*.5),(b,h+.002,v-w*.5)],sheet,*uv)
        cloche(p,3.381,z,1.105,2.284,.928,.314)


notes = [(249,137,174),(150,210,240),(239,200,94),(89,204,164),(235,151,210)]


def freedom_room(p):
    # A maple writing table and the steel-pinned community board wrap
    # around the far corner. Notes on the glass curl out at the bottom.
    table(p,2.897,back+.458,1.825,.719)
    p.run((2.906,back+.01),across,2.28,2.037,.947,'fellows')
    for i in range(5):
        x = 2.1+.399*i
        p.box((x,back+.022),.361,.043,1.121,.683,(36,71,79),finish=steel)
        p.run((x,back+.047),across,.354,1.125,.645,'story%d'%(i+2))
        p.box((x,back+.608),.102,.099,.93,.019,notes[i],finish=steel)
    p.pole((3.592,back+.351),.932,.141,.062,(162,121,91),13,finish=steel)
    for i in range(11):
        a = i*2.4
        b = 1.126+.054*sin(a*.637)
        p.tube((3.592+.041*sin(a),.991,back+.351+.043*cos(a)),
               (3.592+.071*sin(a),b,back+.351+.081*cos(a)),
               .0058,notes[i%5],7,finish=steel)
    z=-10.267
    x=half-.055
    p.box((x,z),.052,2.347,.79,1.346,ivory,finish='museum plaster')
    p.run((x-.035,z),rhs,1.861,1.816,.149,'board')
    for u in (-1,1):
        for v in (-1,1):
            p.tube((x-.016,1.472+.579*u,z+1.09*v),
                   (x-.061,1.472+.579*u,z+1.09*v),.027,(149,143,127),10,finish=steel)
    for i in range(13):
        v=z+.956*sin(i*3.632)
        y=1.212+.298*cos(1.618*i)
        if i==4 or i==9:
            continue
        p.face([(x-.077,y+.028,v-.061),(x-.081,y,v+.055),
                (x-.042,y+.119,v+.083),(x-.042,y+.147,v-.033)],notes[i%5],steel)
    p.box((-.961,back+.13),3.963,.161,.434,3.323,teal,finish='museum plaster')
    p.run((-.899,back+.218),across,1.45,.774,2.549,'title')
    for x in (-1.042,.952):
        p.box((x,back+.281),1.685,.114,.029,.386,metal,finish='iron')
        p.box((x,back+.401),1.679,.607,.246,.255,suede,finish='upholstery')
    table(p,2.783,-5.45,1.256,2.506)
    # Two pairs of documents lie in each half of a low acrylic case.
    # The page turns towards the visitor. Fold each lower edge gently
    # back onto the mat. The caption is on the visitor's side.
    for i,(_,_,_,ratio) in enumerate(issues):
        v = -6.308+.577*i
        t = .051*cos(i*3.55)
        tangent = (sin(t),cos(t))
        def paper(x,height,d):
            a,b = along(tangent,x,d)
            return (2.898+a,height,v+b)
        w = .519*ratio
        p.box((2.898,v),w+.041,.554,.932,.021,(219,198,167),tangent,'wood')
        for a,b in ((-.2595,-.051),(-.051,.214),(.214,.2595)):
            def edge(x,d):
                return paper(x,.958+max(0.,d-.214)*.164,d)
            p.print_face([edge(-w*.5,b),edge(w*.5,b),edge(w*.5,a),edge(-w*.5,a)],
                         'paper%d'%i,0.,.5+a/.519,1.,.5+b/.519)
        p.print_face([paper(-.205,.934,.624),paper(.205,.934,.624),
                      paper(.205,.953,.466),paper(-.205,.953,.466)],'issue%d'%i)
    cloche(p,2.783,-5.45,1.154,2.425,.927,.387)
    for i,(_,_,_,aspect) in enumerate(lange):
        z = -1.951-1.693*i
        p.box((half-.06,z),.11,1.246,.561,2.616,teal if i%2==0 else (157,65,55),finish=wood)
        p.run((half-.12,z),rhs,.989,2.894,.102,'war')
        h = 1.146/aspect
        p.run((half-.121,z),rhs,1.146,2.209-.5*h,h,'lange%d'%i)
        p.run((half-.12,z),rhs,.85,.832,.653,'camp%d'%i)


def galleries():
    for sign in (-1,1):
        west = sign<0
        center = np.array([sign*span,0.,-10.0945])
        axes = np.array([[0.,0.,sign],[0.,1.,0.],[-sign,0.,0.]])
        p = Pieces(base+center@axis,axes@axis)
        introduce(p,west)
        shell(p,sign)
        yield from lightbox(p,west)
        for z in [-3.256,-8.511]:
            bench(p,z)
        if west:
            history_room(p)
        else:
            freedom_room(p)
        yield from p.finish()
