"""Cantor Arts Center, in a frame looking out from the museum to Lomita.

The open map contains both a survey surface over the forecourt and a set of
dressed stone steps. Use the dressed treads and the continuous top landing.
The 2020 USGS cloud locates the artwork, marker and tree wells on the court.
"""
from math import cos, sin, tau

import numpy as np
from PIL import Image, ImageDraw, ImageFont

import museum_mosaics
from pieces import Pieces, print_word, strip

angle=-.408504
c,s=cos(angle),sin(angle)
axis=np.array([[c,0,s],[0,1,0],[-s,0,c]])
origin=np.array([-1443.273,0.,273.151])
hall='buildings/r12236339-cantor-arts-center.glb'


def local(pts):
    return np.einsum('...i,ji->...j',pts-origin,axis)


def cast_panel(rng):
    w,h=768,512
    base=rng.normal(0,8.,(h,w)).astype('f')
    for n,v in [(12,3.2),(32,2.3),(96,2.8)]:
        im=Image.fromarray(rng.normal(0,v,(n,n)).astype('f'))
        base+=np.asarray(im.resize((w,h),Image.Resampling.BICUBIC))
    exposure=rng.random((h,w))
    base[exposure<.034]-=42
    base[exposure>.986]+=28
    # The dark center of each joint fits between two light arrises.
    for a in (base,base.T):
        a[:4]-=17
        a[-4:]-=17
        a[:2]-=46
        a[-2:]-=46
        a[4]+=15
        a[-5]+=12
    return Image.fromarray((base[:,:,None]+[205,198,186]).clip(0,255).astype('u1'))


def plaza():
    # The detailed survey ends under the sculpture. The 2025 ortho
    # continues this pavement all the way to the curb on Lomita Drive.
    p=Pieces(origin,axis)
    rng=np.random.default_rng(7415)
    surf=cast_panel(rng)
    p.palette('paving',surf,'integral color concrete',.832)
    def at(u,v):
        # Low point just inside the walk. Overlap the bottom of the
        # first riser. Carry the road crossfall past the tie at the east.
        return (u,2.505+.013*((v-11.78)/7.78)**2+.021*max(.0,(v-14.)/5.43)+.002*max(u,0.),v)
    xs=np.linspace(-9.876,9.876,11)
    zs=np.linspace(4.03,19.62,13)
    for z0,z1 in zip(zs,zs[1:]):
        for x0,x1 in zip(xs,xs[1:]):
            quad=[at(x0,z1),at(x1,z1),at(x1,z0),at(x0,z0)]
            p.print_face(quad,'paving')
    for z0,z1 in zip(zs,zs[1:]):
        for i,j in [(xs[0],(z0,z1)),(xs[-1],(z1,z0))]:
            a,b=[at(i,z) for z in j]
            p.face([(a[0],2.29,a[2]),(b[0],2.29,b[2]),b,a],(167,161,153))
    for x0,x1 in zip(xs,xs[1:]):
        a,b=at(x0,zs[-1]),at(x1,zs[-1])
        p.face([(a[0],2.29,a[2]),(b[0],2.29,b[2]),b,a],(157,151,138))
    # Utility lid on the centerline in front of the plinth.
    center=(.02,16.414)
    y=at(*center)[1]
    p.pole(center,y-.004,.012,.238,(110,103,93),48)
    p.pole(center,y+.007,.004,.221,(185,177,160),48)
    for i in [-.065,.065]:
        p.pole((i,center[1]),y+.011,.003,.014,(86,70,55))
    for xyz,normal,ix,rgb,mat in p.finish():
        if 'sheet' in mat:
            rgb=np.repeat(rng.integers(240,256,(len(xyz)//4,1)),4,axis=0)
        yield xyz,normal,ix,rgb,mat


def retain(key,pts,ix):
    if key=='cantor_artwork':
        # Keep the carved name on the lintel. Two symbolic figures
        # occupied the recesses for Rome and Painting in the base model.
        return ix[pts[ix,1].mean(axis=1)>18.]
    if key=='cantor_panel_gold':
        # The border is now laid into the front of the actual gold field.
        return ix[:0]
    if key=='cantor_unknown_panel':
        # Keep the stone backing, not the dark faces over the gilding.
        u,y,v=local(pts)[ix].mean(axis=1).T
        return ix[v<np.where(u<0.,-6.,-5.79)]
    if key in ('bronze_door','quad_recess_glass','old_union_iron','cantor_iron_grey'):
        u,y,v=local(pts)[ix].mean(axis=1).T
        return ix[~((abs(u)<5.65)&(y<9.66)&(v< -8.4)&(v> -9.))]
    return ix


def treads(pts,ix):
    p=local(pts)[ix]
    u,y,v=p.mean(axis=1).T
    # Preserve the side of each cheek wall as a barrier.
    keep=(np.ptp(p[:,:,0],axis=1)>8.)&(np.abs(u)<11.)&(v>-8.03)&(y<5.1)
    assert keep.sum()==64
    return ix[keep]


def planting(x,z,keep,understory):
    u=(x-origin[0])*c+(z-origin[2])*s
    v=(z-origin[2])*c-(x-origin[0])*s
    # Exclude shrubs assigned to the footprint of the sculpture or
    # underneath the stone steps. Keep the beds on both sides.
    keep &= ~((np.abs(u)<8.44)&(v>-.3)&(v<14.))
    # The two grass beds flank Museum Way, inside the outer walk.
    # Center the western myrtle in the bed instead of the asphalt edge.
    move=((u+3.516)**2+(v-40.503)**2<.003)
    x[move]-=.975*c
    z[move]-=.975*s
    u[move]-=.975
    # Leave breathing room for the walk and both lamp plinths.
    inset=np.abs(u-.13)
    strip=(v>32.0)&(v<45.94)&(inset<8.)
    keep &= ~(strip&((inset<4.03)|(inset>5.16)|(v<34.21)))
    for q,r in [(-4.298,34.33),(4.69,34.655)]:
        keep &= (u-q)**2+(v-r)**2>.212
    # The survey has grass in the two walks between the rows of
    # parked cars and myrtles. Keep it on the street side of the walk.
    bed=(v>40.7)&(v<147.)&(np.abs(u)<7.3)
    outside=np.where(u<0,4.43+.00246*(v-53.5),5.204-.00055*(v-53.5))
    keep &= ~(bed&understory&(np.abs(u)>outside))
    keep &= ~(understory&(v>147.)&(v<162.2)&(np.abs(u)<7.31))
    # Three stems close to a curb or walk. Preserve the surveyed crowns
    # with at most half a metre of translation toward the planting bed.
    for q,r,dx in [(5.479,61.585,-.478),(-3.301,116.414,-.42),(4.300,153.024,.475)]:
        move=(u-q)**2+(v-r)**2<.009
        x[move]+=dx*c
        z[move]+=dx*s


def letters(p):
    """Deborah Kass, OY/YO, 2019. Measured envelope 194.5 by 96 by 52 in.

    Read it from either side. Sweep both contours through a short bevel
    before turning onto the full-depth powder coated returns.
    """
    x,z=-.39,12.71
    depth=52*.0254
    width=194.5*.0254
    h=96*.0254
    y=2.852
    ink=(255,232,9)
    black=(53,47,40)
    plinth=(220,215,203)
    p.box((x,z),5.427,1.85,2.28,.477,(192,189,180),finish='cast stone')
    p.box((x,z),5.443,1.866,2.757,.027,plinth,finish='cast stone')
    radius=h/2
    center=x+width/2-radius
    stem=x-width/2+1.158
    for u in (center,stem):
        for v in (z-.466,z+.466):
            p.pole((u,v),2.783,.095,.142,black,24)
            p.pole((u,v),2.783,.017,.217,black,24)
    metal='cantor enamel metal'
    a=np.arange(120)*tau/120
    def circle(r):
        return np.stack([center+r*np.cos(a),y+radius+r*np.sin(a)],axis=1)
    def ring(contour,t):
        return np.column_stack([contour,np.full(len(contour),z+t)])
    def bridge(back,front):
        for j in range(len(back)):
            p.face((back[j-1],back[j],front[j],front[j-1]),ink,metal)
    def sides(shape):
        edge=.024
        d=depth*.5
        lo=ring(shape(0),edge-d)
        hi=ring(shape(0),d-edge)
        bridge(lo,hi)
        for t in (tau/16,tau/8,tau*3/16,tau/4):
            q=shape(edge*(1-cos(t)))
            extent=d-edge+edge*sin(t)
            a,b=ring(q,-extent),ring(q,extent)
            bridge(a,lo)
            bridge(hi,b)
            lo,hi=a,b
        return lo,hi
    back,front=sides(lambda b:circle(radius-b))
    hole,opening=sides(lambda b:circle(.503+b)[::-1])
    bridge(front,opening[::-1])
    bridge(hole[::-1],back)
    # Offset the outline, including the concave fork, along the miters.
    shape=np.array([[-.366,0],[.366,0],[.366,1.014],[1.158,h],
                    [.353,h],[0,1.584],[-.353,h],[-1.158,h],[-.366,1.014]])
    edge=np.roll(shape,-1,axis=0)-shape
    normal=np.column_stack([-edge[:,1],edge[:,0]])/np.linalg.norm(edge,axis=1)[:,None]
    both=normal+np.roll(normal,1,axis=0)
    miter=both/np.sum(normal*both,axis=1)[:,None]
    back,front=sides(lambda b:[stem,y]+shape+b*miter)
    for section in ([0,1,2,8],[2,3,4,5],[8,5,6,7],[8,2,5,5]):
        p.face(front[section],ink,metal)
        p.face(back[section][::-1] if section[2]!=section[3] else back[[2,8,5,5]],ink,metal)


def typeset(im,words,rect,ink=(245,240,222),face='Georgia',spacing=0):
    # Leave room for thin serifs when scaling a full line of capitals.
    try:
        font=ImageFont.truetype('/System/Library/Fonts/Supplemental/'+face+'.ttf',180)
    except OSError:
        return print_word(im,words,rect,ink)
    pos=[]
    i=0
    for ch in words:
        pos.append((ch,i))
        i+=font.getlength(ch)+spacing
    mask=Image.new('L',(int(i)+50,304))
    draw=ImageDraw.Draw(mask)
    for ch,x in pos:
        draw.text((x+19,0),ch,fill=255,font=font)
    x,y,w,h=rect
    im.paste(ink,(x,y,x+w,y+h),mask.crop(mask.getbbox()).resize((w,h),Image.Resampling.LANCZOS))


def monument(p):
    # Marble name block, east side of the approach. Shadow reveal
    # around the dressed center and the narrower supporting base.
    x,z=8.24,15.185
    ash=(200,191,173)
    p.box((x,z),3.046,.481,2.433,.244,(162,154,139),finish='limestone')
    p.box((x,z),3.225,.512,2.663,.897,ash,finish='limestone')
    for u in (-1.577,1.577):
        p.box((x+u,z),.085,.558,2.665,.903,(209,201,183),finish='limestone')
    for h in [2.658,3.517]:
        p.box((x,z),3.24,.561,h,.053,(210,200,179),finish='limestone')
    rng=np.random.default_rng(5529)
    a=rng.normal(0,7,(310,1191,1))+[202,197,181]
    im=Image.fromarray(a.clip(0,255).astype('u1'))
    # Slate-colored incisions with an illuminated lower edge.
    for u,v,col in [(1,3,(235,228,208)),(0,0,(87,78,67))]:
        for words,left,top,w,h,size,face in [
                ('IRIS & B. GERALD CANTOR',19,41,1150,49,45,'Georgia'),
                ('CENTER',28,137,368,47,36,'Georgia'),
                ('for',422,149,103,42,18,'Georgia Italic'),
                ('VISUAL ARTS',551,137,612,47,36,'Georgia'),
                ('STANFORD UNIVERSITY',105,237,981,27,94,'Georgia Bold')]:
            typeset(im,words,(u+left,v+top,w,h),col,face,size)
    p.palette('cantor',im,'limestone',.715)
    p.run((x,z),(1.,0.),3.074,2.71,.809,'cantor',.26)
    for u in [x-1.23,x,x+1.23]:
        p.pole((u,z+.612),2.518,.028,.055,(90,79,68),16)
        p.pole((u,z+.612),2.544,.004,.039,(214,202,170),16)


def exhibition(i):
    # Original exhibition typography and patterns for the fall displays.
    rng=np.random.default_rng(471+i)
    im=Image.new('RGB',(448,1120),[(37,46,44),(61,47,46),(17,43,64)][i])
    d=ImageDraw.Draw(im)
    if i==0:
        # Overlapping loops of wire against a deep olive ground.
        for j in range(11):
            u,v=rng.integers(-18,470),rng.integers(-56,340)
            w=65+rng.integers(115)
            for k in range(28):
                l=k/28
                r=w*(.533+.433*sin(l*9.84))
                y=v+330*l
                color=(178,150,110) if k%2 else (119,128,116)
                d.ellipse((u-r,y-r*.52,u+r,y+r*.52),outline=color,width=2)
        typeset(im,'Archive Room',(68,691,316,46))
        typeset(im,'Ruth',(73,785,302,97))
        typeset(im,'Asawa',(30,908,388,94))
    elif i==1:
        typeset(im,'EDMONIA',(34,132,380,61),spacing=8)
        typeset(im,'LEWIS',(42,221,364,92),spacing=16)
        typeset(im,'Indelible Impressions',(44,367,356,43),face='Georgia Italic')
        # A field of facets catching the light like carved marble.
        for k in range(72):
            t=k/72
            y=557+340*t
            x=193+85*cos(t*6)
            w=32+152*sin(t*3.54)**2
            a=35+35*sin(t*5.22)
            col=(int(217-45*t),int(201-40*t),int(177-34*t))
            d.ellipse((x-w,y-a,x+w,y+a),fill=col,outline=(165,139,115))
            d.line((x-w*.82,y+a*.59,x+w*.82,y-a*.59),fill=(236,225,203),width=2)
    else:
        # Two interlocking rosettes, drawn for these hanging prints.
        for k in range(2):
            x,y=[(310,754),(78,933)][k]
            for j in range(24):
                a=j*tau/24
                ca,sa=cos(a),sin(a)
                d.polygon([(x+r*ca-h*sa,y+r*sa+h*ca)
                           for r,h in [(14,0),(157,-24),(243,0),(157,24)]],
                          [(177,87,74),(203,149,77),(25,110,131)][j%3],
                          outline=(218,185,129),width=2)
        typeset(im,'Shahzia',(30,204,303,69),face='Arial Bold')
        typeset(im,'Sikander',(30,297,380,81),face='Arial Bold')
        typeset(im,'Collective Behavior',(29,428,384,43),face='Arial')
    typeset(im,'CANTOR ARTS CENTER',(76,44,296,17),spacing=38)
    d.rectangle((5,5,442,1114),outline=(169,159,144),width=2)
    y,u=np.indices((1120,448))
    y,u=y/1120,u/448
    # Draw tension at hanging points, and stitch the end pockets.
    a=rng.normal(1,.018,u.shape)
    for side in [u,1-u]:
        for v in [y,1-y]:
            a+=.16*np.cos(30*side/(v+.18))*np.exp(-4*(v+side))
    return Image.fromarray((np.array(im)*a[:,:,None]).clip(0,255).astype('u1'))


def hang(p):
    bronze=(113,98,77)
    for i,x in enumerate([-4.545,0,4.545]):
        p.palette(i,exhibition(i),'museum canvas',.812)
        w,h,y,z=2.175,5.401,10.143,-3.035
        for base in [y,y+h]:
            p.tube((x-1.157,base,z),(x+1.157,base,z),.023,bronze)
            for s in [-1,1]:
                p.tube((x+s*1.124,base,z),(x+s*1.727,base+(.36 if base>y else -.178),z),.009,bronze,6)
                p.pole((x+s*1.12,z),base-.041,.082,.032,bronze)
        def at(u,v):
            depth=.021*sin(5*tau*u+.98*v)+.013*sin(8*tau*u+.393*v)
            return (x+(u-.5)*w,y+h*(1-v)-.073*sin(tau*.5*u),
                    z+sin(tau*.5*v)*(depth+.08*sin(.5*tau*u)))
        for j in range(28):
            left=j/28
            right=(j+1)/28
            for k in range(10):
                top,bottom=k/10,(k+1)/10
                panel=[at(left,bottom),at(right,bottom),at(right,top),at(left,top)]
                p.print_face(panel,i,left,top,right,bottom)


def fittings():
    p=Pieces(origin,axis)
    letters(p)
    monument(p)
    hang(p)
    entry(p)
    museum_mosaics.install(p)
    for pos,normals,ix,rgb,mat in p.finish():
        if mat['name']=='cantor enamel metal':
            mat['pbrMetallicRoughness']={'roughnessFactor':.324}
        yield pos,normals,ix,rgb,mat

def entry(p):
    # The outer pairs are paneled. Only the central pair reflects the
    # court. At each door the uppermost row is a recessed glass mosaic.
    bronze=(72,59,46)
    trim=(124,101,75)
    bright=(169,146,108)
    dark=(49,39,34)
    oak=(67,48,39)
    wood='waxed mahogany'
    def bevel(cx,cz,y,w,h,amount,depth):
        def ring(d,z):
            return strip((cx-w/2+d,z),(cx+w/2-d,z),y+d,h-2*d)
        a=ring(0.,cz)
        b=ring(amount,cz+depth)
        for i,tone in enumerate(((77,57,46),(91,72,59),(108,79,58),(67,49,42))):
            p.face([a[i-1],a[i],b[i],b[i-1]],tone,wood)
        return b

    for j,x in enumerate((-4.549,-.004,4.54)):
        z=-8.504+.00063*x
        p.box((x,-8.425),2.218,.552,4.763,.118,(193,186,174),finish='granite')
        p.box((x,z-.084),2.164,.232,8.286,.238,(195,173,133),finish='sandstone')
        for y in [8.309,8.506,9.579]:
            p.box((x,z+.027),2.139,.102,y-.026,.052,(170,148,118),finish='sandstone')
        for side in [-1,1]:
            p.box((x+1.046*side,z+.037),.057,.172,8.495,1.095,(188,165,128),finish='sandstone')
            p.box((x+1.025*side,z+.028),.095,.218,4.885,3.441,bronze)
            p.box((x+1.015*side,z+.14),.031,.014,4.885,3.435,trim)
        p.box((x,z+.027),2.061,.155,8.207,.105,bronze)
        p.box((x,z+.091),2.019,.065,4.88,.022,bright)
        for d in [-1,1]:
            cx=x+d*.482
            if j==1:
                # Flush glass, thin stiles and the long dark pulls
                # visible on each side of the center joint.
                p.box((cx,z+.006),.963,.033,4.902,3.305,(63,80,88),finish='cantor glass')
                for u in (x+.012*d,cx+.456*d):
                    p.box((u,z+.028),.019,.054,4.902,3.30,bronze)
                for y in (4.904,8.143):
                    p.box((cx,z+.045),.96,.08,y,.063,trim)
                u=cx-.318*d
                p.pole((u,z+.149),5.28,2.739,.023,dark,16)
                for y in [5.421,7.891]:
                    p.tube((u,y,z+.039),(u,y,z+.151),.023,bronze)
                    p.tube((u,y,z+.036),(u,y,z+.051),.043,trim)
                continue
            p.box((cx,z),.954,.145,4.907,3.29,dark,finish=wood)
            u=cx+.432*d
            for y in [5.126,6.393,7.897]:
                p.pole((u,z+.087),y,.127,.016,trim)
            for i in range(4):
                y=4.993+i*.797
                bevel(cx,z+.07,y,.815,.709,.042,.045)
                bevel(cx,z+.115,y+.042,.731,.625,.046,-.036)
                p.face(bevel(cx,z+.079,y+.088,.639,.533,.024,.023),oak,wood)
            p.box((x+d*.061,z+.074),.049,.024,5.715,.493,bronze)
            p.pole((x+d*.063,z+.177),5.776,.372,.012,bright)
            for y in [5.798,6.126]:
                u=x+d*.063
                p.tube((u,y,z+.083),(u,y,z+.178),.013,trim)
    # Small institutional lettering on the door, above the sightline
    # stripe. The center remains clear to pick up reflections.
    card=Image.new('RGB',(384,164),(57,60,59))
    typeset(card,'CANTOR',(26,23,331,48))
    typeset(card,'ARTS CENTER',(30,85,325,22),spacing=17)
    typeset(card,'Free admission',(71,124,241,20),face='Georgia Italic')
    p.palette('card',card,'museum entry',.413)
    p.run((.675,-8.448),(1.,0.),.362,6.282,.155,'card')
