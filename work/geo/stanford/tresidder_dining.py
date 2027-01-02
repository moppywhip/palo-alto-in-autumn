"""Food hall and corner shop windows seen from the Tresidder galleries.

Displays behind closed glazing. Only the Coffee House, in the next
wing, is a playable dining room. Keep the loading aisle behind the
food stands and leave the entries and column lines clear.
"""
from math import cos, sin, pi

from old_union_site import trim, bronze
from tresidder_print import (menu_panels, menu, plaque, wrap, lettering,
                             cream, white, pine, black, gold, red, plum)
from tresidder_site import dining, market, east, lit, frame
from tresidder_shops import (bay, lining, till, stand, wood, maple, grey,
                            bark, cherry, pale, silver, stucco)
from coho import pendant


def takeout(r,x,d,h):
    r.post(x,d,h,.119,.037,white,9,trim,.048)
    r.post(x,d,h+.111,.018,.052,black,9)
    r.post(x,d,h+.025,.066,.042,(162,112,74),9,wood,.046)
    r.box(x,d-.04,h+.036,.049,.012,.043,pine)


def stool(r,x,d,h=.686):
    for dx in (-.171,.171):
        r.tube((x+dx,d-.161,.01),(x+dx*.85,d-.141,h),.019,frame)
        r.tube((x+dx,d+.161,.01),(x+dx*.85,d+.141,h),.019,frame)
        r.tube((x+dx,d-.163,.203),(x+dx,d+.153,.203),.016,silver)
    r.tube((x-.164,d-.148,.201),(x+.164,d-.148,.201),.016,silver)
    r.post(x,d,h-.045,.062,.202,bark,10,wood)


def breakfast(r,x,d,reverse):
    r.post(x,d,0,.034,.292,frame,12)
    r.post(x,d,.019,.712,.051,frame)
    r.box(x,d,.71,.708,.689,.057,bark,wood)
    takeout(r,x+.168,d-.128,.767)
    for s in (-1,1):
        a = x+s*.689
        stool(r,a,d,.438)
        for v in (-.158,.158):
            r.box(a+.165*s,d+v,.416,.041,.033,.452,frame,bronze)
        r.box(a+.173*s,d,.639,.039,.356,.184,bark,wood)
    if reverse:
        r.box(x-.136,d+.087,.767,.212,.163,.015,cream,trim,.217)
    else:
        takeout(r,x-.084,d+.178,.767)


def starbucks(p):
    lining(p,east,39.231,east.length-.033,7.895,(204,177,134))
    r = bay(p,east,43.446)
    plaque(r,'star',0.,-.064,2.632,3.082,.414)
    # Glowing bell shades and the smaller skirt below each dark rim.
    for i in range(4):
        for j in range(2):
            u = -3.151+i*2.421
            d = 1.185+2.481*j
            pendant(r,u,d,2.469,.97,bark)
            r.post(u,d,2.453,.141,.211,(245,220,167),12,lit,.088)
    # The display rail carries the house and seasonal blends.
    for x in (-3.588,3.833):
        r.box(x,5.564,.0,.816,.696,2.38,(81,47,36),wood)
        for i in range(5):
            y = .29+i*.441
            r.box(x,5.113,y,.831,.269,.037,maple,wood)
            for a in (-.234,.001,.234):
                u = x+a
                c = (pine,(111,43,41),cream,black,(115,62,51))[i]
                r.box(u,5.096,y+.036,.19,.129,.263,c,trim)
                r.box(u,5.088,y+.294,.196,.036,.021,black,trim)
                r.box(u,5.022,y+.091,.138,.028,.114,(207,156,87),trim)
    # Tile by tile, turn the short end of the red return into the wall
    # behind the cushioned chairs. Keep a narrow dark grout reveal.
    hues = ((151,39,33),(125,35,29),(159,49,32),(118,28,26),(169,54,38))
    for i in range(11):
        a = -.644+i*.135
        x = 5.628-1.872*cos(a)
        d = 3.927-1.872*sin(a)
        r.box(x,d,0.,.259,.164,3.182,cherry,stucco,pi*.5-a)
        for j in range(12):
            r.box(x-.087*cos(a),d-.087*sin(a),j*.258+.061,.245,.016,.25,
                  hues[(j*j+5*i+i*i+j*i)%5],trim,pi*.5-a)
    r.box(4.837,5.101,0.,.302,2.059,3.17,cherry,stucco)
    for i in range(2):
        breakfast(r,2.419,1.162+i*1.709,i)
        breakfast(r,-2.71,1.334+i*1.636,not i)
    r.box(-.205,5.592,-.057,6.227,.804,1.021,(89,58,44),wood)
    r.box(-.205,5.59,.96,6.308,.839,.061,(176,133,101),wood)
    r.box(-.205,7.364,-.014,6.493,.78,3.626,(97,61,43),wood)
    for k in range(8):
        r.box(-.205,6.928,2.797+.107*k,6.483,.11,.102,
              (118+k%3*7,73+k%3*5,55),wood)
    plaque(r,'star',-.304,6.831,2.946,4.483,.521)
    for i,m in enumerate(('star','order','star','order')):
        menu(r,m,-1.418+.888*i,6.862,1.614)
    for x in (-2.729,-1.975,1.993,2.336):
        for n in range(3):
            r.post(x-.061,5.672,1.019+n*.322,.297,.136,silver,10)
            r.post(x-.061,5.672,1.297+n*.322,.041,.143,black,10)
    stand(r,0.,4.722,0.,3.106,1.055,bark)
    till(r,-.835,4.689,1.055)
    plaque(r,'order',-.832,4.303,.529,1.18,.264)
    plaque(r,'collect',.809,4.303,.529,1.138,.264)
    for i in range(3):
        takeout(r,.551+i*.223,4.533+.105*(i%2),1.055)
    # The east wall turns to meet the dining court. The second
    # storefront sees the same palette and tall communal table.
    lining(p,dining,.046,6.253,7.926,(142,59,43))
    r = bay(p,dining,3.004)
    plaque(r,'star',0.,-.072,2.723,2.651,.352)
    for i in (-1.,1.):
        for j in range(2):
            pendant(r,i*1.811,1.246+j*2.26,2.43,.917,frame)
            breakfast(r,i*1.748,1.324+j*1.657,i<0)
    stand(r,.0,5.323,.0,4.719,1.049,bark)
    for i in range(5):
        stool(r,-1.86+i*.93,4.579)
        if i%2:
            takeout(r,-1.86+i*.93,5.161,1.049)
    plaque(r,'star',-.019,7.666,2.691,3.63,.493)
    for i in range(3):
        menu(r,'star' if i!=1 else 'order',(i-1)*.931,7.679,1.194,.829)


def jamba(p):
    lining(p,east,34.953,39.163,7.926,(233,191,95))
    r = bay(p,east,37.23)
    plaque(r,'jamba',0.,-.068,2.554,1.505,.53)
    plaque(r,'blend',-.044,6.478,2.883,3.662,.441)
    stand(r,-.078,3.643,0.,3.535,1.047,(191,94,41))
    for i in range(13):
        r.box(-1.686+i*.267,3.231,.127,.216,.021,.731,
              ((200,117,60),(211,158,53),(186,83,45))[i%3],wood)
    till(r,.789,3.589,1.047)
    for i in range(4):
        x = -1.31+i*.29
        c = ((237,154,58),(163,77,87),(124,141,71),(191,66,38))[i]
        r.box(x,3.514,1.047,.222,.269,.219,black,bronze)
        r.post(x,3.52,1.263,.341,.081,c,7,trim,.122)
        r.post(x,3.52,1.601,.061,.129,black,7)
    for i in range(3):
        u = -1.188+i*1.083
        menu(r,'jamba',u,6.48,1.416,.863)
        pendant(r,u,2.307,2.528,.81,((213,103,46),plum,(146,166,51))[i])
    r.box(-.05,6.624,.0,3.813,.194,3.571,plum,wood)
    stand(r,-.01,6.019,0.,3.291,.883,silver)
    for x in (-1.765,1.458):
        r.post(x,1.328,0.,.964,.054,silver)
        r.post(x,1.328,.943,.082,.288,(204,106,34),11,wood)
        stool(r,x,1.983)


def coldcase(r,x,d,count):
    # Individual drinks on metal shelves, a glazed door and gasket
    # around each rack. Bright caps break up the silhouettes at distance.
    for j in range(count):
        u = x+(j-(count-1)*.5)*.943
        r.box(u,d+.338,0.,.935,.09,2.118,(52,58,56),bronze)
        for q in (-.443,.443):
            r.box(u+q,d,0.,.045,.751,2.134,frame,bronze)
        r.box(u,d-.009,1.971,.91,.775,.159,silver,bronze)
        r.box(u,d-.376,1.993,.841,.057,.112,white,lit)
        r.pane(u-.421,u+.421,d-.379,.169,1.95)
        r.box(u+.339,d-.424,.591,.026,.062,.622,grey,bronze)
        for i in range(5):
            h = .143+.361*i
            r.box(u,d,h-.045,.877,.721,.052,silver,bronze)
            for k in range(5):
                a = u+(k-2)*.16
                c = ((75,122,136),(136,62,53),(181,126,42),(75,107,79),
                     (232,204,151),(145,141,124))[(j+2*i+k//3)%6]
                r.post(a,d-.17,h+.005,.218,.061,c,6,trim,.054)
                r.post(a,d-.17,h+.222,.035,.036,white,6)


def gelato(r,x,d):
    stand(r,x,d,.0,2.926,.819,(151,73,56))
    for j in (-1,1):
        r.box(x+j*1.409,d,.816,.036,.764,.569,grey,bronze)
    r.box(x,d,1.374,2.89,.774,.027,silver,bronze)
    r.box(x,d-.331,1.356,2.838,.034,.019,white,lit)
    r.pane(x-1.387,x+1.387,d-.365,.825,1.376)
    for i,c in enumerate((cream,(155,186,107),(194,111,86),(209,173,112),bark,
                          (250,202,147),(242,168,162),(203,166,103))):
        a = x+(i-3.5)*.331
        r.box(a,d-.051,.821,.319,.528,.112,silver,bronze)
        for j in range(3):
            r.post(a,d-.208+.169*j,.923,.056+.044*((i+j)%3),
                   .103,c,8,trim,.067)


def stand_menu(r,key,x,d,w):
    r.box(x,d,0.,w,.219,3.684,(94,58,41),wood)
    plaque(r,key,x,d-.153,2.891,w-.182,.574)
    stand(r,x,d-.676,0.,w-.099,.921,silver)
    menu(r,key,x,d-.155,1.469,.889)
    for i in (-1,1):
        t = x+i*w*.312
        r.box(t,d-.751,.921,.659,.417,.422,black,bronze)
        r.box(t,d-.953,.999,.546,.052,.241,grey,bronze)
        r.box(t,d-.962,1.241,.548,.044,.067,(223,185,106),lit)
        r.box(t,d-.749,1.358,.553,.352,.441,silver,bronze)


def market_hall(p):
    lining(p,market,.05,12.796,7.817)
    r = bay(p,market,9.184)
    plaque(r,'deli',0.,-.078,2.683,3.336,.461)
    stand_menu(r,'deli',.0,7.145,4.696)
    coldcase(r,2.284,2.042,2)
    stand(r,-.314,4.304,.0,3.075,1.041,(134,65,42))
    till(r,-.197,4.238,1.041)
    r = bay(p,market,3.185)
    coldcase(r,-.988,2.953,4)
    coldcase(r,1.969,3.43,2)
    for h in (.312,.852,1.392):
        r.box(.0,1.321,h,5.399,.632,.061,maple,wood)
        for i in range(19):
            c = (cherry,pine,cream,(194,142,48),plum)[(i+round(h*6))%5]
            r.box(-2.426+.268*i,1.314,h+.064,.231,.39,.32,c,trim)
            r.box(-2.426+.268*i,1.114,h+.15,.143,.028,.085,pale,trim)
    for x in (-2.637,0.,2.637):
        r.box(x,1.356,.0,.065,.61,1.712,silver,bronze)
    lining(p,market,12.889,market.length-.04)
    r = bay(p,market,15.845)
    plaque(r,'food',0.,-.076,2.501,4.978,.642)
    for key,x in (('subway',-.54),('express',3.62),('kikka',7.743)):
        stand_menu(r,key,x,7.292,3.987)
        stand(r,x,4.369,.0,2.694,.948,cherry)
        till(r,x+.317,4.318,.948)
    for x in (18.889,22.023):
        r = bay(p,market,x)
        breakfast(r,0,1.531,False)
        pendant(r,0,1.316,2.46,1.055,cherry)


def court(p):
    lining(p,dining,6.334,31.063,7.893,(202,198,183))
    r = bay(p,dining,16.013)
    plaque(r,'food',0.,-.069,2.542,5.288,.661)
    # The line of ceiling panels turns at the register island.
    for i in range(9):
        for j in range(3):
            x,d = -8.29+i*2.736,1.212+2.426*j
            r.box(x,d,3.821,1.129,.863,.41,silver,bronze)
            r.box(x,d,3.793,1.088,.822,.045,white,lit)
    for k,(key,x) in enumerate((('sajj',8.718),('zaida',13.711),
                                ('kikka',18.48),('pretzels',23.158),('express',28.418))):
        r = bay(p,dining,x)
        stand_menu(r,key,.0,7.562,4.421)
        stand(r,.0,4.883,.0,2.816,1.043,(121,64,48))
        till(r,.168,4.87,1.043)
        stool(r,-.058,4.146)
        if k in (0,3,4):
            breakfast(r,0.,1.293,k%2)
    lining(p,dining,31.15,dining.length-.046,7.901,(207,152,99))
    r = bay(p,dining,33.568)
    plaque(r,'decadence',0.,-.078,2.611,3.183,.492)
    stand_menu(r,'decadence',.327,7.509,4.503)
    gelato(r,.861,3.142)
    till(r,1.891,3.11,1.401)
    coldcase(r,-1.627,3.926,1)
    for x in (-1.511,-.019,1.499):
        pendant(r,x,1.575,2.461,.861,(130,42,56))


def food_windows(p):
    p.palette('tresidder_menus',menu_panels(),'gallery lamp_glass')
    starbucks(p)
    jamba(p)
    market_hall(p)
    court(p)
