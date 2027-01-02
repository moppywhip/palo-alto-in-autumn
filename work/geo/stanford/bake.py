"""Bake the Stanford public exterior survey for the Mac renderer.

A single, shared transformation is used for surfaces, hit testing and trees.
Triangles stay intact at cell boundaries. Sorting uses the centroid and the
runtime culls against the full extents, including corners on the next block.
"""
import argparse
import hashlib
import io
import json
import underlay
import os
import struct
import time
from collections import defaultdict, Counter
from pathlib import Path

import numpy as np
from PIL import Image

from gltf import Model, turn, origin, rotation, streets
from source import inputs, cache, correct, work
import memorial
import memorial_court
import court_portal
import quad_walk
import quad_gateway
import quad_gardens
import quad_lamps
import quad_aisles
import quad_openings
import quad_bays
import quad_cloisters
import quad_eaves
import quad_fittings
import quad_clock
import quad_benches
import burghers
import memorial_room
import memorial_arch
import memorial_loft
import memorial_pews
import memorial_roof
import memorial_art
import memorial_chancel
import memorial_organ
import memorial_wings
import gridiron
import bowl
import courtyard
import flomo
import cantor
import anderson
import coda
import north_service
import huang
import shriram
import spilker
import varian
import sequoia
import lomita
import hewlett
import hewlett_hall
import packard
import green_library
import old_union
import museum_way
import palm_signs
import hoover
import hoover_portal
import hoover_lobby
import hoover_exhibits
import belfry
import bing
import bing_lobby
import bing_bowl
import bing_garden
import bing_shell
import bing_piano
import bing_foyer
import bing_prints
import bing_cafe
import rodin
import cantor_wing
import frost
import soundcheck
import south
from oval import Oval
import boundary

# Preserve the measured climb across the Oval to the gallery of the Quad.
# The gate at Palm Drive is at about 20.8 m NAVD88. Stanford's local zero
# is 27.4607 m. Existing Palo Alto pavements are 0–25 cm above city zero.
datum = 6.80
pitch = 52
V = np.dtype([('p','<3f4'),('uv','<2f4'),('c','4u1'),('n','4i1')])
assert V.itemsize == 28
u32 = np.dtype('<u4')


def convert(raw):
    points = np.einsum('ij,jk->ik',raw,turn)+origin
    points[:,1] += datum
    return points


def gamma(linear):
    return np.uint8(np.rint(np.clip(linear,0.,1.)**(1/2.2)*255))


def finish(name, material, category):
    """Surface code in the game's deferred lighting pass."""
    pbr = material.get('pbrMetallicRoughness',{})
    # The textured centre of Galvez uses the same asphalt as Campus
    # Drive. Without this slot, only its narrow outer edges count as
    # road in the guide's campus map and it will follow a traffic lane.
    if name in ('ground_ddfad42e','ground_c61548b2','ground_268dde80','ground_1e9f5329','ground_24d9db6a'):
        return 2
    # Surveyed waterline of the White Memorial Fountain. Keep the
    # fabricator's facets in the two meshes of the bronze sculpture.
    if name in ('ground_1f4915e7','fountain pool'):
        return 178
    if name in ('ground_cf7f8282','ground_350bc592','fountain bronze'):
        return 180
    if name in ('ground_eb1b81ca','frost riser'):
        return 46
    if any(a in name for a in ('stained','art_glass','lamp_glass')):
        return 22
    if 'glass' in name or 'glazing' in name or 'pane_blue' in name:
        return 16
    if name=='piano lacquer':
        return 182
    if 'grass' in name or 'lawn' in name or 'turf' in name:
        return 4
    if any(a in name for a in ('leaf','foliage','flower','palm_frond')):
        return 25
    if 'bark' in name:
        return 10
    if any(a in name for a in ('metal','steel','iron','bronze','copper')) or pbr.get('metallicFactor',0)>.46:
        return 17
    if any(a in name for a in ('sandstone','stone','granite','masonry','mortar')):
        return 14
    if any(a in name for a in ('clay','barrel','roof_tile','terracotta')):
        return 8
    if any(a in name for a in ('wood','timber','beam','oak_')):
        return 12
    if 'brick' in name:
        return 5
    if 'earth' in name:
        return 44
    if 'asphalt' in name or 'road' in name:
        return 2
    return 3 if category=='ground' else 1


class Library:
    """Coalesce reused maps, including between buildings with different tints."""
    def __init__(self):
        self.pictures = {}
        self.planes = [[], [], [], []]
        self.lines = {}
        self.codes = Counter()

    def layer(self, model, texture, normal=False):
        if texture is None:
            return -1
        index = texture['index']
        item = model.doc['textures'][index]
        view = model.doc['images'][item['source']]['bufferView']
        return self.image(model.view(view),normal)

    def image(self,encoded,normal=False):
        digest = hashlib.sha256(encoded).digest()
        if digest in self.pictures:
            return self.pictures[digest]
        picture = Image.open(io.BytesIO(encoded))
        w,h = picture.size
        bank = 0 if max(w,h)<=320 else 1 if max(w,h)<=700 else 2 if max(w,h)<=1300 else 3
        if normal:
            bank = min(bank,2)
        index = len(self.planes[bank])
        assert index < 2048
        code = bank*2048+index
        self.pictures[digest] = code
        # Only image bytes need to outlive the memory map for this model.
        self.planes[bank].append(bytes(encoded))
        return code

    def add(self,model,mat,category):
        name = mat.get('name','').lower()
        pbr = mat.get('pbrMetallicRoughness',{})
        diffuse = self.image(mat['sheet']) if 'sheet' in mat else self.layer(model,pbr.get('baseColorTexture'))
        tangent = self.image(mat['relief'],True) if 'relief' in mat else self.layer(model,mat.get('normalTexture'),True)
        kind = finish(name,mat,category)
        threshold = mat.get('alphaCutoff',.5) if mat.get('alphaMode')=='MASK' else 0.
        rough = pbr.get('roughnessFactor',.85)
        amount = mat.get('normalTexture',{}).get('scale',1.)
        inlay = 0
        if name in ('sol_church_art', 'sol_church_sculpture'):
            # Keep the little doors and relief normals in the source UV chart.
            # Layer 0 in the fourth slot is reserved for ordinary surfaces.
            if not hasattr(self,'memorial'):
                art = work/'assets/stanford/Highsmith-25336.jpg'
                if not correct(art,'818e7699d049092dfdab145b2c2e6478c7bb826b8175097d9cf270041c8273db'):
                    raise OSError('Missing memorial church mosaic')
                self.memorial = 3*2048+len(self.planes[3])
                self.planes[3].append(art.read_bytes())
            inlay = self.memorial
            amount *= .54
        surface = 0
        if category=='ground':
            surface = 1 if model and 'terrain' in model.name else 2
        if name in ('stadium stair','frost_lawn','frost riser','ground_277b3c05','ground_69afc8ba','ground_789ba5b1','ground_1b29214d'):
            # Foot contacts can straddle two narrow treads of a stair
            # or the bevel on a fountain landing.
            inlay=-3
        if name in ('rodin tread','hoover landing'):
            inlay=-3
        if name=='hoover walk':
            inlay=-16
        if name=='perforated table':
            inlay=-15
        if name=='carved travertine':
            inlay=-17
        if name.startswith('belfry ') and name!='belfry floor':
            inlay=-18
        if name=='clear glazing':
            inlay=-19
        if name=='bell bronze':
            inlay=-20
        if name in ('porphyry','veined stone'):
            inlay=-21
        if name=='hoover marble':
            inlay=-22
        if name=='weathered paint':
            inlay=-26
        if name=='museum plaster':
            inlay=-25
        if name=='tactile tile':
            inlay=-24
        if name in memorial_room.finishes:
            inlay=memorial_room.finishes[name]
        if name=='sol_church_step_tread':
            inlay=-3
            surface=2
        if name in bing.finishes:
            inlay=bing.finishes[name]
        if name=='hoover carpet':
            inlay=-23
        if name in ('gallery metal','gallery print','gallery lamp_glass','gallery carving','yucca leaf'):
            inlay=-18
        if name in ('rodin limestone','dressed travertine'):
            inlay=-14
        if name=='rodin bronze frame':
            inlay=-13
        if name=='court bronze':
            kind=181
        if name in ('rodin bronze relief','court bronze'):
            # Index the high-resolution surface as compact vertical
            # sections for collision and third-person camera sweeps.
            inlay=-12
        if name=='mosaic transom':
            inlay=-10
        if name=='salviati smalti':
            inlay=-11
        if name=='stadium floodlight':
            inlay=-4
        if name in ('garden walkway','cantor granite landing','timber landing','frost landing','frost hardwood','frost apron grass'):
            inlay=-7
        if name=='stage lens':
            inlay=-8
        if name=='stage velvet':
            inlay=-9
        if name=='compacted earth':
            inlay=-6
        if name=='stadium_turf':
            # The white field markings and cut grass are a single mosaic.
            inlay=-5
        if name=='ground_a76e1f4d':
            # The foot and cycle path at the gate uses a dark seal coat.
            inlay=-1
        if name=='ground_ddfad42e':
            inlay=-2
        entry = struct.pack('<4i4f',diffuse,tangent,kind,inlay,rough,amount,threshold,surface)
        if entry not in self.lines:
            self.lines[entry] = len(self.lines)
            self.codes[kind] += 1
        return self.lines[entry]

    def emit(self,f):
        f.write(struct.pack('<5I',len(self.lines),*map(len,self.planes)))
        for line in self.lines:
            f.write(line)
        for bank in self.planes:
            for data in bank:
                f.write(struct.pack('<I',len(data)))
                f.write(data)

class District:
    def __init__(self,rectangle):
        self.library = Library()
        self.bounds = rectangle
        self.cells = defaultdict(list)
        self.triangles = Counter()
        self.files = []
        self.large = []
        self.hmax = []
        self.oval = Oval()
        self.museum = museum_way.MuseumWay()
        self.quad = self.in_bounds(*quad_gardens.anchor[::2])
        self.court = self.in_bounds(*memorial_court.city([0.,memorial_court.crossing]))
        self.service = self.in_bounds(*north_service.centre)
        self.huang = self.in_bounds(*huang.centre)
        self.shriram = self.in_bounds(*shriram.centre)
        self.spilker = self.in_bounds(*spilker.centre)
        self.varian = self.in_bounds(*varian.centre)
        self.sequoia = self.in_bounds(*sequoia.centre)
        self.lomita = self.in_bounds(*lomita.centre)
        self.hewlett = self.in_bounds(*hewlett.centre)
        self.packard = self.in_bounds(*packard.centre)

    def in_bounds(self,x,z):
        xmin,zmin,xmax,zmax = self.bounds
        return (x>=xmin)&(z>=zmin)&(x<xmax)&(z<zmax)

    def place(self,name,row):
        if name.startswith('buildings/'):
            x,_,z = row['center']
            if not self.in_bounds(*streets(x,z)) or not boundary.belongs(*streets(x,z)):
                return
        path = cache / name
        if not correct(path,row['sha256']):
            raise OSError('Missing or mismatched model '+name)
        self.files.append(name)
        if self.sequoia and name==sequoia.hall:
            # The survey wraps the sloping approach and rotunda into a
            # blank corner. The rebuilt wings include the recessed doors.
            return
        source = Model(name)
        category = name.split('/')[0]
        square=[]
        for ni,part,material in source.parts():
            a,ix = source.arrays(part)
            if not len(ix):
                continue
            coords = convert(a['POSITION'])
            if name=='ground/ground-bundle-png.glb':
                ix=old_union.retain_pool(material.get('name'),coords,ix)
                if not len(ix):
                    continue
            if self.packard and name==packard.hall:
                ix,material=packard.survey(material,coords,ix)
                if not len(ix):
                    continue
            if name==old_union.building:
                ix,material=old_union.survey(material,coords,ix)
                if not len(ix):
                    continue
            if name==court_portal.hall:
                ix=court_portal.retain(material.get('name',''),coords,ix)
                ix=quad_gateway.retain(material.get('name',''),coords,ix)
                if not len(ix):
                    continue
            if name==memorial.hall:
                ix=memorial.entrance(material.get('name'),coords,ix)
            if name==bing.hall:
                ix=bing.retain(material.get('name'),coords,ix)
                if not len(ix):
                    continue
                if material.get('name')=='bing_lobby_reflected_glass':
                    material={'name':'clear glazing'}
            if name==hoover.hall:
                ix=hoover.entry(material.get('name',''),coords,ix)
                if not len(ix):
                    continue
            fieldstone=False
            if name==frost.hall:
                key=material.get('name')
                if key=='frost_frost_stage_wall':
                    material=frost.rock()
                    fieldstone=True
                if key=='hoover_stage_deck':
                    show=soundcheck.rig()
                    self.overlay(None,frost.foundation(soundcheck.floor_shade(show)),'ground','Frost stage')
                    self.overlay(None,frost.walls(),'buildings','Frost shell')
                    self.overlay(None,soundcheck.fixtures(show),'buildings','Frost rig')
                ix=frost.retain(key,coords,ix)
                if not len(ix):
                    continue
            if name==anderson.hall:
                ix=anderson.retain(material.get('name',''),coords,ix)
                if not len(ix):
                    continue
            if name==coda.hall:
                ix=coda.retain(material.get('name',''),coords,ix)
                if not len(ix):
                    continue
            if name==cantor.hall:
                ix=cantor.retain(material.get('name'),coords,ix)
                ix=cantor_wing.retain(material.get('name'),coords,ix)
                if not len(ix):
                    continue
            if name==cantor.hall and material.get('name')=='cantor_legacy_forecourt':
                # The court meets the curb. This also drops the 16
                # overlapping copies of the treads, which flicker at a
                # slightly different pitch from the dressed granite.
                self.overlay(None,cantor.plaza(),'ground','Cantor court')
                continue
            if name==flomo.hall:
                ix=flomo.portals(material.get('name'),coords,ix)
            if category=='ground':
                frost.apron(coords)
                if name=='ground/sol-land-oval-terrain-00.glb':
                    rodin.subgrade(coords)
            if name=='ground/sol-land-memorial-court-terrain-00.glb':
                memorial.undercourt(coords)
                quad_aisles.subgrade(coords)
            if name=='buildings/r18564360-stanford-stadium.glb':
                item=material.get('name')
                opening=south.opening(item,coords,ix)
                if opening is not None:
                    ix=ix[~opening]
                if item=='stadium_cardinal_seat':
                    self.overlay(None,bowl.seats(coords,ix),'buildings','seating')
                    continue
                if item=='riser':
                    self.overlay(None,bowl.ribbon(coords,ix),'buildings','fascia')
                if item=='lamp':
                    self.overlay(None,bowl.lamps(coords,ix),'buildings','floodlights')
                    continue
            mid = coords[ix].mean(axis=1)
            pick = self.in_bounds(mid[:,0],mid[:,2])
            if name=='buildings/w232805686-stanford-bookstore.glb':
                # Retain the seven stone arches and the rear loading wall.
                # Rebuild the White Plaza glazing in the shop pass with
                # actual transparent panels and a pair of working entrances.
                if material['name'] in ('bookstore_frame','bookstore_vision_glazing',
                                        'bookstore_glazing_header','bookstore_glazing_sky_reflection',
                                        'bookstore_glazing_plaza_reflection','bookstore_satin_metal'):
                    dist = (mid[:,0]+2066.196)**2+(mid[:,2]-933.353)**2
                    keep = (dist>16.1**2)|(mid[:,1]>14.28)
                    # Retain both of the handrails along the entry steps.
                    normal = -.39783*(mid[:,0]+2066.196)-.91745*(mid[:,2]-933.353)
                    keep |= np.abs(normal)>.27
                    ix = ix[keep]
                    mid = mid[keep]
            if category=='ground':
                if ni==982 and material.get('name')=='ground_268dde80':
                    # The event lots carry a second, elevated polygon
                    # 45 mm over the fine survey. It spans the tree wells.
                    # Retain the grey access roads which use the same slot.
                    tint=a['COLOR_0'][ix[:,0]]
                    pick &= tint[:,0]-tint[:,2]<.07
                if (ni,material.get('name')) in ((69,'ground_5b066a23'),(1450,'ground_321f98b8')):
                    # The finer grade preserves the gaps at individual
                    # trunks and the curved dirt lanes behind the stadium.
                    material={'name':'compacted earth','pbrMetallicRoughness':{
                        'baseColorFactor':[.435,.372,.265,1.], 'roughnessFactor':.94}}
                if ni in (306,307) and material.get('name')=='ground_e112303d':
                    pick &= gridiron.other_ground(ni,mid)
                if ni in (1717,1718) and material.get('name')=='ground_1ca03ecf':
                    # Only the apron running alongside the locker room.
                    u,y,r=south.relative(mid).T
                    pick &= ~((u>24.)&(u<48.)&(r>105.)&(r<149.)&(y<-8.))
                # Thirteen static water arcs are replaced by the live
                # jets. Otherwise they also block walkers and cast shadows.
                if material.get('name')=='ground_fe55743a':
                    continue
                if ni==1516 and material.get('name')=='ground_23cfc1da':
                    # Replace just the old paint along the inner curb.
                    pick &= a['COLOR_0'][ix[:,0],0]<.69
                ix = ix[pick]
                mid = mid[pick]
            if not len(ix):
                continue
            # The open-air terrace belongs to the residence mesh.
            # It covers a cutout in the terrain. Allow entry from both
            # paths, keeping the glazed dining hall walls solid.
            if name==flomo.hall and material['name']=='flomo_setts':
                self.overlay(None,flomo.terrace(coords,ix),'buildings','dining terrace')
                self.overlay(None,flomo.access(),'ground','terrace walk')
                self.overlay(None,flomo.stair(),'ground','garden stair')
                self.overlay(None,flomo.vestibule(),'buildings','terrace foyer')
            patio=(name==flomo.hall
                   and material.get('name') in ('paving','flomo_setts','earth'))
            codes = self.library.add(source,material,'ground' if patio else category)
            assert codes < 16384
            v = np.zeros(len(coords),V)
            v['p']=coords
            if 'TEXCOORD_0' in a:
                v['uv']=a['TEXCOORD_0']
            base = material.get('pbrMetallicRoughness',{}).get('baseColorFactor',[1,1,1,1])[:3]
            if 'COLOR_0' in a:
                base = np.multiply(base,a['COLOR_0'][:,:3])
            v['c'][:,:3] = gamma(base)
            if name in (bing.hall,packard.hall) and material.get('name')=='clear glazing':
                v['c'][:,:3]=(54,255,0)
            v['c'][:,3] = codes%256
            normal = np.einsum('ij,jk->ik',a['NORMAL'],rotation)
            if fieldstone:
                u,h,vv=frost.local(coords).T
                side=np.abs(np.einsum('ij,j->i',normal,frost.axis[0]))>.63
                v['uv'][:,0]=np.where(side,vv,u)/5.916
                v['uv'][:,1]=-h/5.916
            v['n'][:,:3] = np.rint(normal.clip(-1,1)*126)
            v['n'][:,3] = codes//256-64
            if self.huang and name==huang.hall:
                v,ix=huang.passage(material.get('name',''),v,ix)
            if self.shriram and name in (shriram.hall,shriram.yang):
                v,ix=shriram.arcade(name,material.get('name',''),v,ix)
                mid=v['p'][ix].mean(axis=1)
            if self.spilker and name==spilker.hall:
                v,ix=spilker.gallery(material.get('name',''),v,ix)
                mid=v['p'][ix].mean(axis=1)
            if self.varian and name in (varian.lab,varian.physics):
                varian.gallery(name,v)
                mid=v['p'][ix].mean(axis=1)
            if self.hewlett and name==hewlett.hall:
                v,ix=hewlett_hall.refit(material.get('name',''),v,ix)
                if not len(ix):
                    continue
                mid=v['p'][ix].mean(axis=1)
            if name==court_portal.hall:
                v,ix=quad_openings.retain(material.get('name',''),v,ix)
                if not len(ix):
                    continue
                v,ix=quad_gateway.stones(material.get('name',''),v,ix,self.library)
                mid=v['p'][ix].mean(axis=1)
            if name==court_portal.hall and material.get('name')=='quad_walk_tiles':
                v,ix=court_portal.clear_walk(v,ix)
                arcade=quad_walk.inner(v['p'][ix])
                if arcade.any():
                    self.overlay(None,quad_walk.floor(v['p'][ix[arcade]]),'ground','Inner Quad galleries')
                    ix=ix[~arcade]
                    if not len(ix):
                        continue
                mid=v['p'][ix].mean(axis=1)
            if name in green_library.halls:
                v,ix=green_library.retain(name,material.get('name'),v,ix)
                if not len(ix):
                    continue
                mid=v['p'][ix].mean(axis=1)
            if name==old_union.hall:
                v,ix=old_union.retain(material.get('name'),v,ix,self.library)
                if not len(ix):
                    continue
                mid=v['p'][ix].mean(axis=1)
            if name==hoover.hall and material.get('name') in ('hoover_steps','hoover_trim'):
                treads=hoover.steps(material['name'],coords)
                step=self.library.add(source,{**material,'name':'hoover landing'},'ground')
                v['c'][treads,3]=step%256
                v['n'][treads,3]=step//256-64
            if name==cantor.hall and material.get('name')=='maus_granite':
                treads=cantor.treads(coords,ix)
                step=self.library.add(source,{**material,'name':'cantor granite landing'},'ground')
                v['c'][treads,3]=step%256
                v['n'][treads,3]=step//256-64
            if name==flomo.hall and material.get('name')=='flomo_rib':
                treads=flomo.treads(coords,ix)
                step=self.library.add(source,{**material,'name':'garden walkway'},'ground')
                v['c'][treads,3]=step%256
                v['n'][treads,3]=step//256-64
            if name=='buildings/r18564360-stanford-stadium.glb' and material.get('name')=='concrete':
                # All eight apron pieces meet the pitch and four tunnel
                # mouths. The planner samples these with no prior height.
                apron=ix[np.max(coords[ix,1],axis=1)<-10.27]
                assert len(apron)==16 and np.max(np.abs(coords[apron,1]+10.288))<.001
                hard=self.library.add(source,material,'ground')
                v['c'][apron,3]=hard%256
                v['n'][apron,3]=hard//256-64
            assert np.isfinite(v['p']).all() and np.isfinite(v['uv']).all(), name
            if category=='ground':
                v,ix=boundary.cut(v,ix,material.get('name',''))
                if self.service and (name=='ground/terrain.glb' or
                        (name=='ground/ground-bundle-png.glb' and ni in (0,9,1007,1467))):
                    if name=='ground/ground-bundle-png.glb' and ni==0:
                        north_service.crossings(v)
                    v,ix=north_service.excavate(v,ix)
                if self.huang and (name=='ground/terrain.glb' or
                        (name=='ground/ground-bundle-png.glb' and ni in (0,113,1007,1604))):
                    v,ix=huang.excavate(v,ix)
                if self.shriram:
                    if name=='ground/terrain.glb' or (name=='ground/ground-bundle-png.glb' and ni in shriram.applies):
                        v,ix=shriram.excavate(v,ix)
                    if name==shriram.props or (name=='ground/ground-bundle-png.glb' and ni in (1104,1603)):
                        shriram.planter(v)
                if self.spilker:
                    if name==spilker.props:
                        spilker.lighting(v)
                    if name==spilker.props or (name=='ground/ground-bundle-png.glb' and ni in (1007,1600,1603,1604)):
                        spilker.widen(v)
                    if name=='ground/terrain.glb' or (name=='ground/ground-bundle-png.glb' and ni in (0,1007,1603,1604)):
                        v,ix=spilker.excavate(v,ix)
                if self.varian and (name=='ground/terrain.glb' or
                        (name=='ground/ground-bundle-png.glb' and ni in (0,9,1007,1530))):
                    v,ix=varian.excavate(v,ix)
                if self.sequoia and (name in ('ground/terrain.glb','ground/sol-land-memorial-court-terrain-00.glb') or
                        (name=='ground/ground-bundle-png.glb' and ni in (0,150,161,1007))):
                    v,ix=sequoia.excavate(v,ix)
                if self.lomita and (name in lomita.terrain or
                        (name=='ground/ground-bundle-png.glb' and ni in lomita.layers)):
                    v,ix=lomita.excavate(v,ix)
                if self.hewlett and (name=='ground/terrain.glb' or
                        (name=='ground/ground-bundle-png.glb' and ni in (0,300,301,302,303,1007,1433))):
                    v,ix=hewlett.excavate(v,ix,curbs=name=='ground/ground-bundle-png.glb' and ni in (0,1433))
                if self.packard and (name=='ground/terrain.glb' or
                        (name=='ground/ground-bundle-png.glb' and ni in (0,294,300,301,1007))):
                    v,ix=packard.excavate(v,ix)
                if 'terrain' in name or ni in (226,228):
                    v,ix=bing.excavate(v,ix)
                if name=='ground/sol-land-stadium-terrain-00.glb' or (ni==306 and material.get('name')=='ground_e112303d'):
                    v,ix=south.exposed(v,ix,material['name'])
                if 'terrain' in name or (ni==3 and material.get('name')=='ground_a76e1f4d'):
                    hoover.soil(v)
                if ni==3 and material.get('name')=='ground_a76e1f4d':
                    ix=hoover.paths(v,ix)
                boundary.palm_approach(v,material.get('name',''))
                if material.get('name')=='compacted earth':
                    # Thin the edge of the original asphalt layer so the
                    # dry ground meets the verge without an exposed slab.
                    v['p'][:,1]-=.019
                boundary.galvez_approach(v,material.get('name',''))
                if not len(ix):
                    continue
                if name=='ground/ground-bundle-png.glb':
                    if ni in (999,1007) and material.get('name')=='ground_3abfe81c':
                        if self.quad:
                            ix=quad_aisles.retain(ni,v,ix)
                        else:
                            quad_walk.approach(ni,v)
                    if self.quad:
                        if ni in (272,273,274,275) and material.get('name')=='ground_6f3fddde':
                            square.append(v['p'][ix])
                            continue
                        ix=quad_gardens.remove(ni,material.get('name',''),v['p'],ix)
                    ix=anderson.ground(ni,material.get('name',''),v,ix)
                    ix=rodin.ground(ni,material.get('name',''),v,ix)
                    if self.court:
                        v,ix=memorial_court.excavate(ni,v,ix)
                    ix=self.museum.collect(ni,material.get('name',''),v,ix,source,material)
                ix=self.oval.open_lanes(material.get('name',''),ni,v,ix)
                if not len(ix):
                    continue
                mid=v['p'][ix].mean(axis=1)
                self.oval.collect(ni,v,ix,material.get('name',''))
                if self.spilker and name==spilker.props:
                    # A lamp shade above the plaza is not a walking surface.
                    x,y,z=coda.local(mid).T
                    shades=ix[(x> -190.)&(x< -130.)&(z>190.)&(z<214.)&(y>5.1)]
                    code=self.library.add(source,material,'buildings')
                    v['c'][shades,3]=code%256
                    v['n'][shades,3]=code//256-64
                if self.spilker and name=='ground/ground-bundle-png.glb' and ni in (1007,1600):
                    stair=ix[spilker.stairs(mid)]
                    if len(stair):
                        code=self.library.add(source,{**material,'name':'garden walkway'},category)
                        v['c'][stair,3]=code%256
                        v['n'][stair,3]=code//256-64
                if self.lomita and name=='ground/ground-bundle-png.glb' and ni in (9,419,1526):
                    pad=ix[lomita.pedestrian(ni,mid)]
                    if len(pad):
                        code=self.library.add(source,{**material,'name':'campus pavement'},category)
                        v['c'][pad,3]=code%256
                        v['n'][pad,3]=code//256-64
                if ni in (1040,1648) and material.get('name')=='ground_eb1b81ca':
                    u,h,vv=frost.local(mid).T
                    risers=ix[(abs(u)<36)&(vv>21.)&(vv<110.)]
                    code=self.library.add(source,{**material,'name':'frost riser'},category)
                    v['c'][risers,3]=code%256
                    v['n'][risers,3]=code//256-64
                if ni in (191,444,445,446,447,448) and name=='ground/ground-bundle-png.glb':
                    # The bridge beams and railings are solid, but are
                    # not floors. Isolate the garden chart from other
                    # courts sharing the same material in the atlas.
                    local=np.abs(mid[:,[0,2]]-courtyard.origin[[0,2]])
                    hits=ix[(local[:,0]<27)&(local[:,1]<23)]
                    if len(hits):
                        if ni==448:
                            code=self.library.add(source,{**material,'name':'garden walkway'},'ground')
                        else:
                            code=self.library.add(source,material,'buildings')
                        v['c'][hits,3]=code%256
                        v['n'][hits,3]=code//256-64
                if ni in (1510,1514) and material.get('name')=='ground_e112303d':
                    # The Oval road and its light concrete walks share
                    # a material slot. Keep the asphalt out of the path
                    # network wherever a sidewalk is available.
                    dark=v['c'][:,0]<132
                    asphalt=self.library.add(source,{'name':'oval_asphalt'},category)
                    v['c'][dark,3]=asphalt%256
                    v['n'][dark,3]=asphalt//256-64
            elif category=='buildings' and v['p'][:,0].max()>boundary.west_limit:
                # A building placed on a slope moves rigidly with its foundation.
                v['p'][:,1]+=boundary.offset(*streets(x,z))
            self.triangles[category]+=len(ix)
            self.partition(v,ix,mid)
        if square:
            assert len(square)==4
            self.overlay(None,quad_gardens.paving(square),'ground','Inner Quad paving')
            self.overlay(None,quad_gardens.walls(),'ground','Inner Quad beds')
            self.overlay(None,quad_gardens.fingado(),'ground','Fingado bench')
            self.overlay(None,quad_lamps.courtyard(),'buildings','Quad lighting')
            self.overlay(None,quad_aisles.pavement(),'ground','Quad side streets')
        if name==court_portal.hall and self.in_bounds(*court_portal.datum[::2]):
            self.overlay(None,court_portal.passage(),'buildings','Main Quad portal')
            self.overlay(None,quad_gateway.passage(),'buildings','West gate')
            self.overlay(None,quad_bays.arcades(),'buildings','Outer Quad arcades')
            self.overlay(None,quad_cloisters.ground(),'ground','Outer Quad walks')
            self.overlay(None,quad_cloisters.structure(),'buildings','Outer Quad crossings')
            self.overlay(None,quad_eaves.complete(),'buildings','Palm walk tile eaves')
            self.overlay(None,quad_clock.gateway(),'buildings','Lasuen gate clock')
            self.overlay(None,quad_fittings.street(),'buildings','Quad gateposts and lamps')
            self.overlay(None,quad_benches.furniture(),'buildings','Palm walk benches')
            self.overlay(None,quad_gateway.doorsteps(),'ground','West gate beds')
        if name==bing.hall:
            self.overlay(None,bing_lobby.floors(),'ground','Bing foyer')
            self.overlay(None,bing_lobby.foyer(),'buildings','Bing curtain wall')
            self.overlay(None,bing_garden.gardens(),'buildings','Bing light wells')
            room=bing_bowl.Room()
            prints=bing_prints.prints(room.house.rows)
            self.overlay(None,bing_cafe.setting(prints),'buildings','Bing reception')
            self.overlay(None,bing_foyer.foyer(prints),'buildings','Bing gallery')
            self.overlay(None,bing_foyer.service(prints),'buildings','Bing box office')
            bing_shell.acoustics(room.fittings)
            self.overlay(None,room.ground.finish(),'ground','Bing terraces')
            self.overlay(None,room.hall(),'buildings','Bing auditorium')
            self.overlay(None,bing_piano.concert_grand(),'buildings','Bing concert grand')
        if name==hoover.hall:
            self.overlay(None,hoover.approach(),'ground','Hoover entrance walk')
            self.overlay(None,hoover_portal.front(),'buildings','Hoover entrance')
            self.overlay(None,hoover_lobby.floors(),'ground','Hoover lobby paving')
            self.overlay(None,hoover_lobby.hall(),'buildings','Hoover rotunda')
            self.overlay(None,hoover_exhibits.galleries(),'buildings','Hoover exhibits')
            self.overlay(None,belfry.gallery(),'buildings','Hoover observation deck')
        if name in green_library.halls:
            green_library.install(self,name)
        if name==old_union.hall:
            self.overlay(None,old_union.walk(),'ground','Old Union paths')
            self.overlay(None,old_union.fittings(),'buildings','Old Union and Tresidder')
        if name==anderson.hall:
            self.overlay(None,anderson.walk(),'ground','Anderson paths')
            self.overlay(None,anderson.fittings(),'buildings','Anderson Collection')
        if name==coda.hall:
            coda.install(self)
        if name=='ground/terrain.glb' and self.service:
            north_service.install(self)
        if name=='ground/terrain.glb' and self.huang:
            huang.install(self)
        if name=='ground/terrain.glb' and self.shriram:
            shriram.install(self)
        if name=='ground/terrain.glb' and self.spilker:
            spilker.install(self)
        if name=='ground/terrain.glb' and self.varian:
            varian.install(self)
        if name=='ground/terrain.glb' and self.sequoia:
            sequoia.install(self)
        if name=='ground/terrain.glb' and self.lomita:
            lomita.install(self)
        if name=='ground/terrain.glb' and self.hewlett:
            hewlett.install(self)
        if name=='ground/terrain.glb' and self.packard:
            packard.install(self)
        if name==cantor.hall:
            self.overlay(None,cantor_wing.west(),'buildings','Cantor west wing')
            self.overlay(None,cantor_wing.facets(),'buildings','Cantor octagonal gallery')
            self.overlay(None,cantor.fittings(),'buildings','Cantor forecourt')
        if name==memorial.hall:
            self.overlay(source,memorial.Portico().complete(),'buildings','bronze doors')
            self.overlay(None,memorial_room.floor(),'ground','Memorial Church paving')
            self.overlay(None,memorial_arch.bones(),'buildings','Memorial Church arcades')
            self.overlay(None,memorial_loft.hall(),'buildings','Memorial Church gallery')
            self.overlay(None,memorial_pews.pews(),'buildings','Memorial Church pews')
            self.overlay(None,memorial_roof.ceilings(),'buildings','Memorial Church rafters')
            self.overlay(None,memorial_art.paintings(),'buildings','Memorial Church artwork')
            self.overlay(None,memorial_chancel.chancel(),'buildings','Memorial Church chancel')
            self.overlay(None,memorial_organ.organs(),'buildings','Memorial Church pipework')
            self.overlay(None,memorial_wings.galleries(),'buildings','Memorial Church transepts')

    def overlay(self,model,geometry,category,label):
        for pos,normal,ix,rgb,mat in geometry:
            code=self.library.add(model,mat,category)
            v=np.zeros(len(pos),V)
            v['p']=pos
            if 'uv' in mat:
                v['uv']=mat['uv']
            v['c'][:,:3]=rgb
            v['c'][:,3]=code%256
            v['n'][:,:3]=np.rint(normal.clip(-1,1)*126)
            v['n'][:,3]=code//256-64
            self.triangles[label]+=len(ix)
            self.partition(v,ix,pos[ix].mean(axis=1))

    def partition(self,v,ix,mid):
        tag = np.floor(mid[:,0]/pitch).astype('i4')*2048+np.floor(mid[:,2]/pitch).astype('i4')
        order = np.argsort(tag,kind='stable')
        bins = tag[order]
        splits = np.r_[0,np.flatnonzero(np.diff(bins))+1,len(bins)]
        for begin,end in zip(splits,splits[1:]):
            indexes = ix[order[begin:end]].ravel()
            selected, indices = np.unique(indexes,return_inverse=True)
            self.cells[int(bins[begin])].append((v[selected],indices.astype(u32)))

    def write(self,name):
        totals = Counter()
        tmp = name.with_suffix('.partial')
        with tmp.open('wb') as f:
            f.write(struct.pack('<8sII',b'OVAL0002',len(self.cells),pitch))
            self.library.emit(f)
            # Variable-length images precede memory-mapped 32-bit tiles.
            f.write(bytes(-f.tell() % 4))
            print('Texture and material data',round(f.tell()/1e6,1),'MB',list(map(len,self.library.planes)),
                  len(self.library.lines),'finishes')
            for key,pieces in sorted(self.cells.items()):
                vertices = np.concatenate([v for v,_ in pieces])
                end = np.cumsum([0]+[len(v)for v,_ in pieces])
                indices = np.concatenate([i+int(first)for first,(_,i)in zip(end,pieces)])
                assert indices.dtype==u32 and indices.max()<len(vertices)
                totals['vertices']+=len(vertices)
                totals['triangles']+=len(indices)//3
                lower = vertices['p'].min(0)
                upper = vertices['p'].max(0)
                f.write(struct.pack('<iII6f',key,len(vertices),len(indices),*lower,*upper))
                f.write(vertices.tobytes())
                f.write(indices.tobytes())
        print(len(self.files),'models',len(self.cells),'tiles',dict(totals),round(tmp.stat().st_size/1e6,1),'MB',flush=True)
        tmp.replace(name)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--rectangle',nargs=4,type=int,default=[-3780,-1170,-200,2860])
    parser.add_argument('--dest',type=Path,default=work/'build/ready')
    parser.add_argument('--focus',action='store_true',help='Only principal campus buildings for render tests.')
    args = parser.parse_args()
    start = time.time()
    scene = District(args.rectangle)
    args.dest.mkdir(exist_ok=True,parents=True)
    for row in inputs():
        name = row['file']
        if name.startswith('vegetation/'):
            continue
        if args.focus and name.startswith('buildings/') and not row['id'].startswith(
            ('w836474103-','w232805688-','r35820-','r18564360-')):
            continue
        scene.place(name,row)
    if any('r18564360-stanford-stadium' in f for f in scene.files):
        scene.overlay(None,gridiron.Turf().paint().tiles(),'ground','stadium')
        scene.overlay(None,bowl.interior(),'buildings','sidelines')
        scene.overlay(None,south.build(True),'ground','approach')
        scene.overlay(None,south.build(False),'buildings','portal')
    if scene.in_bounds(courtyard.origin[0],courtyard.origin[2]):
        scene.overlay(None,courtyard.lower_garden(),'ground','sunken garden')
    if scene.court:
        scene.overlay(None,memorial_court.paving(),'ground','Memorial Court')
        calais=rodin.asset('Calais.glb')
        scene.overlay(calais,burghers.casts(calais),'buildings','Burghers of Calais')
        scene.overlay(None,burghers.tablets(calais),'ground','Calais inscriptions')
    if scene.in_bounds(rodin.origin[0],rodin.origin[2]):
        gate=rodin.asset('Gates.glb')
        scene.overlay(gate,rodin.artifact(gate),'buildings','Gates of Hell')
        for title,base,_,_ in rodin.twins:
            casting=rodin.asset(title+'.glb')
            scene.overlay(casting,rodin.artifact(casting,base),'buildings',title)
        for file,title,base,yaw,h,_,_ in rodin.outdoors():
            casting=rodin.asset(file+'.glb')
            scene.overlay(casting,rodin.artifact(casting,base+[0,h,0],yaw),'buildings',title)
        scene.overlay(None,rodin.display_bases(),'buildings','Garden plinths')
        scene.overlay(None,rodin.garden(),'ground','Rodin gravel')
        scene.overlay(None,rodin.upper(),'ground','Sculpture terrace')
        scene.overlay(None,rodin.octagon(),'ground','Side steps')
        scene.overlay(None,rodin.side_entry(),'buildings','Octagonal gallery')
        scene.overlay(None,rodin.steps(),'ground','Rodin terrace')
        scene.overlay(None,rodin.sculpture_court(),'buildings','Rodin court')
    if scene.museum.roads:
        scene.overlay(None,museum_way.fixtures(),'buildings','Museum Way signs and lights')
    for patch in [boundary.palo,scene.oval,scene.museum]:
        patch.draw()
        scene.overlay(getattr(patch,'source',patch),patch.write(),'ground','pavement')
    if scene.in_bounds(*boundary.yale.origin):
        boundary.yale.draw()
        scene.overlay(None,boundary.yale.write(),'ground','College Terrace paving')
        scene.overlay(None,boundary.yale.fixtures(),'buildings','Yale stop signs')
    if scene.oval.streets:
        scene.overlay(None,palm_signs.fixtures(scene.oval),'buildings','Palm Drive signs')
    underlay.fit(scene)
    print('Geometry',dict(scene.triangles),round(time.time()-start,1),'s')
    scene.write(args.dest/'campus.bin')
    (args.dest/'oval.json').write_text(json.dumps(scene.oval.bays+scene.museum.bays,separators=(',',':')))
    for name in ('ATTRIBUTION.txt', 'LICENCE.txt', 'NOTICE.txt', 'sources/sources.tsv'):
        (args.dest/('Stanford-'+Path(name).name)).write_bytes((cache/name).read_bytes())


if __name__=='__main__':
    main()
