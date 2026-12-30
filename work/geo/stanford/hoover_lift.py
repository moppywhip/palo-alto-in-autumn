"""Stationary jambs on the two public stops of the tower elevator.

The moving car and the landing doors are in src/hooverCab.js. Distances
are relative to the centre of the car and a level walking surface.
"""
from pieces import strip, print_word
from PIL import Image, ImageDraw

centre = (-3.358,-22.677)
deck_offset = -2.075
wall = (231,220,195)
jamb = (43,44,41)
patina = (141,117,79)
brass = (205,160,89)
steel = (135,130,123)
metal = 'gallery metal'


def stop(p, top):
    x,z = (deck_offset,0.) if top else centre
    def part(u,v,w,d,y,h,c,material='iron'):
        p.box((x+u,z+v),w,d,y,h,c,finish=material)
    h = 2.403 if top else 3.395
    back = -2.202 if top else -1.221
    part(0,back,2.214,.131,0,h,wall,'museum plaster')
    # The back panels travel with the car. Retain an independent
    # collision plane just behind the panels at both stops.
    part(0,-1.026,1.939,.137,0,2.39,jamb)
    for s in (-1,1):
        part(s*1.024,(1.176+back)*.5,.155,1.176-back,0,h,wall,'museum plaster')
        part(s*.862,1.157,.537,.136,0,h,wall,'museum plaster')
        part(s*.607,1.107,.083,.338,0,2.258,jamb)
        part(s*.659,1.283,.056,.05,0,2.284,(64,60,53),metal)
        part(s*.578,1.241,.019,.052,.026,2.202,patina,metal)
        part(s*.762,1.244,.209,.047,.025,.131,steel,metal)
    part(0,1.161,1.2,.178,2.257,h-2.257,wall,'museum plaster')
    part(0,1.117,1.325,.361,2.197,.076,jamb)
    part(0,1.273,1.384,.064,2.253,.059,(65,59,50),metal)
    part(0,1.151,1.188,.443,.001,.019,steel,metal)
    for d in (.989,1.044,1.137,1.223,1.256,1.289,1.322):
        part(0,d,1.151,.011,.02,.004,(62,59,48),metal)
    # Floor number and a directional call button in the jamb.
    tag = 'level 14' if top else 'level 1'
    im = Image.new('RGB',(212,294),(185,150,95))
    ImageDraw.Draw(im).rectangle((7,7,204,286),outline=(85,67,44),width=3)
    print_word(im,'FLOOR',(44,53,124,25),(39,38,33))
    width = 136 if top else 56
    print_word(im,'14' if top else '1',((212-width)//2,113,width,132),(39,38,33))
    p.palette(tag,im,metal)
    part(-.817,1.24,.145,.028,1.375,.195,patina,metal)
    p.print_face(strip((x-.883,z+1.258),(x-.751,z+1.258),1.382,.185),tag)
    part(-.817,1.245,.114,.035,.903,.295,(130,124,115),metal)
    for r,c,off in ((.037,jamb,1.271),(.03,brass,1.282),(.021,steel,1.286)):
        p.tube((x-.817,1.051,z+1.256),(x-.817,1.051,z+off),r,c,12,finish=metal)
    for s in (-1,1):
        a = 1 if top else -1
        p.tube((x-.817,1.161-a*.009,z+1.268),(x-.817+s*.014,1.161+a*.009,z+1.268),
               .004,jamb,6,finish=metal)
    if top:
        # The piano room and the lift have a common rear wall.
        part(-1.06,.035,.117,4.527,0,2.468,wall,'museum plaster')
        part(-1.119,.034,.038,4.538,0,.146,steel,metal)
        part(0,0.,2.271,4.562,2.405,.079,wall,'museum plaster')
    else:
        part(0,0,2.239,2.396,3.361,.086,wall,'museum plaster')
        sign = 'observation platform'
        panel = Image.new('RGB',(964,135),(51,47,41))
        print_word(panel,'OBSERVATION DECK',(35,37,711,62),(237,220,190))
        print_word(panel,'14',(823,33,103,69),(239,203,139))
        p.palette(sign,panel,metal)
        part(0,1.266,1.496,.087,2.499,.216,jamb,metal)
        p.print_face(strip((x-.738,z+1.314),(x+.738,z+1.314),2.504,.206),sign)
