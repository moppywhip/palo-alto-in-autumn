"""Restore close municipal plantings lost to blanket 4.05 m spacing.

Keep the inventory's along-street position. Snap only across the street,
then check against ground type, obstacles and player clearance in the real
game. Private canopy peaks and unavailable planting strips are skipped.
"""
from base import *
from names import annotate
import re,subprocess
from scipy.spatial import cKDTree
def linear(s):
    v=[float(n) for n in re.findall(r'\d+\.?\d*',s or '')]
    return float(np.mean(v))*.3048 if v else 0.
def grow(w):
    w['t']=[t for t in w['t'] if t[6]!=4]
    rows,used=annotate(w)
    positions=[t[:2]for t in w['t']]
    centers=cKDTree(positions)
    from canopy import forms
    main=[r for r in w['r']if r[4]==1 and r[2]>1.11]
    streets=[LineString(np.array(r[-1]).reshape((-1,2)))for r in main]
    rt=STRtree(streets)
    proposals=[]
    for j,(x,z,s,h,c,d,n,place) in enumerate(rows):
        if j in used or not(-140<x<866 and -336<z<1421):continue
        if abs(z)<66 or place!='Planting Strip':continue
        p=Point(x,z)
        i=rt.nearest(p)
        name,width,strip,sidewalk=main[i][:4]
        if n.split(' ')[0]!=name.upper().split(' ')[0]:continue
        street=streets[i];station=street.project(p)
        if min(station,street.length-station)<9.3:continue
        q=street.interpolate(station)
        dist=p.distance(q)
        if dist<width*.51 or dist>width+strip+sidewalk+1.14:continue
        a,b=(x-q.x)/dist,(z-q.y)/dist
        reach=width+strip*.5
        u,v=round(q.x+a*reach,2),round(q.y+b*reach,2)
        gap,k=centers.query((u,v))
        if gap<2.12 or gap>4.31 or w['t'][k][6]!=1:continue
        genus=s.split()[0]
        form=7 if genus in ('Phoenix','Trachycarpus','Washingtonia') else forms.get(genus)
        if form is None:continue
        kind=[0,1,2,3 if 'agrifolia' in s or 'ilex' in s else 2,4,5,6,7,2,2,1,3,4,2,1][form]
        H=min(41.5,max(4.7,linear(h)))
        R=min(max(1.56,linear(c)*.476,H*.173),H*.542,7.5)
        if form==7:R=min(3.43,max(H*.241,2.39))
        D=max(.136,min(.91,linear(d)/12 or H*.032))
        if D>strip*.76:continue
        t=[u,v,kind,round(H,2),round(R,2),round(D,2),4,0,[form,0,0,0,0,0,0],s]
        proposals.append([t,a,b,strip,sidewalk])
    Path('build/verge.json').write_text(json.dumps([w,proposals],separators=(',',':')))
    subprocess.run(['node','geo/verge.mjs'],check=True)
    accepted=json.loads(Path('build/approved-stems.json').read_text())
    print(len(proposals),'close neighbours,',len(accepted),'clear,',Counter(t[9] for t in accepted).most_common(8))
    w['t']+=accepted
    return accepted
if __name__=='__main__':
    w=get('world')
    t=grow(w)
    if not os.environ.get('DRY'):save('world',w)
