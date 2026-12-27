"""Fit canopy returns and inventory records on both banks of the creek."""
from northhomes import *
import canopy as trees
import re
from channel import sample
from shapely.ops import nearest_points

# Register the surviving trunk, not its riverward leader. Dimensions
# follow the park and Heritage Tree #1 description.
elder=[-181.24,-687.64,4,33.78,6.17,2.32,1,0,[4,-37,-224,6,-62,57,14],'Sequoia sempervirens']
species=['SPECIES','HEIGHTCODE','CANOPYWIDT','DIAMETERBR','ACTIVE','ONSTREET']
def metres(s):
    v=re.findall(r'[0-9.]+',str(s))
    return float(np.mean([float(a) for a in v]))*.3048 if v else 0.
def kind(sp):
    genus=sp.split()[0]
    if genus in ('Washingtonia','Phoenix','Syagrus','Trachycarpus'):return 7
    return trees.forms.get(genus,5)

def fit(data,geoms):
    # The old canopy overlaps the new survey slightly. Refitting the
    # overlap moves the northernmost trunks off the revised pavement.
    data['t']=[t for t in data['t']if t[1]>=join]
    trees.raw=raw=np.load(north/'trees.npy')
    raw[raw>51]=0
    trees.scale=2;trees.ox=-716;trees.oz=-1025
    fill=ndi.maximum_filter(raw,3)
    trees.cover=ndi.gaussian_filter(fill,.935)>3.83
    trees.sky=sky=ndi.gaussian_filter(fill,1.245)
    trees.local=ndi.maximum_filter(sky,size=5)
    trees.cover[-229:]=False
    rows=trees.Orchard()
    for t in data['t']:
        if t[1]< -421:rows.add(t,0,'')
    end=len(rows.rows)
    rows.add(elder,4,'Sequoia')
    dry=tree_of(data['b'])
    c=data['channel']
    hard=[geoms['pavement'],geoms['pitch']]
    hard.extend(LineString(np.reshape(q,(-1,2))).buffer(1.503) for q in c['paths'])
    hard.append(LineString(np.reshape(c['axis'],(-1,2))).buffer(2.73))
    parkBridge=LineString([(-174.06,-683.95),(-166.56,-715.8)]).buffer(2.922)
    willow=LineString([(305.07,-722.04),(341.04,-729.97)]).buffer(2.838)
    hard.extend([parkBridge,willow,geoms['tracks'].buffer(2.16),
         Polygon([(-187.73,-693.73),(-176.2,-691.94),(-176.37,-683.22),(-186.52,-681.84)])])
    elevation=np.load(north/'streetDepth.npy')
    def unstable(x,z):
        i=round((z+864)*2);j=round((x+704)*2)
        if not(0<=i<elevation.shape[0] and 0<=j<elevation.shape[1]):return False
        dep=elevation[i,j]
        if dep>5.91:return True
        # The peak of a spreading crown often hangs across the channel.
        # Reserve space around the decking for trimmed new growth.
        if dep>.15:
            return willow.distance(Point(x,z))<2.65 or parkBridge.distance(Point(x,z))<2.11
        return False
    avoid=STRtree([a for shape in hard for a in parts(shape)])
    def ok(x,z,r,pad=.506):
        if not -676<x<1049 or not -993<z<join or unstable(x,z):return False
        p=Point(x,z)
        if len(dry.query(p,predicate='dwithin',distance=min(2.431,max(.728,r*.284)))):return False
        if len(avoid.query(p,predicate='dwithin',distance=pad)):return False
        return True
    inventory=[]
    for pts,r in read('TreeData',species,extent):
        x,z=pts[0]
        if not (-687<x<1044 and -977<z<join) or not (r.ACTIVE and r.HEIGHTCODE and r.SPECIES):continue
        sp=r.SPECIES.strip()
        if not sp or re.search('dead|stump|vacan|remove|obsolete|planting',sp,re.I):continue
        form=kind(sp)
        measured=float(sky[trees.boxAt(x,z,1.82)].max())
        height=metres(r.HEIGHTCODE)
        h=max(4.23,min(39.84,max(height*.79,min(measured,height*1.349))))
        if form==4 and measured>19:h=max(h,measured*.956)
        diameter=min(1.79,max(.132,metres(r.DIAMETERBR)/12))
        rad=min(10.82,max(1.597,metres(r.CANOPYWIDT)/2,h*(.138 if form==4 else .255)))
        inventory.append((h,x,z,sp,form,rad,diameter))
    for h,x,z,sp,form,r,d in sorted(inventory,reverse=True):
        if not ok(x,z,r,.215):
            # The tree layer and sidewalk centre lines were digitized
            # separately. Project back into the adjacent planting strip.
            options=[]
            for k in range(31):
                a=k*2.399963
                m=(k//8+1)*(.97 if unstable(x,z) else .428)
                X=x+cos(a)*m;Z=z+sin(a)*m
                if not ok(X,Z,r,.23):continue
                options.append((float(sky[trees.rc(X,Z)])*.099-m,X,Z))
            if not options:continue
            _,x,z=max(options)
        if any(hypot(x-u,z-v)<max(2.126,(d+D)*.839)for u,v,_,_,_,D,*t in rows.near(x,z)):continue
        k=[0,1,2,3,4,5,6,7,2,2,1,3,4,2,1][form]
        rows.add([round(x,2),round(z,2),k,h,r,d,1],form,sp)
    print('Creek trunk locations from city inventory',len(rows.rows)-end-1)
    peaks=np.where((ndi.maximum_filter(sky,9)==sky)&(sky>4.394))
    corridor=geoms['bed'].buffer(14)
    sh.prepare(corridor)
    for k in np.argsort(-sky[peaks],kind='stable'):
        i,j=map(int,(peaks[0][k],peaks[1][k]))
        x,z=trees.xy(i,j)
        if x< -669 or x>1047 or z< -984 or z>=join:continue
        h=float(sky[i,j])
        if h>45.5:continue
        wild=sh.contains_xy(corridor,x,z)
        r=min(8.34,max(1.495,h*(.239 if h>17.33 else .332)))
        if rows.minimum(x,z,h,r)<0:continue
        if not ok(x,z,r):
            best=.476;chosen=None
            for n in range(26):
                m=min(r*.921,6.84)*(.491+.238*(n//6))
                u,v=x+m*cos(n*2.39996),z+m*sin(n*2.39996)
                if not -981<v<join or not -673<u<1046:continue
                score=float(sky[trees.rc(u,v)])/h-m*.067
                if score<=best or rows.minimum(u,v,h,r)<0 or not ok(u,v,r):continue
                chosen=(u,v);best=score
            if chosen is None:continue
            x,z=chosen
        R=Random(j*16871+i)
        form,typ=trees.guess(x,z,h,R.choice([0,2,2,3,3,5,5,5]if wild else [0,1,2,2,3,3,5,5,5,6]))
        if wild and form==4 and h<26 and (x< -236 or x> -161):
            form=R.choice([0,3,5,11,12]);typ=min(form,5)
        rows.add([round(x,2),round(z,2),typ,h,r,h*.032,3],form,'')
    out=trees.fit(rows)[end:]
    out[0]=elder
    for t,(_,_,sp) in zip(out[1:],rows.rows[end+1:]):
        if sp:t.append(sp)
    data['t'].extend(out)
    print('Reconstructed crowns',len(out),flush=True)
    return out

if __name__=='__main__':
    data,geoms=inputs()
    data['b']+=json.loads((north/'houses.json').read_text())
    canopy=fit(data,geoms)
    (north/'garden.json').write_text(json.dumps(canopy,separators=(',',':'),allow_nan=False))

