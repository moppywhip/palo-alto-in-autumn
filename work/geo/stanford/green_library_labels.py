"""A single sign sheet shared by the gallery, corridor and exterior."""
from functools import lru_cache
import numpy as np
from PIL import Image, ImageDraw

from green_library_site import iron, lettering, tinted, trim
from green_library_print import grain
from pieces import along, strip, typeset

chalkboard=(59,62,62)
snow=(239,235,220)
ruby=(163,37,53)
white=(245,243,231)
letters={
    'hall':((0,0,636,92),'HOHBACH HALL',(118,77,52),(238,210,153)),
    'archives':((0,96,636,74),'SILICON VALLEY ARCHIVES',chalkboard,snow),
    'east':((0,174,316,64),'Green East',chalkboard,snow),
    'west':((320,174,316,64),'Bing Wing',chalkboard,snow),
    'returns':((0,242,316,64),'Book Return',chalkboard,snow),
    'library':((320,242,316,64),'Green Library',ruby,snow),
    'circulation':((0,310,316,64),'Circulation',ruby,white),
    'reference':((320,310,316,64),'Reference',ruby,white),
    'study':((0,378,316,64),'Study Rooms',chalkboard,snow),
    'jonsson':((320,378,316,64),'Jonsson Library',chalkboard,snow),
    'social':((0,446,636,64),'Social Sciences Resource Center',chalkboard,snow),
    'lane':((0,514,316,58),'Lane Reading Room',chalkboard,snow),
    'floor':((320,514,316,58),'Level 1',ruby,snow),
    'address':((0,576,124,60),'557',chalkboard,snow),
    'exit':((128,576,124,60),'EXIT',(47,102,73),white),
    'welcome':((256,576,380,60),'Visitor registration',white,iron),
}
chart='Green East signs'


@lru_cache(maxsize=1)
def schedule():
    im=Image.new('RGB',(640,640),chalkboard)
    draw=ImageDraw.Draw(im)
    for key,((x,y,w,h),words,bg,ink) in letters.items():
        draw.rectangle((x,y,x+w-1,y+h-1),fill=bg)
        if key=='hall':
            rng=np.random.default_rng(1883)
            for i in range(0,h,2):
                draw.line((x,y+i,x+w-1,y+i),fill=tinted(bg,rng.uniform(.91,1.09)))
            typeset(im,'G R E E N    L I B R A R Y',(234,9,168,12),ink)
            typeset(im,words,(109,36,418,40),ink,spacing=11)
            continue
        serif=key in ('library','archives')
        length=min(w-24,int(len(words)*h*.354))
        height=int(.56*h)
        typeset(im,words,(x+(w-length)//2,y+(h-height)//2,length,height),
                ink,'Georgia' if serif else 'Arial',spacing=12 if serif else 2)
    return grain(im,138,1.96)


def plaque(p,q,u,width,y,h,key,vertical=False):
    """Small directional plates and the wooden title above reception."""
    if chart not in p.maps:
        p.palette(chart,schedule(),lettering)
    (x,z,w,d),_,c,_=letters[key]
    p.box(q+along(u,0.,.013),width+.013,.032,y-.006,h+.012,c,u,trim)
    a=q+along(u,-width*.5,.033)
    b=q+along(u,width*.5,.033)
    face=strip(a,b,y,h)
    if vertical:
        face=face[-1:]+face[:-1]
    p.print_face(face,chart,(x+2)/640,(z+2)/640,(x+w-2)/640,(z+d-2)/640)
