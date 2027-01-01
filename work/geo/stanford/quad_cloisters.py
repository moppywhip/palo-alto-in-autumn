"""Tiled walks, return walls and timber ceilings in the four service courts."""
import numpy as np

from court_carving import moulding, pavement
from memorial import anchor, axes
from pieces import panels, Pieces
from quad_aisles import aisles
from quad_finishes import coping
from quad_openings import openings, lintel, rear, Opening
from quad_walk import paving_uv


def tunnels():
    east=aisles[999]
    # On the east side two extra walls sit behind the new arcade,
    # each between the inner pairs of survey windows.
    x=114.146
    def wall(side):
        return Opening(x,east.front(x,side)+rear*side,
                       -.00422 if side>0 else -.00273,-side,east.floor(x,side))
    edges=(*openings[:3],wall(-1),wall(1),*openings[3:14])
    for a,b in zip(edges[::2],edges[1::2]):
        assert a.d<b.d and abs(a.u-b.u)<1.
        yield a,b


def ground():
    """Tie into the existing diagonal tiles of the long galleries."""
    aisle=aisles[999]
    for side in (-1,1):
        join,corner=(134.93145,139.98789) if side>0 else (134.93639,139.99278)
        x=aisle.stations()
        x[x==134.93]=join
        x=np.r_[x,corner,140.474 if side>0 else 140.553]
        lane=aisle.front(x,side)
        heights=aisle.floor(x,side)
        bend=np.interp(x,[join,corner,x[-1]],
                       [75.99458,75.99611,75.99619] if side>0 else
                       [58.68980,58.69121,58.69150])
        offset=(bend-lane)*side
        # The side facing the walk is a continuous dressed step. Its top
        # is level with the aisle and is part of the floor, not a decal.
        def row(width):
            return np.column_stack((x,heights,lane+side*width))
        for i,(a,b) in enumerate(zip([row(0.),row(.27),row(offset)],
                                     [row(.27),row(offset),row(rear)])):
            q=np.stack((a[:-1],a[1:],b[1:],b[:-1]),axis=1)[:,::side]
            if i==2:
                q=q[x[1:]<=join]
            if i==0:
                yield panels(axes,anchor,q,[254,242,224],coping(),q[:,:,[0,2]]/1.24)
            else:
                yield panels(axes,anchor,q,[251,245,231],pavement(),paving_uv(q[:,:,[0,2]]))
    # Behind each front arch a short passage mediates the remaining
    # difference in floor height between the covered walk and the path.
    for a,b in tunnels():
        def at(end,s):
            x=end.u+s*1.869
            # The short returns in the west meet the tile edge just inside
            # the jamb. Leaving a full-width strip here doubles the floor.
            edge=end.line(x)
            if end.d==56.856:
                edge=56.75546+(x+142.26335)*(.11739/43.25561)
            if end.d==78.828:
                edge=78.78251+(x+142.34869)*(.12685/43.35542)
            return np.array([x,end.grade,edge])
        q=np.array([[at(a,-1),at(a,1),at(b,1),at(b,-1)]])
        yield panels(axes,anchor,q,[249,245,229],pavement(),paving_uv(q[:,:,[0,2]]))


def inner_face(lo,hi,h):
    a,b=np.array(lo),np.array(hi)
    q=np.array([[a,b,[b[0],h,b[2]],[a[0],h,a[2]]]])
    # Apply the same coursing at the jambs as on the four outside walls.
    wide=abs(a[0]-b[0])>abs(a[2]-b[2])
    st=q[:,:,[0 if wide else 2,1]].copy()
    if not wide:
        st[:,:,0]*=-1.
    st[:,:,1]*=-1.
    yield panels(axes,anchor,q,[242,239,228],moulding('ashlar'),st/3.65)


def ceiling(pieces,x1,x2,d1,d2,y):
    """Plank soffit and cross beams, inset from the outer masonry."""
    p=np.array([.5*(x1+x2),.5*(d1+d2)])
    pieces.box(p,x2-x1,d2-d1,y,.19,[123,83,59],finish='timber')
    # Across the short dimension of the walk.
    w=x2-x1
    l=d2-d1
    along=w>l
    count=max(1,int(round(max(w,l)/1.073)))
    for j in range(count):
        t=((j+.5)/count-.5)
        off=[w*t,0.] if along else [0.,l*t]
        pieces.box(p+off,.121 if along else w,.121 if not along else l,
                   y-.196,.201,[79,52,37],finish='timber')
        # A dark chamfer along the lower edge.
        pieces.box(p+off,.103 if along else w,.103 if not along else l,
                   y-.208,.017,[62,41,31],finish='timber')


def structure():
    p=Pieces(anchor,axes*np.array([[1.],[1.],[-1.]]))
    # Reflect d in the right-handed frame used for the timber.
    # Narrow triangular gaps in the old sandstone above two removed
    # window frames. Back them into the thickness of the lintel.
    for op,x,h in [(openings[0],113.15,13.57),(openings[7],-116.02,12.76)]:
        def edge(u):
            return (u,lintel-.025,op.line(u)-op.outside*.019)
        pair=[edge(x-.159),edge(x+.159)]
        yield from inner_face(*pair[::-op.outside],h)
    for a,b in tunnels():
        for side in (-1,1):
            def at(end):
                x=end.u+side*1.855
                return (x,5.981,end.line(x))
            # The normals point into the passage.
            pair=[at(a),at(b)]
            yield from inner_face(*pair[::-side],11.475)
        x0,x1=min(a.u,b.u)-1.88,max(a.u,b.u)+1.88
        ceiling(p,x0,x1,-b.d+.025,-a.d-.025,11.259)
    for aisle in aisles.values():
        for s in (-1,1):
            if aisle.east:
                end=140.475 if s>0 else 140.552
                lo=aisle.start
                mx=134.93
                z=aisle.front(mx,s)
                d1,d2=sorted([-z-s*.47,-z-s*(rear+.12)])
                ceiling(p,lo,mx,d1,d2,11.394)
                d1,d2=sorted([-z-s*.47,-75.999 if s>0 else -58.684])
                ceiling(p,mx,end,d1,d2,11.404)
                # A full-height stone return ends the room next to the
                # perpendicular walkway and closes the inner gate corner.
                for u,k in [(lo,-1),(mx,1)]:
                    near=aisle.front(u,s)+s*(.47 if k<0 else rear)
                    far=aisle.front(u,s)+s*(rear+.27 if k<0 else rear+2.36)
                    pair=[(u,5.86,near),(u,5.86,far)]
                    yield from inner_face(*pair[::s*k],11.62)
            else:
                # The original west gables have a scalloped lower edge
                # above the old pointed arches. Recess the new solid header
                # behind that edge so the original gables can be retained.
                a,b=-142.318,-98.99
                def at(u):
                    return (u,lintel-.074,aisle.front(-u,s)+s*.035)
                pair=[at(a),at(b)]
                yield from inner_face(*pair[::s],12.039)
                def back(u):
                    return (u,lintel-.074,aisle.front(-u,s)+s*.626)
                pair=[back(a),back(b)]
                yield from inner_face(*pair[::-s],12.042)
    yield from p.finish()
