"""Compact grand on the east end of the Coffee House stage.

Its case is short enough for the aisle between the two marble tables.
The fallboard, desk, bench and prop are fixed. The instrument is silent.
"""
import math

import numpy as np

from coho import level, stage, gold, milk, ink, bronze, trim


lacquer = 'piano lacquer'
ebony = (24,22,22)
felt = (135,28,37)


def rim():
    pts = [(-.722,.251),(-.722,1.659)]
    for b,c,d in (((-.722,1.862),(-.618,1.937),(-.323,1.937)),
                  ((.286,1.937),(.036,1.397),(.382,1.161)),
                  ((.639,.993),(.722,.884),(.722,.713))):
        a,b,c,d = map(np.asarray,(pts[-1],b,c,d))
        for t in np.linspace(.125,1.,8):
            s = 1.-t
            pts.append(a*s**3+3*b*s*s*t+3*c*s*t*t+d*t**3)
    pts.append((.722,.251))
    return np.asarray(pts)


def grand(p):
    r = level(p,stage)
    x,d = 29.944,13.551

    def corner(at,h):
        a,b = at
        return r.pt(x+a,d+b,h)

    def cover(at,offset):
        a,b = at
        return r.pt(x-.746+(a+.746)*math.cos(.607),d+b,
                    .992+offset+(a+.746)*math.sin(.607))

    edge = rim()
    # Fan out from a point within sight of the reverse curve. The lid
    # pivots along the bass edge and carries its own thin raised lip.
    middle = (-.379,.723)
    for j,a in enumerate(edge):
        b = edge[j-1]
        for h,H,c,finish in ((.668,.946,ebony,lacquer),(.946,.956,gold,bronze),
                             (.956,.99,ebony,lacquer)):
            p.face((corner(a,h),corner(b,h),corner(b,H),corner(a,H)),c,finish)
        for h,c,finish in ((.67,ebony,lacquer),(.876,gold,bronze)):
            p.face((corner(middle,h),corner(b,h),corner(a,h),corner(a,h)),c,finish)
        for h in (0.,.044):
            p.face((cover(middle,h),cover(b,h),cover(a,h),cover(a,h)),ebony,lacquer)
        p.face((cover(b,.044),cover(b,0.),cover(a,0.),cover(a,.044)),ink,lacquer)
    p.tube(corner((.68,.611),.947),cover((.469,.577),.009),.018,ebony,7,finish=lacquer)
    for i in range(39):
        a = -.641+i*.0329
        stop = 1.807 if a<-.04 else 1.661-a*1.21
        r.tube((x+a,d+.349,.886),(x+a-.036,d+stop,.886),.0038,(196,118,64),4)
    for a in (-.56,-.1,.263,.573):
        r.tube((x+a,d+.287,.913),(x+a-.055,d+(1.76 if a<0 else .975),.907),.029,gold,6)
    # The key slip and cheeks frame the full keyboard.
    r.box(x,d+.098,.644,1.442,.329,.057,ebony,lacquer)
    for s in (-1.,1.):
        r.box(x+s*.673,d+.101,.699,.091,.338,.14,ebony,lacquer)
        r.box(x+s*.602,d+.18,.577,.137,.174,.097,ink,lacquer)
    for i in range(52):
        key = x+(i-25.5)*.0238
        r.box(key,d+.059,.698,.0229,.193,.039,milk,trim)
        if i<51 and i%7 not in (1,4):
            r.box(key+.0119,d+.111,.733,.014,.109,.025,ebony,lacquer)
    r.box(x,d+.171,.705,1.254,.023,.047,felt,trim)
    r.box(x,d+.207,.707,1.299,.052,.183,ebony,lacquer)
    r.box(x,d+.406,.988,.707,.067,.303,ink,lacquer)
    r.box(x,d+.352,.987,.734,.153,.048,ebony,lacquer)
    for a,b in ((-.612,.175),(.612,.175),(-.326,1.724)):
        r.post(x+a,d+b,.033,.051,.063,gold,8)
        r.post(x+a,d+b,.076,.561,.045,ebony,8,lacquer,.074)
        r.box(x+a,d+b,.605,.164,.162,.082,ebony,lacquer)
        r.post(x+a,d+b,.0,.036,.042,ink,8)
    for s in (-1.,1.):
        r.box(x+.118*s,d+.262,.093,.039,.044,.566,ink,lacquer)
        r.tube((x+.119*s,d+.289,.162),(x+.251*s,d+.689,.656),.012,gold)
    r.box(x,d+.26,.043,.326,.106,.078,ebony,lacquer)
    for a in (-.061,0.,.061):
        r.box(x+a,d+.167,.062,.034,.124,.019,gold,bronze)
    for a in (-.234,.234):
        for b in (-.133,.133):
            r.box(x+a,d-.562+b,0.,.043,.046,.38,ebony,lacquer)
    r.box(x,d-.562,.332,.584,.351,.097,ebony,lacquer)
    for a in range(4):
        for b in (-1,1):
            r.box(x+(a-1.5)*.144,d-.562+b*.088,.426,.141,.173,.061,ink,trim)
