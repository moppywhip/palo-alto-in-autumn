"""Materials for the Stanford Inner Quad. All charts are drawn at bake time."""
from functools import lru_cache

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

from court_carving import atlas
from court_stone import noise
from pieces import typeset


# One diamond diagonal, in metres. Each date fills a single tile.
pitch = .836
across = 6


@lru_cache(None)
def dates(first):
    """A sheet of individual bronze castings and the polished numerals.

    Each 170 px square contains the diagonal of a whole marker. Keep a
    margin around the diamond so dates never bleed into the adjoining year.
    """
    side = 170
    n = across*side
    w = pitch*1000.
    rng = np.random.default_rng(first)
    inset = Image.new('L',(n,n))
    perimeter = Image.new('L',(n,n))
    chisel = ImageDraw.Draw(inset)
    joint = ImageDraw.Draw(perimeter)
    random = np.empty((n,n))
    for row in range(across):
        for col in range(across):
            year = first+row*across+col
            x,y = col*side+side//2,row*side+side//2
            def line(r):
                return [(x,y-r),(x+r,y),(x,y+r),(x-r,y),(x,y-r)]
            # In the early years the inner panel and border are narrower.
            border = 3 if year<1921 else 4
            chisel.line(line(73),255,width=border+1,joint='curve')
            chisel.rectangle((x-38,y-38,x+38,y+38),outline=255,width=border)
            joint.polygon(line(81),255)
            joint.line(line(78),171,width=1)
            if year in range(1892,1918):
                face,span,height='Times New Roman Bold',53,48
            elif year<1942:
                face,span,height='Georgia',58,47
            elif year<1990:
                face,span,height='Arial',56,49
            elif year<2001:
                face,span,height='Times New Roman Bold',53,51
            else:
                face,span,height='Arial',48,52
            typeset(inset,'%02d'%(year%100),(x-span//2,y-height//2,span,height),255,face)
            random[y-side//2:y+side//2,x-side//2:x+side//2]=rng.uniform(-10,12)
    fine = rng.standard_normal((n,n)).astype('f')
    fog,wear,chip,streak = [noise(rng,n,i) for i in (29,79,315,86)]
    shine = np.array(inset.filter(ImageFilter.GaussianBlur(.53)))/255.
    border = np.array(perimeter.filter(ImageFilter.GaussianBlur(.41)))/255.
    rim = np.array(inset.filter(ImageFilter.MaxFilter(3)))/255.-shine
    patina = np.clip(1.39*fog+.8*chip+.91*wear-2.4,0.,1.)
    bronze = (np.array([121.,78.,48.])+(6.*wear+7.*fog+4.*fine+3.*chip+random)[:,:,None]
              +np.array([-17.,8.,7.])*patina[:,:,None])
    nickel = np.array([208.,200.,181.])+(9.*fog+7.*streak+4.*fine)[:,:,None]
    rgb = bronze+(nickel-bronze)*shine[:,:,None]
    rgb -= (18.*rim)[:,:,None]
    rgb = 45.+(rgb-45.)*border[:,:,None]
    mm = .19*chip+.12*wear+.065*fine+1.38*shine-.44*rim-5.*(1.-border)
    sheet=atlas(rgb,mm,(across*w,across*w),.93,'class bronze')
    sheet['pbrMetallicRoughness']['roughnessFactor']=.32
    return sheet


def casting(year):
    page,slot=divmod(year-1892,across**2)
    row,col=divmod(slot,across)
    return dates(1892+page*across**2),np.array([col+.5,row+.5])


@lru_cache(None)
def cobbles():
    """Small rust and plum blocks, worn high spots and rounded edges."""
    n=1280
    span=4680.
    rng=np.random.default_rng(1891)
    y,x=(np.indices((n,n),dtype='f')+.5)*(span/n)
    mortar,chip,wear,wash=[noise(rng,n,k) for k in (90,357,32,8)]
    grain=rng.standard_normal((n,n)).astype('f')
    # Narrow courses bend slightly at the ends, but meet across the seam.
    x+=1.12*chip+1.57*wear+1.31*mortar
    y+=1.21*chip+1.94*mortar+3.1*noise(rng,n,11)
    y%=span
    rows,cols=54,57
    edge=np.r_[0.,np.cumsum(rng.uniform(86.,105.,rows))]
    edge*=span/edge[-1]
    row=np.searchsorted(edge,y)-1
    x=(x+rng.uniform(-22.,22.,rows)[row])%span
    col=np.floor(x*cols/span).astype(int)
    a=np.abs(x-(col+.5)*span/cols)-span/(2*cols)+9.
    b=np.maximum(edge[row]-y,y-edge[row+1])+9.
    depth=(9.-np.hypot(np.maximum(a,0.),np.maximum(b,0.))
           -np.minimum(np.maximum(a,b),0.)+.74*grain+.58*mortar)
    shoulder=np.clip((depth-1.3)/10.,0,1)
    joint=np.clip((4.4-depth)*.226,0.,1.)
    course=rng.normal(0.,6.3,(rows,cols))[row,col]
    hue=rng.normal(0.,1.,(rows,cols))[row,col]
    rub=3.8*chip+3.1*mortar+5.2*grain+4.*wash+3.5*wear+course
    rgb=(np.array([145.,117.,102.])+rub[:,:,None]
         +hue[:,:,None]*np.array([-3.4,2.4,2.7])+(shoulder*(1.-shoulder)*21.)[:,:,None])
    rgb+=joint[:,:,None]*(np.array([73.,64.,54.])+rub[:,:,None]*.52-rgb)
    mm=(.28*chip+.12*grain+.16*wear+.27*mortar+
        (1.-(1.-shoulder)**2)*(4.3+course*.071)-joint*1.51)
    return atlas(rgb,mm,(span,span),.82,'Inner Quad setts')


@lru_cache(None)
def coping():
    """Bush-hammered grey granite, with small inclusions of dark mica."""
    rng=np.random.default_rng(102789)
    n=512
    fog,grain,pepper=[noise(rng,n,k) for k in (9,184,361)]
    quartz=4.*fog+7.*grain+9.*pepper-24.*np.clip(-1.66-pepper,0.,1.)
    rgb=np.array([172.,166.,157.])+quartz[:,:,None]
    return atlas(rgb,.21*grain+.27*pepper,(1240.,1240.),.89,'granite curb')


@lru_cache(None)
def lining():
    """Lightly dressed bed joints in the reveal of the west archway."""
    n=1024
    rng=np.random.default_rng(1189)
    size=3660.
    y,x=(np.indices((n,n),dtype='f')+.5)*(size/n)
    grit,scuff,wash,streak=[noise(rng,n,k) for k in (407,99,14,39)]
    y=(y+.86*grit+1.24*scuff)%size
    row=(y//305.).astype(int)
    x=(x+(row%2)*305.+1.4*scuff+.7*grit)%size
    col=(x//610.).astype(int)
    dist=np.minimum(152.5-np.abs(y%305.-152.5),305.-np.abs(x%610.-305.))
    seam=np.clip(1.-dist/6.5,0.,1.)
    bevel=np.clip(1.-dist/19.,0.,1.)
    tone=rng.uniform(-7.,7.,(12,6))[row,col]
    rgb=np.array([197.,172.,135.])+(tone+6.*wash+2.*streak+4.*grit-35.*seam)[:,:,None]
    mm=.16*grit+.58*scuff+.42*streak+1.7*wash-2.2*seam-1.9*bevel
    return atlas(rgb,mm,(size,size),.87,'dressed travertine')


@lru_cache(None)
def centennial():
    # The lighter diamond lies in line with the long axis of the passage.
    # Only the border is clear in the street view. Use the dates of the
    # centenary in lieu of guessing the surrounding inscription.
    n=512
    mask=Image.new('L',(n,n))
    draw=ImageDraw.Draw(mask)
    for r,width in ((248,7),(223,3),(207,2)):
        draw.line([(256,256-r),(256+r,256),(256,256+r),(256-r,256),(256,256-r)],
                  255,width=width,joint='curve')
    draw.rectangle((137,137,375,375),outline=255,width=6)
    draw.rectangle((144,144,368,368),outline=255,width=2)
    for year,y in ((1891,181),(1991,272)):
        typeset(mask,str(year),(168,y,176,56),255,'Times New Roman')
    draw.line([(191,255),(321,255)],255,width=2)
    for a in range(4):
        for i in range(2):
            x=21+i*14
            c=256
            draw.ellipse((c-3,x-3,c+3,x+3),255)
        mask=mask.transpose(Image.Transpose.ROTATE_90)
        draw=ImageDraw.Draw(mask)
    cut=np.array(mask.filter(ImageFilter.GaussianBlur(.7)))/255.
    rng=np.random.default_rng(1991)
    tarnish,stamp,wear=[noise(rng,n,k) for k in (6,94,42)]
    tone=7.*wear+6.*tarnish+4.*stamp
    rgb=np.array([202.,179.,139.])+(tone-95.*cut)[:,:,None]
    relief=.051*stamp+.08*tarnish-1.62*cut
    plate=atlas(rgb,relief,(1000.*pitch,)*2,.96,'centennial bronze')
    plate['pbrMetallicRoughness']['roughnessFactor']=.34
    return plate


# The outermost red band is 46 cm wide. Leave a bleed outside the
# stone so a mipmap footprint at its edge cannot sample another petal.
rose_span=9.48


@lru_cache(None)
def compass():
    """The nine-fold, three-colour cast paving at the centre of the square.

    Work in a half petal. Opposing circular cuts make the two almond
    shapes between the red spandrels and the gold infill.
    """
    rng=np.random.default_rng(1891)
    n=2048
    y,x=(np.indices((n,n),dtype='f')+.5-n/2)*(rose_span/n)
    grain=noise(rng,n,1371)
    pits=noise(rng,n,919)
    x+=.00096*pits
    y+=.00094*grain
    alpha=np.pi/9.
    angle=np.arctan2(y,x)-alpha*.5
    theta=np.abs((angle+alpha)%(alpha*2)-alpha)
    r=np.hypot(x,y)
    x=r*np.cos(theta)
    y=r*np.sin(theta)
    rim,tip,heel,disc=4.115,2.698,2.019,.597
    c,s=np.cos(alpha),np.sin(alpha)
    # At the centre of the grey fan the joints run radially. Each
    # terminates at the heel of a narrow ochre wedge.
    a,b=tip-heel*c,heel*s
    wedge=((x-tip)*b+y*a)/np.hypot(a,b)
    seam=np.minimum(np.abs(r-disc),np.abs(r-rim))
    join=x*s-y*c
    seam=np.minimum(seam,np.where((r>disc)&(r<heel),join,10.))
    seam=np.minimum(seam,np.where(r>=rim,np.minimum(join,y),10.))
    seam=np.minimum(seam,np.where((r>heel-.03)&(r<tip),
                                   np.minimum(tip-r,abs(wedge)),10.))
    # A chord from one point of the star to the next expansion joint.
    dx,dy=rim*c-tip,rim*s
    length=np.hypot(dx,dy)
    t=((x-tip)*dx+y*dy)/length
    h=((x-tip)*dy-y*dx)/length
    depth=.397
    radius=(.25*length*length+depth*depth)/(2.*depth)
    cut=np.hypot(t-length*.5,np.abs(h)+radius-depth)-radius
    outer=(r>=tip)&(r<rim)
    leaf=outer&(cut<0.)
    seam=np.minimum(seam,np.where(outer,np.abs(cut),10.))
    seam=np.minimum(seam,np.where(leaf,join,10.))

    grey,straw,red=0,1,2
    tint=np.where(r<=tip,np.where(wedge<=0,grey,straw),
                  np.where(leaf,grey,np.where(h>0.,straw,red)))
    tint[(r<disc)|(r>=rim)]=red
    stone=np.array([[145,139,129],[186,158,124],[150,92,79]],dtype='f')
    group=np.floor((angle+alpha)/alpha).astype(int)%18
    panel=np.where(r<disc,0,np.where(r>rim,group+43,
                   np.where(r>tip,group+19,group//2+1)))
    joint=np.clip((.0093-seam)*155.,0.,1.)
    age=4.*noise(rng,n,13)+2.7*noise(rng,n,65)+2.4*noise(rng,n,298)
    age+=rng.normal(0.,3.,64).astype('f')[panel]
    chips=np.maximum(-pits-1.55,0.)
    diffuse=age+5.3*grain+3.7*pits-24.*chips
    color=stone[tint]+diffuse[:,:,None]
    color+=(np.array([56.,45.,37.],dtype='f')-color)*(.88*joint[:,:,None])
    mm=.21*grain+.13*pits+.022*age-1.92*joint-.49*chips
    return atlas(color,mm,(rose_span*1000.,)*2,.81,'Quad rosette stone')


@lru_cache(None)
def bed_stone():
    """Pitted, warm cap and apron blocks, with iron-flecked aggregate."""
    rng=np.random.default_rng(915)
    n=512
    chips,grit,wash,rub=[noise(rng,n,k) for k in (238,391,16,54)]
    pits=np.clip(-1.53-chips,0.,1.)
    mixed=3.8*wash+4.2*rub+6.8*grit+5.1*chips-18.*pits
    rgb=np.array([205.,170.,118.])+mixed[:,:,None]
    return atlas(rgb,.24*grit+.22*chips-.55*pits,(1180.,)*2,.86,'Quad garden sandstone')


@lru_cache(None)
def soil():
    rng=np.random.default_rng(8632)
    n=512
    grain,peat,bark=[noise(rng,n,k) for k in (399,45,109)]
    flecks=np.clip(grain+.7*bark-1.14,0.,1.)
    rgb=np.array([64.,46.,34.])+(6.*peat+4.3*bark+4.*grain)[:,:,None]
    rgb+=flecks[:,:,None]*np.array([26.,19.,8.])
    return atlas(rgb,1.4*grain+1.9*bark+.74*peat,(1680.,)*2,.72,'garden mulch')

@lru_cache(None)
def blacktop():
    """Seal coat on the two cross streets, including a few patched seams."""
    n=1024
    rng=np.random.default_rng(942)
    y,x=np.indices((n,n),dtype='f')/n
    sand,fine,chip,tide,wash=[noise(rng,n,k) for k in (977,632,143,14,5)]
    grit=1.1*sand+.67*fine+.39*chip
    # Walk the crack across a periodic domain. Let parts disappear where
    # the seam was filled, leaving its darker, wider band behind.
    band=y-.045*noise(rng,n,3)-.007*noise(rng,n,23)-.0017*chip
    joint=np.abs((band+.12)%1.-.5)*7210.
    line=np.clip(1.-joint/11.+.18*grit,0.,1.)*np.clip(wash+.84,0.,1.)
    stain=np.clip(1.-joint/52.+.08*grit,0.,1.)*np.clip(wash+.35,0.,1.)
    gravel=np.clip(1.16*grit-1.1,0.,1.)
    low=2.6*tide+2.82*wash-22.*line-9.*stain+14.*gravel
    grey=4.9*grit+low
    rgb=np.array([78.,76.,75.])+grey[:,:,None]
    return atlas(rgb,grit*.95-2.8*line,(7210.,)*2,.66,'gallery blacktop')


@lru_cache(None)
def fines():
    """Buff decomposed granite, darker at the centres of the larger grains."""
    rng=np.random.default_rng(943)
    grit,chip,dust,wash=[noise(rng,512,k) for k in (430,161,43,7)]
    scale=grit+.87*chip
    pebbles=np.clip(np.abs(scale)-1.12,0.,1.)
    rgb=np.array([169.,142.,104.])+(11.*scale+4.*dust+5.2*wash)[:,:,None]
    rgb+=pebbles[:,:,None]*[9.,10.,12.]
    return atlas(rgb,2.3*pebbles+.86*grit+.7*chip,(1750.,)*2,.71,'gallery gravel')



@lru_cache(None)
def utility(grate):
    """Square of repaired asphalt with an iron inlet or an access hatch."""
    rng=np.random.default_rng(1098+int(grate))
    n=512
    y,x=(np.indices((n,n),dtype='f')+.5-n*.5)*(1260./n)
    grit,chip,dust,wash=[noise(rng,n,k) for k in (449,154,41,9)]
    grain=grit+.78*chip+.54*dust
    # Cut in the asphalt is wider on one side than the other.
    a=335 if grate else 241
    b=293 if grate else 173
    def rounded(x,y,r):
        dx=np.abs(x)-a+r
        dy=np.abs(y)-b+r
        return np.hypot(np.maximum(0.,dx),np.maximum(0.,dy))+np.minimum(0.,np.maximum(dx,dy))-r
    edge=rounded(x,y,31.)
    saw=rounded(x+18,y-27,48.)+.82*grain+8.1*dust+14.*wash-97.
    light=4.61*grain+2.93*wash
    grey=light+12.*(saw<0)-14.*(abs(saw)<6.)-17.*(edge<4.)
    rgb=[78.,76.,75.]+grey[:,:,None]
    relief=grit-3.*(abs(saw)<5.)
    # A narrow cast surround, four plugs and countersunk fixings.
    metal=edge<0
    rust=9.*grain+6.*wash
    if grate:
        cell=np.abs((x+32.)%64.-32.)
        along=np.abs((y+25.)%50.-25.)
        slot=(cell+along*1.38<22.)&(edge< -36.)
        rust+=16.*np.cos(.1*x-.1*y)
    else:
        slot=(np.abs(np.abs(x)-196.)<12.)&(abs(y)<23.)
        rust+=14.*(abs((x+y)%29.-14.)<3.)*(edge< -33.)
    seam=(abs(edge+27.)<4.)
    rivet=np.hypot(abs(x)-a+23.,abs(y)-b+24.)<8.
    rust+=14.*rivet-24.*seam
    rgb[metal]=([92.,83.,73.]+rust[:,:,None])[metal]
    rgb[slot]=[23.,22.,21.]
    relief[metal]=(.39*grit+1.96*rivet-1.6*seam-.47)[metal]
    relief[slot]=-18.
    return atlas(rgb,relief,(1260.,1260.),.74,'cast grate' if grate else 'access cover')
