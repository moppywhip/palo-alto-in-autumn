"""The portal and central railing at 550 Jane Stanford Way.

Dimensions come from the opening in the survey. The ashlar, metal,
patterned archivolts and door divisions are drawn in the arch frame.
"""
from math import pi, sin, cos, sqrt
import numpy as np
from PIL import Image, ImageDraw
from pieces import Pieces, print_word
from hoover import origin, axis, landing

spring=10.3383
clear=1.424
glass_z=-.691
stone='dressed travertine'
relief='carved travertine'
bronze='antique bronze'
light=(212,196,164)
buff=(201,184,155)
ochre=(179,155,119)
umber=(143,118,91)
iron=(57,55,48)
gold=(195,149,86)


def polar(r,z,t):
    return np.array([r*cos(t),spring+r*sin(t),z])


def band(p,profile,n=75,material=stone):
    # Revolve the section over the spring. Keep the front, bevel
    # and the deep stone return on different smoothing groups.
    for a,b in zip(profile,profile[1:]):
        for i in range(n):
            u=i*pi/n
            v=(i+1)*pi/n
            p.face([polar(*a[:2],u),polar(*b[:2],u),
                    polar(*b[:2],v),polar(*a[:2],v)],b[2],material)


def lozenge(p,pos,tx,ty):
    # A four-sided cut and a short flat crown. Use facets at the
    # corners so the pattern catches raking light from the west.
    peak=pos+(0.,0.,.021)
    corners=[pos-tx,pos-ty,pos+tx,pos+ty]
    inset=[peak+(c-pos)*.27 for c in corners]
    for j in range(4):
        p.face([corners[j-1],corners[j],inset[j],inset[j-1]],
               light if j%2 else buff,relief)
    p.face(inset,light,relief)


def braid(p,r,width,z,count):
    for i in range(count):
        t=(i+.5)*pi/count
        u=np.array([cos(t),sin(t),0.])
        v=np.array([-sin(t),cos(t),0.])
        lozenge(p,polar(r,z,t),u*width*.5,v*(r*pi/count*.489))


def arch(p):
    band(p,[(1.413,glass_z-.014),(1.481,-.304,ochre),(1.575,.031,buff),
            (1.608,.064,light),(1.626,.064,buff),(1.637,.049,ochre),
            (1.723,.049,umber),(1.734,.067,light),(1.755,.067,buff),
            (1.79,.001,ochre),(1.855,-.014,ochre),(1.981,.224,buff),
            (2.044,.427,buff),(2.073,.51,light),(2.183,.51,umber),
            (2.193,.526,light),(2.231,.479,buff),(2.242,.466,ochre),
            (2.249,.444,umber)])
    braid(p,1.68,.087,.051,57)
    braid(p,2.132,.108,.513,77)
    # Alternating widths with a wider crown stone. Narrow joints are
    # physical gaps with a darker continuous face behind them.
    band(p,[(2.231,.444),(3.514,.444,umber)])
    widths=[1.21,1.,.88,1.22,.81,.96,1.06,.91,1.11,.94,.98,.75]
    edges=np.cumsum([0.,*widths,1.55,*widths[::-1]])
    edges*=pi/edges[-1]
    tones=[(207,192,164),(212,197,170),(202,185,157),
           (213,199,174),(201,185,157),(209,191,159)]
    for i,(a,b) in enumerate(zip(edges,edges[1:])):
        color=tones[(i*19+(i//5)*3)%len(tones)]
        dist=.466+.003*(i*7%5)
        angles=np.linspace(a+.00155,b-.00155,5)
        for u,v in zip(angles,angles[1:]):
            p.face([polar(2.233,dist,u),polar(3.519,dist,u),
                    polar(3.519,dist,v),polar(2.233,dist,v)],color,stone)
        for t in [angles[0],angles[-1]]:
            side=[polar(2.234,.444,t),polar(3.519,.444,t),
                  polar(3.519,dist,t),polar(2.234,dist,t)]
            p.face(side if t==angles[0] else side[::-1],ochre,stone)
    band(p,[(3.493,.439),(3.519,.509,buff),(3.535,.525,light),
            (3.636,.525,ochre),(3.649,.527,light),
            (3.677,.499,buff),(3.686,.425,ochre)])
    braid(p,3.585,.10,.527,87)


def columns(p):
    # Two round shafts on each side, with broader square bases.
    # The shorter impost and its column are recessed by one order.
    def block(x,z,w,d,y,h,color):
        p.box((x,z),w,d,y,h,color,finish=stone)

    for sign in (-1,1):
        block(sign*2.82,.077,1.685,.716,landing-.139,spring-landing+.139,(204,191,170))
        block(sign*1.713,-.391,.598,.676,landing,spring-landing,ochre)
        block(sign*1.986,.151,1.096,.65,landing,1.13,light)
        block(sign*3.50,.411,2.828,.267,landing-.79,1.893,buff)
        block(sign*3.50,.463,2.853,.183,landing+1.103,.046,light)
        block(sign*3.50,.493,2.851,.141,landing-.067,.077,ochre)
        for j,(x,z,r,start,span) in enumerate([
                (1.754,.149,.178,1.532,.442),
                (2.222,.441,.19,1.978,1.717)]):
            low=spring-.252-.062*(1-j)
            block(sign*(start+span*.5),z-.113,span,.573,low,.245,buff)
            block(sign*(start+span*.5),z+.088,span+.039,.243,low+.208,.05,light)
            block(sign*(start+span*.5),z+.174,span+.014,.053,low+.026,.169,ochre)
            nx=round(span/.089)
            for k in range(nx):
                for row in range(2):
                    center=np.array([sign*(start+(k+.5)*span/nx),low+.071+.079*row,z+.203])
                    lozenge(p,center,np.array([.043,0.,0.]),np.array([0.,.043,0.]))
            sx=sign*x
            foot=landing+1.097
            top=low-.215

            def drum(y,h,ra,rb,color):
                p.pole((sx,z),y,h,ra,color,24,end_radius=rb,caps=False,finish=stone)
            drum(foot,.04,r+.052,r+.052,light)
            drum(foot+.04,.075,r+.052,r,buff)
            drum(foot+.115,top-foot-.115,r,r-.014,light)
            drum(top,.031,r,r+.012,ochre)
            drum(top+.031,.034,r+.012,r,light)
            drum(top+.065,.15,r,r+.062,buff)
            for k in range(9):
                theta=(k+.5)*pi/9.
                out=np.array([cos(theta),0.,sin(theta)])
                side=np.array([-out[2],0.,out[0]])*.058
                root=np.array([sx,top+.064,z])+out*r
                tip=root+out*.081+(0.,.13,0.)
                stem=(root+tip)*.5+out*.023
                for d in (-1.,1.):
                    a=root+side*d*.32
                    b=tip+side*d
                    leaf=[root,stem,b,a]
                    p.face(leaf if d<0 else leaf[::-1],light,relief)
                    leaf=[stem,tip,tip+side*d*.57-out*.016,b]
                    p.face(leaf if d<0 else leaf[::-1],ochre,relief)
            drum(low-.022,.034,r+.062,r+.068,light)
            block(sx,z,r*2+.135,r*2+.135,low-.022,.033,buff)


def street_number(p):
    # Raised figures west of the outer band. Narrow enough to cast
    # three separate shadows across the smooth face of the portal.
    five=[(.94,1.),(.1,1.),(.055,.56),(.32,.62),(.7,.61),
          (.93,.48),(1.,.29),(.874,.093),(.59,.01),(.27,.019),(0.,.127)]
    zero=[(.5+.475*cos(a),.5+.499*sin(a)) for a in np.linspace(0,2*pi,21)]
    for i,path in enumerate([five,five,zero]):
        xyz=[(-4.399+.084*i+.065*x,spring-.213+.105*y,.445) for x,y in path]
        for a,b in zip(xyz,xyz[1:]):
            p.tube(a,b,.0092,(49,41,31),6,finish=bronze)


def doors(p):
    # Seven lights above the entrance, two pairs in the doors, one
    # in each sidelight. The heavy mullions meet the arch on a radius.
    glass=(177,255,0)
    oxide=(53,60,57)
    shadow=(37,37,33)
    brass=(164,133,79)
    panel=p
    def frame(u,w,y,h,d=.041,z=glass_z+.017,rgb=iron):
        panel.box((u,z),w,d,y,h,rgb,finish=bronze)

    def pane(g,x,w,y,top):
        a,b=x-w*.5,x+w*.5
        g.face([(a,y,glass_z),(b,y,glass_z),(b,top,glass_z),(a,top,glass_z)],
               glass,'clear glazing')

    head=landing+2.363
    pane(p,0,2*clear,head,spring)
    for j in range(24):
        arc=[polar(clear,glass_z,i*pi/48) for i in range(2*j,2*j+3)]
        p.face([(0.,spring,glass_z),*arc],glass,'clear glazing')
    band(p,[(clear-.079,glass_z+.045),(clear+.041,glass_z+.045,iron),
            (clear+.049,glass_z-.016,shadow)],48,bronze)
    # Four transom rows up to the spring and two more in the arch.
    for i in range(7):
        y=head+i*(spring-head)/3.48
        half=sqrt(max(0.,clear**2-max(0,y-spring)**2))
        if half>.17:
            wide=i in (0,3)
            frame(0.,2*half,y-.026,.068 if wide else .031,.061 if wide else .042)
    for i in range(-3,4):
        x=i*.407
        top=spring+sqrt(clear**2-x*x)
        frame(x,.073 if abs(i)==2 else .027,head,top-head)
    for u in [-1.384,-.817,.817,1.384]:
        frame(u,.076,landing,spring-landing,.113,glass_z+.033)
    def base(sign,x,w):
        # Weathered kick plates and raised panel moulding.
        frame(sign*x,w,landing,.335,.069,glass_z+.04,oxide)
        frame(sign*x,w-.09,landing+.049,.222,.025,glass_z+.081,shadow)
        frame(sign*x,w-.126,landing+.066,.188,.022,glass_z+.089,oxide)
        frame(sign*x,w,landing+.323,.018,.019,glass_z+.081,brass)
        for i in range(1,4):
            y=landing+.323+i*.498
            frame(sign*x,w,y,.035,.033,glass_z+.038)

    moving=[]
    for sign in (-1,1):
        pane(p,sign*1.103,.531,landing,head)
        base(sign,1.103,.498)
        # Moving surfaces own their hinges. The handle, bars and glass
        # rotate together when the walker approaches either side.
        leaf=Pieces(origin,axis)
        panel=leaf
        pane(leaf,sign*.393,.751,landing+.334,head-.05)
        base(sign,.412,.765)
        frame(sign*.406,.027,landing+.34,1.94,.03,glass_z+.043)
        frame(sign*.772,.06,landing+.33,2.03,.057,glass_z+.042)
        frame(sign*.033,.06,landing+.024,2.34,.079,glass_z+.034)
        frame(sign*.401,.778,head-.102,.083,.075,glass_z+.031,oxide)
        # U-shaped pulls with a warmer grip, on narrow black backplates.
        x=sign*.068
        frame(x,.073,landing+.742,.481,.014,glass_z+.083,shadow)
        for z in [.793,1.185]:
            leaf.tube((x,landing+z,glass_z+.083),(x,landing+z,glass_z+.176),.017,brass,10)
        leaf.pole((x,glass_z+.174),landing+.778,.425,.0174,gold,12)
        moving.append((leaf, sign))
        panel=p
    frame(0.,2.86,landing,.009,.195,glass_z+.049,(128,112,86))
    # Two visitor notices on the right sidelight. The real sheets
    # change. Summarize the permanent exhibits and visiting information.
    notices=[
        ('Hoover Tower','OBSERVATION DECK','Floor 14','Lou Henry Hoover','Carillon'),
        ('Exhibitions','GROUND FLOOR','Herbert Hoover','Lou Henry Hoover','Galleries')]
    for i,lines in enumerate(notices):
        sheet=Image.new('RGB',(256,340),(235,234,214))
        draw=ImageDraw.Draw(sheet)
        draw.rectangle((13,12,242,327),outline=(138,131,115),width=2)
        draw.rectangle((27,97,228,102),fill=(141,41,33))
        for j,line in enumerate(lines):
            w=[201,175,145,168,81][j]
            print_word(sheet,line,((256-w)//2,[49,121,171,231,263][j],w,31 if j==0 else 17),(65,51,43))
        key='tower-notice-'+str(i)
        p.palette(key,sheet,'notice paper')
        p.run((1.099,glass_z+.012),np.array([1.,0.]),.238,landing+1.416-.504*i,.316,key)
    return moving


def rail(p):
    # One centred railing. The cap runs above the posts by the same
    # amount on both flights and across the level landing.
    posts=[(1.293,6.045),(1.704,5.915),(2.432,5.655),(3.151,5.395),
           (3.892,5.135),(4.123,5.005),(5.249,5.005),
           (5.856,4.875),(6.451,4.615),(6.716,4.485)]
    line=[(1.266,6.047),(1.4,6.047),(4.086,5.005),(5.274,5.005),(6.731,4.449)]
    for z,h in posts:
        top=np.interp(z,*zip(*line))+.816
        p.pole((0.,z),h-.032,top-h+.039,.021,iron,10,finish=bronze)
        p.pole((0.,z),h-.022,.041,.05,iron,12,finish=bronze)
        p.pole((0.,z),top-.035,.061,.031,(131,99,61),10)
    for (z0,h0),(z1,h1) in zip(line,line[1:]):
        for dy,r,c in [(.816,.027,iron),(.852,.027,gold)]:
            p.tube((0.,h0+dy,z0),(0.,h1+dy,z1),r,c,12,finish=bronze)


def lanterns(p):
    for side in [-1,1]:
        x=side*6.968
        z=5.407
        shaft=(196,188,165)
        patina=(68,82,74)
        p.box((x,z),.647,.621,4.179,.806,buff,finish=stone)
        p.box((x,z),.703,.662,4.982,.073,light,finish=stone)
        profile=[(5.052,.184,buff),(5.121,.184,light),(5.22,.123,shaft),
                 (7.603,.095,shaft),(7.642,.132,patina),(7.693,.132,patina),
                 (7.88,.206,patina),(7.914,.216,patina),(8.313,.228,(224,212,169)),
                 (8.367,.249,patina),(8.581,.049,patina),(8.723,.009,patina)]
        for (a,r,_),(b,t,color) in zip(profile,profile[1:]):
            material=stone if b<7.642 else 'hoover lamp_glass' if b==8.313 else bronze
            p.pole((x,z),a,b-a,r,color,8,end_radius=t,caps=False,finish=material)
        for j in range(8):
            c=cos(pi*j/4)
            s=sin(pi*j/4)
            p.tube((x+.208*c,7.854,z+.208*s),(x+.231*c,8.34,z+.231*s),
                   .018,patina,6,caps=False)
            p.tube((x+.157*c,7.667,z+.157*s),(x+.221*c,7.96,z+.221*s),
                   .021,patina,6,caps=False)


def front():
    p=Pieces(origin,axis)
    arch(p)
    columns(p)
    street_number(p)
    moving=doors(p)
    rail(p)
    lanterns(p)
    yield from p.finish()
    for leaf,sign in moving:
        yield from leaf.hinged((sign*.788, glass_z+.025), sign)
