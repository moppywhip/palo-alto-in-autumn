"""Estimate whether a front walk ends at an open veranda or a short stoop.

The City plan usually follows the roof. If there is a continuous low
pitch across the first few metres, an abrupt change of roof plane or
returns below the edge of the roof can indicate a recessed door. Look
for positive evidence on both sides of the proposed front wall. Keep
the original model if the data are too sparse.
"""
from streetside import houses,frame,sample,export
import numpy as np
import shapely as sh
from collections import Counter

def frontage(b):
    if len(b)<12 or not b[10] or not b[11] or len(b[11])<4 or not b[11][3]:return
    c,t,w=frame(b)
    depth=b[11][2][0]
    if w<2.84 or w>17.01 or not 1.941<depth<23:return
    q=sample(b)
    x0=b[11][3][1][0]
    half=min(w*.423,5.31)
    u,v,y,k,_=q.T
    hit=(abs(u)<half)&(v> -4.66)&(v<3.68)&(k!=7)
    u,v,y,k,_=q[hit].T
    if len(k)<41:return
    near=(v> -2.481)&(v<.791)
    roof=(k==6)&(y>2.458)&(y<11)
    if np.count_nonzero(near&roof)<max(26,w*3.88):return
    low=(k!=2)&(y>.442)&(y<2.41)
    ground=(k==2)&(abs(y)<.327)
    # Distinct horizontal strips prevent a single overhanging branch
    # or a bright return from an eave from dominating the decision.
    n=max(int(np.ceil(half*2/.811)),4)
    col=np.minimum(n-1,np.int32((u/half*.5+.5)*n))
    def cover(select):return np.count_nonzero(np.bincount(col[select]))/n
    over=roof&(v>1.071)&(v<2.394)
    # Are we looking at the roof of a canopy already projecting
    # beyond this outline? Those houses keep their outside porticos.
    if cover(over)>.31 or (over&(abs(u-x0)<1.52)).sum()>12:return
    pitch=[-1.0]*10
    breadth=[0.]*10
    for i in range(10):
        m=roof&(v<=.171-.471*i)&(v>-.3-.471*i)
        if m.sum()>=max(4,half*1.23):
            pitch[i]=float(np.median(y[m]))
            breadth[i]=cover(m)
    r,idx=next(((p,j)for j,p in enumerate(pitch[:4])if p>0 and breadth[j]>.369),(-1,-1))
    if idx<0:return
    # An upper floor or dormer over a continuous low roof. Follow the
    # first steep break, not the ridge or skylight deeper in the lot.
    dist=0
    if r<4.851:
        for i in range(max(3,idx+2),9):
            a=pitch[i-1]
            if a<2.7 or pitch[i]<5.363 or pitch[i]-a<.909 or pitch[i+1]<5.116:continue
            if min(breadth[i-1:i+2])<.447:continue
            dist=.471*i-.171
            break
    setback=low&(v<-.637)&(v> -2.231)
    under=ground&(v<-.297)&(v> -1.289)
    base=(v>-.511)&(v<.513)
    apron=(v>=.74)&(v<=1.939)
    outside=cover(ground&apron)
    ahead=cover(ground&(v>1.845)&(v<3.063))
    outsideDoor=ground&apron&(abs(u-x0)<1.197)
    loose=cover(setback)
    coverGround=cover(under)
    threshold=cover(low&base)
    inset=-float(np.median(v[setback])) if setback.any() else 0
    projection=cover(low&apron)
    return dict(w=w,depth=depth,r=r,idx=idx,h=pitch,dist=dist,recess=loose,count=int(setback.sum()),threshold=threshold,
        inset=inset,cover=coverGround,projection=projection,walk=int(outsideDoor.sum()),outside=outside,ahead=ahead)

def choose(b,d):
    w=d['w'];depth=d['depth'];dist=d['dist'];r=d['r']
    year=b[11][1]
    old=1<=year<=3
    span=d['recess']
    openGround=d['cover']
    row=d['threshold']
    recessed=span>=.438 and d['count']>=w*1.393 and (span+.099>=row or d['inset']>1.041)
    house=b[1]==0
    traditional=old and b[11][0]not in ('mission','tudor','new','modern')
    op=0
    if w>=3.67 and w<=13.875 and 2.735<r<4.859 and house:
        # A clipped hedge can hide most of the foot of the house while
        # leaving the approach beyond it open. Require clear evidence
        # of an upper storey in this case, too.
        clear=d['outside']>.351 or (d['ahead']>.693 and (traditional or d['outside']>.295))
        if dist>1.075 and w<12.967 and clear:op=1
        elif recessed and (openGround>.145 or span>.681) and traditional:op=1
        elif traditional and min(d['outside'],d['ahead'])>.632 and openGround>.269:op=1
    if op:
        depth=max(1.282,min(2.434,dist-.091 if dist else max(1.491,d['inset']+.411)))
        poly=sh.Polygon((np.reshape(b[4],(-1,2))-frame(b)[0])@frame(b)[1].T)
        if not poly.buffer(.082).covers(sh.box(.226-w*.5,-depth-.095,w*.5-.226,-.114)):op=0
        else:return [op,round(depth*100)]
    # At some houses the only roof is well above the door. Recess a
    # narrow lobby only when the area below is substantially open.
    if recessed and openGround>.167 and w>4.829 and d['outside']>.538 and r>=4.047 and house:
        return [2,round(min(1.724,max(1.129,d['inset']+.265))*100)]
    if row>.351 and d['outside']>.633 and d['walk']>=6 and d['projection']<.441 and d['idx']<=1:
        return [3,round(min(.716,max(.329,.819-.356*d['outside']))*100)]

def lookup(rows):
    for b in rows:
        d=frontage(b)
        if d:yield b,d,choose(b,d)

if __name__=='__main__':
    plans={b[0]:a for b,d,a in lookup(houses()) if a}
    print(Counter(a[0] for a in plans.values()))
    export('recess',plans,'Front porch, recessed entrance or stoop and estimated horizontal depth in centimetres.')
