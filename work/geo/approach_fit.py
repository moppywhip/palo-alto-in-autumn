"""Match residential walks and driveways to the near side of the street.

The street axis is a reasonable first estimate of the building setback.
It fails at split carriageways and at the two sides of an oblique plot.
Measure from the door and from the driveway independently, using the
continuous sidewalk (before curb cuts) in the same plane as the roof.
"""
from collections import Counter
import numpy as np
import shapely as sh


def surfaces(data,kind):
    shapes = []
    for row in data['s']:
        if row[0]!=kind:
            continue
        rings = [np.asarray(v).reshape(-1,2) for v in row[1:]]
        p = sh.Polygon(rings[0],rings[1:])
        shapes.append(p if p.is_valid else p.buffer(0))
    return sh.STRtree(shapes)


def sections(index,axis):
    intervals = []
    for j in index.query(axis,predicate='intersects'):
        for line in sh.get_parts(index.geometries[j].intersection(axis)):
            if line.length<.04 or line.geom_type!='LineString':
                continue
            a,b = sorted(axis.project(sh.Point(line.coords[i])) for i in (0,-1))
            intervals.append((a,b))
    # A public walk may cross one or more 64 m tile boundaries.
    spans = []
    for a,b in sorted(intervals):
        if spans and a<=spans[-1][1]+.007:
            spans[-1][1] = max(b,spans[-1][1])
        else:
            spans.append([a,b])
    return spans


class Approach:
    def __init__(self,building,roads,walks):
        self.roads,self.walks = roads,walks
        self.limit = building[6]+7
        vertices = np.reshape(building[4],(-1,2))
        edge = building[5]
        a,b = vertices[edge],vertices[(edge+1)%len(vertices)]
        self.origin = (a+b)/2
        self.u = (b-a)/np.linalg.norm(b-a)
        self.v = np.array([-self.u[1],self.u[0]])

    def profile(self,x):
        start = self.origin + x*self.u
        axis = sh.LineString([start,start+self.limit*self.v])
        road = next((a for a,b in sections(self.roads,axis) if b-a>.658),None)
        if road is None:
            return
        for inner,outer in reversed(sections(self.walks,axis)):
            if -.062<road-outer<3.13 and outer-inner>.72:
                return inner,outer,road

    def edges(self,edges):
        """End fences and hedges inside their own garden at street corners."""
        changed = 0
        for edge in edges:
            _,x,z,X,Z = edge[:5]
            start = self.origin+x*self.u+z*self.v
            end = self.origin+X*self.u+Z*self.v
            axis = sh.LineString([start,end])
            length = axis.length
            # Keep the original edge and its planting index. Only trim an
            # endpoint that actually enters the public right of way.
            lo,hi = 0,length
            for index in (self.walks,self.roads):
                for a,b in sections(index,axis):
                    if a<.005:
                        lo = max(lo,b+.305)
                    if b>length-.005:
                        hi = min(hi,a-.305)
            if hi-lo<.522 or (lo==0 and hi==length):
                continue
            edge[1:5] = [round(first+(last-first)*d/length,3)
                         for d in (lo,hi) for first,last in ((x,X),(z,Z))]
            changed+=1
        return changed

    def walk(self,site):
        if len(site)<4 or not site[3]:
            return False
        width,path = site[3]
        if len(path)<4 or abs(path[-2]-path[-4])>.043:
            return False
        x,end = path[-2:]
        band = self.profile(x)
        if not band:
            return False
        inner,outer,road = band
        if inner+.046<=end<=outer-.063:
            return False
        near = [self.profile(x+.527*width*sign) for sign in (-1,1)]
        if not all(near):
            return False
        low = max(i for i,_,_ in near+[band])+.075
        high = min(o for _,o,_ in near+[band])-.089
        # Aim for a short lap joint rather than running the private
        # slab across the full width of the public path.
        if low>high or high<path[-3]+.15 or low-end>2.59:
            return False
        goal = max(low,min(inner+.28,high))
        if goal<=path[-3]+.15:
            return False
        path[-1] = round(goal,3)
        if site[2][0]>outer and inner>1.42:
            site[2][0] = round(inner,3)
        return True

    def back(self,plan):
        """Do not assume the lot continues behind a corner bungalow."""
        lane = plan[3]
        if not lane or len(lane) not in (2,3) or lane[1]<.6:
            return False
        x,reach = lane[:2]
        stops = []
        for dx in (-1.462,0,1.462):
            start = self.origin+(x+dx)*self.u
            axis = sh.LineString([start,start-reach*self.v])
            for index in (self.walks,self.roads):
                for a,b in sections(index,axis):
                    # Ignore the side edge of an adjacent running walk.
                    if a>.113:
                        stops.append(a)
        if not stops:
            return False
        lane[1] = round(max(0,min(stops)-.186),3)
        return True

    def drive(self,plan,guess):
        lane = plan[3]
        if not lane or len(lane) not in (2,3):
            return False
        x,reach = lane[:2]
        band = self.profile(x)
        if not band:
            return False
        inner,outer,curb = band
        # A few streets have no turf strip. Cut only through the outer
        # portion, retaining at least a metre of continuous level paving.
        direct = curb-outer<.055 and outer-inner>2.49
        # Sample both wheel tracks and both corners as well as the middle.
        # They can meet very different stretches of curb at a return.
        edges = [self.profile(x+i) for i in (-1.587,-.83,.83,1.587)]
        toe = min(t[2] for t in edges+[band] if t)
        if abs(guess-curb)<.164 and guess<=toe+.012 and not direct:
            return False
        if inner+reach<.728 or toe<.68:
            return False
        # drive[2] stays available for the optional measured width.
        # Store the contact, level sidewalk, optional ramp depth, and
        # conservative slab end if a pole/tree prevents a curb cut.
        ramp = min(1.424,outer-inner-1.117) if direct else 0
        flat = min(outer-.113,inner+.391,toe-.237)
        if len(lane)==2:
            lane.append(None)
        lane.append([round(t,3) for t in (curb,inner,ramp,flat)])
        return True


def edits(data):
    rows = {b[0]:b for b in data['b']}
    # The side drive east of the Park Boulevard traffic circle starts
    # beside the front door and shares a curb opening with the next lot.
    if 49737 in rows:
        site = rows[49737][11]
        site[2][3] = [4.754,1.419]
        # The path runs down the east half of the porch, beside the drive.
        # Switching the drive side also mirrors the front entry and steps.
        site[3][1][0] = site[3][1][2] = 1.237
        site[4] = [e for e in site[4] if not (e[0]==7 and e[1]>5)]
        site[5][0][0] = 2.464
        # The private crown estimator put the trunk in that drive.
        for tree in data['t']:
            if tree[:2]==[-458.25,1846.25] and tree[6]==3:
                tree[:2] = [-461.187,1847.784]
                break
    # The front path bends through the gate towards the diagonal
    # footway beside the palm. A straight line would run out across it.
    if 63545 in rows:
        site = rows[63545][11]
        site[3][1] = [1.59,.09,1.59,3.742,1.203,4.47,.268,4.783,
                      -3.814,5.426,-5.271,5.881]
        # On the angled part of Palo Alto Avenue the final turn crosses
        # the neighbour's side fence. End that fence at the upper jamb
        # of the gate. The short lower remnant would strand a post.
        for edge in rows[58179][11][4]:
            if edge[:3]==[5,-15.76,-12.47]:
                edge[1:3] = [-13.824,-10.02]
                break
    # At the Embarcadero frontage the houses use one shared approach.
    # There is no separate second drive through the north-facing stoop.
    if 50489 in rows:
        site = rows[50489][11]
        site[2][3] = None
        site[2][0] = .779
        site[3][1] = [0,.09,0,1.176]


def fit(data):
    if data.get('approachFit'):
        return
    edits(data)
    fit_entries(data,data['b'])
    data['approachFit'] = True


def fit_entries(data, rows):
    """Adjust only the supplied homes against the finished road and walk layers."""
    roads,walks = surfaces(data,1),surfaces(data,2)
    changed = Counter()
    for row in rows:
        if (row[1] not in (0,1) or len(row)<12 or not row[11] or
                len(row[11])<3 or not 0<=row[5]<len(row[4])//2):
            continue
        site = row[11]
        axis = Approach(row,roads,walks)
        if len(site)>4 and site[4]:
            changed['edge']+=axis.edges(site[4])
        if not site[2]:
            continue
        if axis.walk(site):
            changed['walk']+=1
        if len(site[2])>=4:
            if axis.back(site[2]):
                changed['back']+=1
            if axis.drive(site[2],row[6]):
                changed['drive']+=1
    print('Residential approaches',dict(changed))
