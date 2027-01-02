"""Walk the southern city / campus seam on the actual baked ground.

Run from work with the GIS environment and a folder containing campus.bin.
The native probe checks solids and grades. The JS controller then replays
the same steps in each direction, including the switch to the city surface.
"""
import json
from pathlib import Path
import subprocess
import sys
import numpy as np
import shapely as sh

from campus_probe import probe, root
import boundary


def sample_edges(walk):
    # The playable part follows the bend at Amherst to the southern
    # campus limit. Include both inside and outside corners.
    last = np.interp(2406.,boundary.terrace_edge[:,1],boundary.terrace_edge[:,0])
    vertices = np.vstack([boundary.south_edge,boundary.terrace_edge[:-1],[last,2406.]])
    for a,b in zip(vertices,vertices[1:]):
        length = np.linalg.norm(b-a)
        n = int(np.ceil(length/.13))
        direction = (b-a)/length
        normal = np.array([-direction[1],direction[0]])
        for k in range(n):
            p = a+(k+.5)*(b-a)/n
            for dist in (.005,.11,.5):
                u,v = p+normal*dist
                y = walk.height(u,v)
                # Both sides of an inside corner can be city turf.
                if y < -100 and not boundary.campus.contains(sh.Point(u,v)):
                    continue
                assert -.16 < y < .41, (u,v,y)
                yield [*(p-.005*normal),y]


def routes(walk):
    for name,x,z,dx,dz in [
        ('Yale',-933.6,2140,-.085,-1),
        ('Yale west walk',-941.17,2140,-.085,-1),
        ('Yale east walk',-925.97,2140,-.085,-1),
        ('Williams',-1028.,2140,-.08,-1),
        ('Stanford Avenue',-802.284,2114.8,-1,.086),
        ('Serra',-708.844,1763.5,-1,.17),
        ('College Avenue',-1153.,2358.,-1,.08),
        ('California Avenue',-1153.,2559.,-1,.084),
        ('Cornell',-1216.55,2149.18,-.084,-1),
        ('Princeton',-1310.67,2156.94,-.084,-1),
        ('Oberlin',-1405.73,2165.4,-.084,-1),
        ('Harvard',-1499.06,2173.1,-.084,-1),
        ('Hanover',-1592.95,2180.89,-.084,-1),
        ('Dartmouth',-1687.19,2188.78,-.084,-1),
        ('Columbia',-1781.45,2196.51,-.084,-1),
        ('Bowdoin',-1875.63,2204.4,-.084,-1),
        ('Amherst',-1969.61,2211.91,-.084,-1)
    ]:
        # Avoid choices of a side caused solely by rounding at x=boundary.
        if dx == -1 and x > -1100:
            x = np.interp(z,boundary.south_edge[:,1],boundary.south_edge[:,0])
        # Most of the Terrace streets end on Stanford Avenue. Take the
        # cut-through next to the bollard to the opposite sidewalk. Only
        # Bowdoin crosses the road on a continuous north-south axis.
        run = 35.
        if x<boundary.west:
            if name!='Bowdoin':
                run=10.45
            if name in ('Cornell','Princeton','Columbia','Bowdoin','Amherst'):
                # A pole on the far verge faces the east lane at Cornell.
                lane=-1.22 if name=='Cornell' else 1.22
                x+=lane
                z-=lane*.084
        path = np.array([x,z])+np.arange(-4.98,run,.06)[:,None]*[dx,dz]
        path += np.array([dx,dz])*.029
        campus = path[boundary.belongs(*path.T)]
        if name not in ('College Avenue','California Avenue'):
            assert 0<len(campus)<len(path),name
        for points in (campus,campus[::-1]) if len(campus) else ():
            walk.trace(points,walk.height(*points[0]),radius=.286)
        yield name, [[u,v,walk.height(u,v) if boundary.belongs(u,v) else None] for u,v in path]


if __name__ == '__main__':
    with probe(Path(sys.argv[1])) as walk:
        paths = dict(routes(walk))
        edges = list(sample_edges(walk))
        print(walk.contacts,'campus walking samples and',len(edges),'grade comparisons',flush=True)
        subprocess.run(['node','test/southern_join.js',*sys.argv[2:]],cwd=root,check=True,
                       input=json.dumps(dict(paths=paths,edges=edges)),text=True)
