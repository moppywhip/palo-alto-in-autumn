"""Pastry counter, back bar and espresso station at Tresidder."""
import numpy as np

from coho import cocoa, brown, gold, oak, high, ink, milk, bronze, latte, trim, marble, cup
from coho_art import gallery
from tresidder_site import west, Bay, Front, lit
from pieces import strip

steel = (151,145,138)
chocolate = (98,51,29)
pastry = (197,128,63)
icing = (247,209,143)


def case(r,x,span):
    # A narrow steel spine at each end carries two shelves of painted glass.
    for a in (x-.5*span,x+.5*span):
        for b in (-.086,.376):
            r.box(a,b,1.064,.021,.02,.668,steel,bronze)
        r.box(a,.145,1.708,.019,.474,.022,steel,bronze)
    for h in (1.086,1.386,1.716):
        r.box(x,.154,h,span,.476,.016,(173,187,175),'clear glazing')
        r.box(x,-.095,h-.012,span,.033,.042,ink,bronze)
        r.box(x,-.072,h-.013,span,.025,.014,(255,208,161),lit)
    r.pane(x-span*.5,x+span*.5,-.073,1.087,1.715)
    for row,h in enumerate((1.104,1.404)):
        for j in range(3):
            c = x+(j-1)*span/3.
            r.box(c,.143,h,span/3.-.052,.406,.018,milk,marble)
            r.box(c,-.121,h+.017,.161,.014,.077,ink,trim)
            for a in range(2):
                r.box(c,-.129,h+.041+.023*a,.081+.036*a,.006,.007,milk,trim)
            for i in range(6):
                X = c+(i%2-.5)*.176
                d = .011+.13*(i//2)
                if j==2:
                    r.box(X,d,h+.018,.124,.098,.072,(chocolate,pastry)[row],trim)
                    r.box(X,d,h+.09,.121,.097,.014,(icing,ink)[row],trim)
                elif j:
                    r.post(X,d,h+.019,.059,.041,chocolate,6,trim,.057)
                    r.post(X,d,h+.077,.037,.067,(pastry,chocolate)[row],7,trim,.046)
                else:
                    for k in range(5):
                        t = abs(k-2)
                        r.post(X+(k-2)*.027,d-t*.009,h+.019,.071-t*.015,.041-.006*t,
                               np.array(pastry)-t*10,6,trim,.026-t*.006)


def espresso(r,c):
    r.box(c,.189,1.051,.949,.445,.052,ink,bronze)
    r.box(c,.311,1.105,.914,.179,.341,steel,bronze)
    r.box(c,.172,1.399,.975,.461,.129,(158,43,29),bronze)
    for side in (-1.,1.):
        r.box(c+side*.449,.182,1.101,.056,.361,.387,(127,43,30),bronze)
    for k in (-1.,0.,1.):
        x = c+.259*k
        r.post(x,.099,1.343,.073,.069,steel,8)
        r.tube((x,.099,1.367),(x+.123,-.078,1.361),.014,ink)
        r.post(x,.082,1.309,.04,.015,steel,6)
        cup(r,x,.063,1.104)
    for i in range(5):
        for j in range(i%3+1):
            r.post(c-.371+i*.161,.127,1.529+.074*j,.084,.052,milk,8,trim,.039)
    for dx in (.753,1.06):
        x = c+dx
        r.post(x,.227,1.057,.371,.106,ink,9)
        r.box(x,.09,1.231,.173,.129,.106,steel,bronze)
        r.post(x,.227,1.428,.212,.064,chocolate,10,trim,.127)
        r.post(x,.227,1.632,.018,.137,ink,10)


def bar(p,x,d,width,menu):
    # The two counters step back around a structural return in the wall.
    front = Front(west.at(x,d),west.at(x,d-1.))
    r = Bay(p,front,0.,high)
    mid = width*.5
    r.box(mid,.273,.055,width-.014,.617,1.023,cocoa,'wood')
    r.box(mid,.285,.015,width,.451,.127,ink,bronze)
    n = round(width/.512)
    for i in range(n):
        c = width*(i+.5)/n
        r.box(c,-.054,.158,width/n-.014,.052,.83,oak,'wood')
        r.box(c,-.084,.219,width/n-.139,.016,.709,brown,'wood')
    r.box(mid,.204,1.02,width+.079,.849,.063,milk,marble)
    r.box(mid,-.152,.956,width+.061,.127,.061,gold,bronze)
    r.box(mid,1.469,.016,width,.281,.989,brown,'wood')
    r.box(mid,1.451,.978,width,.319,.063,steel,bronze)
    # White tile splashback running into the chalkboards.
    r.box(mid,1.584,1.039,width,.036,.965,latte,marble)
    for row in range(8):
        r.box(mid,1.562,1.161+row*.116,width,.009,.006,(166,147,119),trim)
    for j,i in enumerate(menu):
        q = width/3.*(j+.5)
        w = min(width/3.-.09,1.261)
        r.box(q,1.524,1.988,w,.086,1.178,cocoa,trim)
        r.p.print_face(strip(r.at(q-.5*w+.032,1.476),r.at(q+.5*w-.032,1.476),
                             high+2.021,1.106),'coffee_boards',
                       (i%3+.005)/3,(i//3+.006)/2,(i%3+.995)/3,(i//3+.994)/2)
    # Syrup and sauce bottles on the return, pumps pointed into the bar.
    for i,c in enumerate((brown,gold,(178,41,26),ink,(80,106,57),gold,oak)):
        q = .328+i*.142
        r.post(q,1.422,1.043,.268,.051,c,7,trim,.046)
        r.post(q,1.422,1.128,.109,.053,milk,7,trim)
        r.post(q,1.422,1.311,.052,.024,c,6,trim,.016)
        r.post(q,1.422,1.362,.063,.009,ink,5)
        r.box(q,1.392,1.418,.036,.087,.017,ink,trim)
    return r


def counters(p):
    gallery(p)
    near = bar(p,35.179,7.625,4.953,(1,0,4))
    espresso(near,2.941)
    case(near,1.124,1.698)
    far = bar(p,36.207,12.164,4.12,(5,3,2))
    # Fluted cake stands, muffins, cookie trays and folded counter cards.
    for i in range(3):
        x = .397+i*.494
        far.post(x,.143,1.083,.057,.125,ink,10,trim,.047)
        far.post(x,.143,1.134,.141,.033,ink,8)
        far.post(x,.143,1.269,.024,.206,ink,12)
        for n in range(2+i):
            far.post(x,.143,1.294+n*.047,.047,.147,(icing,chocolate)[n%2],12,trim)
    case(far,2.514,1.471)
    for r,x in ((near,2.21),(far,3.783)):
        r.box(x,.17,1.081,.259,.196,.051,ink,bronze)
        r.post(x,.169,1.126,.173,.029,ink)
        r.box(x,.17,1.24,.338,.052,.237,ink,bronze)
        r.box(x,.14,1.256,.309,.024,.199,(135,176,176),trim)
        r.box(x-.057,.125,1.371,.184,.012,.041,milk,lit)
