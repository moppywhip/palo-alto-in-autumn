"""Stanford trees and flower beds for Metal, in the campus coordinate frame."""
import argparse
import json
import struct
import subprocess
import time
from collections import defaultdict
from pathlib import Path

import numpy as np

from source import work, cache, correct, inputs, prepare_basis
from gltf import Model, streets, E, S
from bake import V, gamma, datum, pitch
from boundary import belongs, offset, yale
import south
import courtyard
import memorial_room
import memorial_court
import frost
import cantor
import anderson
import coda
import north_service
import huang
import shriram_garden
import spilker_plaza
import varian_court
import sequoia
import lomita
import hewlett
import packard
import green_library
import rodin
import date_palms
import quad_nursery
import oak_bark
import quad_planting
import quad_palms
import hoover
import palm_drive
import bing_garden

geometry = 'vegetation/trees-forest.glb'
instances = 'vegetation/trees-instances.csv'
tool = Path(__file__).with_name('leaves.cjs')

# Pigments correspond to deciduous species in the planting inventory.
# They are applied after sampling the original leaf, leaving its veins
# and luminance and the appearance of the trunk intact.
pigments = {
    'london_plane':1, 'valley_oak':2, 'chinese_pistache':3, 'ginkgo':4,
    'sweetgum':5, 'tulip_tree':4, 'chinese_elm':6, 'ash':4, 'birch':4,
    'purple_plum':7, 'flowering_round':5, 'crape_myrtle':3,
    'buckeye':2, 'dawn_redwood':1, 'columnar_deciduous':1,
    'weeping_willow':6
}


def atlas():
    lib=prepare_basis(download=False)
    filename=lib/'grove.astc'
    code=filename.with_suffix('.astc.json')
    if (not filename.exists() or not code.exists() or
        filename.stat().st_size!=122950872 or filename.stat().st_mtime<tool.stat().st_mtime):
        subprocess.run(['node',tool,cache/geometry,filename,lib],check=True)
    return filename.read_bytes(),json.loads(code.read_text())


def models(m,codes):
    parts=defaultdict(list)
    for j,part,mat in m.parts():
        label=m.doc['nodes'][j]['name']
        if label.endswith('impostor_source'):
            continue
        item=mat['pbrMetallicRoughness']
        texture=m.doc['textures'][item['baseColorTexture']['index']]
        group,layer=codes[texture['extensions']['KHR_texture_basisu']['source']]
        assert group<6 and layer<256
        family=label.rsplit('_',2)[0]
        tint=pigments.get(family,0)
        flags=group
        # A clipped hedge is a solid canopy covered in cutout leaves.
        # Both surfaces use kind 8, leaving bit 3 for the alpha mask.
        if family=='hedge':
            flags+=128
        if mat.get('alphaMode')=='MASK':
            flags+=8+tint*16
        elif label.startswith(('canary_island_date_palm_','date_palm_')):
            flags+=16 # raised leaf scars and rings on the date palms
        elif family in ('coast_live_oak','valley_oak'):
            flags+=32 # rough, ridged bark
        elif family in ('eucalyptus','ironbark'):
            flags+=48 # strip bark and long, narrow leaves
        elif family in ('deodar_cedar','coast_redwood','pine','stone_pine','canary_pine'):
            flags+=64 # deeply fluted vertical bark
        b,ix=m.arrays(part)
        if family in ('coast_live_oak','valley_oak') and label.endswith('_near') and not flags&8:
            b=oak_bark.refine(b)
        v=np.zeros(len(b['POSITION']),V)
        v['p']=b['POSITION']
        v['uv']=b['TEXCOORD_0']
        v['n'][:,:3]=np.rint(b['NORMAL'].clip(-1,1)*126)
        v['n'][:,3]=np.uint8(flags).view(np.int8)
        v['c'][:,:3]=gamma(b['COLOR_0'][:,:3]) if 'COLOR_0' in b else 255
        v['c'][:,3]=layer
        assert np.isfinite(v['p']).all() and np.isfinite(v['uv']).all()
        parts[label].append((v,ix))
    entries=[]
    for k in parts:
        if not k.endswith('_near'):
            continue
        key=k[:-5]
        meshes=[]
        radius=height=0.
        for which in ('_near','_mid'):
            offset=0
            vs=[]
            index=[]
            for v,ix in parts[key+which]:
                vs.append(v)
                index.append(ix.astype('u4')+offset)
                offset+=len(v)
            assert 0<offset<65536
            points=np.concatenate(vs)
            it=np.concatenate(index).astype('<u2')
            meshes.append((points,it))
            p=points['p']
            height=max(height,float(p[:,1].max()))
            radius=max(radius,float(np.sqrt(p[:,0]**2+p[:,2]**2).max()))
        entries.append((key,height,radius,meshes))
    entries.extend(date_palms.palms(entries))
    entries.extend(quad_nursery.variants(entries))
    return entries


def locations(keys,bounds,models):
    # One transform per specimen, common to both levels of detail and both
    # shadow maps. The CSV uses a right-handed, Y-up glTF yaw.
    with (cache/instances).open() as f:
        header=next(f).strip()
        assert header=='prototype,x,y,z,yaw_rad,scale_xz,scale_y,tint'
        rows=[line.strip().split(',') for line in f]
    tags=np.array([keys[r[0]] for r in rows])
    X,Y,Z,R,W,H,T=np.array([r[1:] for r in rows],np.float64).T
    x,z=streets(X,Z)
    y=Y+datum
    xmin,zmin,xmax,zmax=bounds
    # 125 zero-scale records have no volume. Exclude before transforming
    # normals or computing crown extents.
    keep=(x>=xmin)&(z>=zmin)&(x<xmax)&(z<zmax)&(W>0)&(H>0)
    keep &= belongs(x,z)
    y+=offset(x,z)
    yale.planting(x,y,z,keep)
    # The survey puts the roots of a mature oak in the pullout.
    # Place the tree on the inside edge of the bay, under the crown
    # visible in the county orthophoto. The trunk position is estimated.
    oval=(x+1676.89)**2+(z-628.12)**2<.13
    x[oval],z[oval],y[oval]=-1681.076,616.531,3.941
    # Move a valley oak off the right-angle bend at Galvez and El
    # Camino. The 2025 county aerial shows a mixed canopy on the lawn
    # beside the bend. Both root locations and their grades are estimates.
    bend=(x+529.18)**2+(z-702.19)**2<.017
    x[bend],z[bend],y[bend]=-534.56,702.44,.063
    live=(x+537.78)**2+(z-701.61)**2<.017
    x[live],z[live],y[live]=-538.5,701.62,.065
    lane=z-46.817+.423*(x+470.195)
    k=np.clip((x+599.)/29.,0.,1.)*np.clip((40.-np.abs(lane))/18.,0.,1.)
    k*=x< -535.99
    y=y*(1.-k)+.085*k
    south.transplant(x,y,z,W)
    courtyard.plant(x,y,z,W)
    memorial_court.roses(x,y,z,tags,keys)
    frost.landscape(x,y,z,keep)
    understory=np.isin(tags,[i for name,i in keys.items() if name.startswith(('bunchgrass_','shrub_'))])
    cantor.planting(x,z,keep,understory)
    anderson.planting(x,z,keep)
    coda.planting(x,y,z,keep)
    north_service.planting(x,y,z,keep)
    huang.planting(x,y,z,keep)
    palm_drive.plant_beds(x,z,tags,keys,models,keep,W,H)
    date_palms.plant(keys,models,x,z,tags,keep,W,H)
    heading=np.arctan2(S,E)-R
    # Record cos/sin scaled to the width of each crown.
    plant=np.column_stack([x,y,z,H,np.cos(heading)*W,np.sin(heading)*W,T,tags]).astype('<f4')
    plant=rodin.planting(plant[keep],keys)
    plant=bing_garden.courtyard(plant,keys,models,bounds)
    plant=green_library.planting(plant,keys,models,bounds)
    plant=quad_planting.islands(plant,keys,models,bounds)
    plant=quad_palms.approaches(plant,keys,models,bounds)
    plant=shriram_garden.planting(plant,keys,models,bounds)
    plant=spilker_plaza.planting(plant,keys,models,bounds)
    plant=varian_court.planting(plant,keys)
    plant=sequoia.planting(plant,keys,models)
    plant=lomita.planting(plant,keys)
    hewlett.planting(plant)
    packard.planting(plant)
    assert np.isfinite(plant).all() and np.all(plant[:,3]>0)
    cells=np.floor(plant[:,0]/pitch).astype('i4')*2048+np.floor(plant[:,2]/pitch).astype('i4')
    order=np.lexsort((plant[:,7],cells))
    return plant[order]


def generate(dest,bounds):
    for row in inputs():
        path=row['file']
        if path in (geometry,instances) and not correct(cache/path,row['sha256']):
            raise OSError('Missing or mismatched plant data '+path)
    started=time.time()
    images,codes=atlas()
    samples=models(Model(geometry),codes)
    plant=locations({v[0]:i for i,v in enumerate(samples)},bounds,samples)
    hoover.shape_crowns(samples,plant)
    memorial_room.train_garden(samples,plant)
    quad_planting.train_crowns(samples,plant)
    dest.parent.mkdir(parents=True,exist_ok=True)
    tmp=dest.with_suffix('.partial')
    with tmp.open('wb') as out:
        out.write(struct.pack('<8sIII',b'GROVE001',len(samples),len(plant),len(images)))
        out.write(images)
        for label,height,radius,levels in samples:
            out.write(struct.pack('<ff',height,radius))
            for vertices,indices in levels:
                out.write(struct.pack('<II',len(vertices),indices.size))
                out.write(vertices.tobytes())
                out.write(indices.tobytes())
        out.write(plant.tobytes())
    tmp.replace(dest)
    print(len(plant),'plants',len(samples),'pairs of meshes',round(dest.stat().st_size/1e6,1),'MB',round(time.time()-started,1),'s')


if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('--rectangle',nargs=4,type=int,default=[-3780,-1170,-200,2860])
    parser.add_argument('--dest',type=Path,default=work/'build/ready')
    args=parser.parse_args()
    generate(args.dest/'grove.bin',args.rectangle)
