"""Recover inventory species labels for existing public stems.

The visual map has moved some trees to the centre of the verge. Use both
axes, species group and proximity. Never infer a private tree's exact ID.
"""
from base import *
from scipy.spatial import cKDTree
import re

genera=[
    {'Platanus'}, {'Pistacia','Liquidambar'}, {'Fraxinus','Tilia','Celtis','Ginkgo','Ulmus','Betula','Liriodendron'},
    {'Quercus'}, {'Sequoia','Cupressus','Calocedrus','Pseudotsuga','Thuja','Sequoiadendron','Picea'},
    set(), {'Acer','Quercus'}, {'Washingtonia','Phoenix','Trachycarpus','Syagrus'}, {'Ginkgo'}, {'Ulmus','Zelkova'},
    {'Pyrus'}, {'Eucalyptus'}, {'Pinus','Cedrus'}, {'Betula'}, {'Prunus','Lagerstroemia'}]

def annotate(w):
    rows=[r for r in get('inventory') if r[2] and not any(n in r[2].lower()
          for n in ['obsolete','vacant','dead','stump','planting','remove']) and r[3]!='-1']
    tree=cKDTree([r[:2] for r in rows])
    cand=[]
    for i,t in enumerate(w['t']):
        del t[9:]
        if len(t)>8 and t[8] is None:del t[8:]
        if t[6] not in [1,2]:continue
        k=t[8][0] if len(t)>8 else t[2]
        for j in tree.query_ball_point(t[:2],4.216):
            X,Z,sp,h,c,d,n,l=rows[j]
            if t[6]==2 and (n!='UNIVERSITY AV' or Z*t[1]<0):continue
            if genera[k] and sp.split(' ')[0] not in genera[k]:continue
            # Different historical plantings sometimes occupy the same
            # coordinate. A 17-inch Ligustrum on Waverley, for example,
            # shares its pin with 1- and 5-inch ginkgos. Prefer the record
            # which belongs to the retained stem.
            if k==5 and any(sp.split(' ')[0] in group for group in genera if group):continue
            measured=re.match(r'\s*([0-9]+(?:\.[0-9]+)?)',d or '')
            difference=abs(float(measured.group(1))*.0254-t[5]) if measured else .24
            dist=math.dist([X,Z],t[:2])
            if t[6]==1 and dist>2.977:continue
            if t[6]==2:dist=math.hypot(X-t[0],(Z-t[1])*.33)
            cand.append((dist+min(.614,difference*2.4),i,j))
    stems=set()
    lookup={};stats=Counter()
    for r,i,j in sorted(cand):
        if j in stems or i in lookup:continue
        stems.add(j)
        lookup[i]=rows[j][2].strip()
        stats[lookup[i]]+=1
    for i,s in lookup.items():
        t=w['t'][i]
        if len(t)==8:t.append(None)
        t.append(s)
    print(len(stems),'inventory matches,',len(stats),'species or cultivars')
    return rows,stems

if __name__=='__main__':
    w=get('world')
    annotate(w)
    if not os.environ.get('DRY'):save('world',w)
