"""Inspect a parcel in Santa Clara County's first-return and bare earth grids.

Run from work/ with the survey environment. The Mac build never requests
elevation data. Coordinates on input and output are in local metres.
"""
from argparse import ArgumentParser
from math import ceil, floor
from pathlib import Path
from tempfile import NamedTemporaryFile
from urllib.parse import urlencode
import json
import subprocess

import numpy as np
from PIL import Image

from base import co, si, unit, x0, y0

server = 'https://maps.santaclaracounty.gov/image/rest/services/Imagery/'
cache = Path('build/countyGrid')
origin = np.array([x0,y0])
axes = np.array([[co,si],[si,-co]])


def window(x,z,X,Z):
    """One state-plane foot per pixel. Round out and keep a one-pixel margin."""
    if x>=X or z>=Z:
        raise ValueError('Expected xmin zmin xmax zmax')
    a,b = (np.array([[x,z],[x,Z],[X,z],[X,Z]]) @ axes / unit + origin).T
    return floor(min(a))-1, floor(min(b))-1, ceil(max(a))+1, ceil(max(b))+1


def raster(kind, bounds, download):
    w,s,e,n = bounds
    size = e-w,n-s
    if max(size)>2048:
        raise ValueError('Choose a smaller survey window')
    target = cache / (kind+'-'+'-'.join(map(str,bounds))+'.tiff')

    def read(path):
        with Image.open(path) as image:
            if image.size!=size or image.mode!='F':
                raise ValueError(f'Unexpected elevation grid {image.size} {image.mode}')
            return np.asarray(image,dtype=np.float64)*unit

    if target.exists():
        return read(target)
    if not download:
        raise FileNotFoundError(f'{target} is absent. Use --download to request the public survey.')
    query = urlencode(dict(bbox=f'{w},{s},{e},{n}',bboxSR=103005,imageSR=103005,
                           size=f'{e-w},{n-s}',interpolation='RSP_NearestNeighbor',
                           pixelType='F32',format='tiff',compression='None',f='image'))
    cache.mkdir(parents=True,exist_ok=True)
    with NamedTemporaryFile(dir=cache,suffix='.part',delete=False) as stage:
        tmp = Path(stage.name)
    try:
        subprocess.run(['curl','--fail','--silent','--show-error','--max-time','45',
                        '-o',str(tmp),server+kind+'/ImageServer/exportImage?'+query],check=True)
        data = read(tmp)
        tmp.replace(target)
        return data
    finally:
        tmp.unlink(missing_ok=True)


def sample(rect, download=False, *, output=None):
    bounds = window(*rect)
    w,s,e,n = bounds
    top = raster('FirstReturnDSM',bounds,download)
    ground = raster('BareEarth_DEM',bounds,download)
    # The TIFF origin is at the upper left. Transform the pixel centres,
    # not the corners, before clipping the rotated sample back to the lot.
    col,row = np.meshgrid(np.arange(w,e)+.5,np.arange(n-1,s-1,-1)+.5)
    dx,dz = col.ravel()-x0, row.ravel()-y0
    x,z = (co*dx+si*dz)*unit, (si*dx-co*dz)*unit
    a,b,A,B = rect
    keep = (x>=a)&(x<A)&(z>=b)&(z<B)
    valid = (np.abs(top)<1e4)&(np.abs(ground)<1e4)
    selected = keep & valid.ravel()
    if output is not None:
        save_heights(output, x, z, top-ground, selected)
    return np.column_stack([x,z,top.ravel(),ground.ravel()])[selected]


def save_heights(path, x, z, heights, selected):
    """Retain the pixel-centre transform so the mesh can use the exact same grid."""
    rows, cols = heights.shape
    if not np.any(selected):
        raise ValueError('No usable returns in that window')
    # Centimetres retain the measured breaks without enormous decimal lists.
    cm = np.zeros(heights.size, dtype=np.int32)
    cm[selected] = np.rint(100 * heights.ravel()[selected])
    cm[~selected] = -99999
    record = dict(cols=cols, rows=rows, centre=[x[0], z[0]],
                  across=[unit*co, unit*si], cm=cm.tolist())
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(record, separators=(',', ':'), allow_nan=False))


if __name__=='__main__':
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('bounds',type=float,nargs=4,metavar='m')
    parser.add_argument('--download',action='store_true')
    parser.add_argument('--out', type=Path, help='Save a registered height grid for mac/view.py')
    args = parser.parse_args()
    points = sample(args.bounds,args.download,output=args.out)
    if not len(points):
        raise ValueError('No usable returns in that window')
    h = points[:,2]-points[:,3]
    print(len(points),'grid points')
    print('Height above local grade in metres, 5th / 50th / 95th percentile',
          np.round(np.percentile(h,[5,50,95]),3))
