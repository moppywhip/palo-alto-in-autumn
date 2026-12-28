"""Bake a geographic horizon from the USGS 3DEP one arc-second grids.

Run once with the survey environment active. The native game reads only
the compact local height field, with no external services at runtime.
https://data.usgs.gov/datacatalog/data/USGS%3A35f9c4d4-b113-4c8d-8691-47c428c29a5b
https://prd-tnm.s3.amazonaws.com/StagedProducts/Elevation/1/TIFF/current/n38w123/USGS_1_n38w123.tif
https://prd-tnm.s3.amazonaws.com/StagedProducts/Elevation/1/TIFF/current/n38w122/USGS_1_n38w122.tif
https://prd-tnm.s3.amazonaws.com/StagedProducts/Elevation/1/TIFF/current/n37w123/USGS_1_n37w123.tif
https://prd-tnm.s3.amazonaws.com/StagedProducts/Elevation/1/TIFF/current/n37w122/USGS_1_n37w122.tif
"""
from base import co, si, unit, x0, y0
from pathlib import Path
import numpy as np
import pyproj
import rasterio
import sys
from scipy.ndimage import map_coordinates

def sample(root):
    # Increasing row is increasing local Z. Snap to texel centres, with
    # the University/Emerson origin between the four centre samples.
    n,step=2048,56
    transform=pyproj.Transformer.from_crs(2227,4269,always_xy=True)
    axis=(np.arange(n)+.5-n/2)*step
    z,x=axis[:,None],axis[None,:]
    lon,lat=transform.transform(x0+(co*x+si*z)/unit,y0+(si*x-co*z)/unit)
    terrain=np.full_like(lon,np.nan)
    for tile in ('n38w123','n38w122','n37w123','n37w122'):
        with rasterio.open(root/f'USGS_1_{tile}.tif') as dem:
            assert dem.crs.to_epsg()==4269
            data=dem.read(1)
            c,r=(~dem.transform)*(lon,lat)
            mask=(c>=.5)&(c<dem.width-.5)&(r>=.5)&(r<dem.height-.5)
            elev=map_coordinates(data,[r[mask]-.5,c[mask]-.5],order=1)
            terrain[mask]=np.where(elev < -200,0,elev)
    radius=np.hypot(x,z)
    assert np.isfinite(terrain[radius<56500]).all()
    terrain[radius>=56500]=0
    # NAVD88 grade at University/Emerson is 18 m. The local geometry
    # uses that intersection as its vertical datum. Pack as signed dm.
    field=np.rint((terrain-18.)*10.).astype('<i2')
    print('Local elevation (m)',field.min()/10,field.max()/10)
    print('Transformed origin',field[1023:1025,1023:1025].mean()/10)
    assert abs(field[1023:1025,1023:1025].mean())<40
    return field

if __name__=='__main__':
    root=Path(sys.argv[1] if len(sys.argv)>1 else 'build/peninsula')
    sample(root).tofile('assets/peninsula.dem')
