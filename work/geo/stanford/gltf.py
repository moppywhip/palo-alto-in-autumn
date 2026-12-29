"""Reader for the static, flattened meshes in Stanford Open Campus Map 1.0."""
import io
import json
import struct
from functools import cached_property

import numpy as np
from PIL import Image

from source import cache

# Affine fit of EPSG:32610 to EPSG:2227 around the origin in metadata/frame.json.
# Unit axes projected +/- 1,500 m either side in each direction then rotated
# into the University Avenue frame in geo/base.py. Error < 8 mm over campus.
E, S = .613108045, .790351875
X0, Z0 = -1907.85283193, 665.82225640
origin = np.array([X0,0.,Z0])
turn = np.array([[E,0,S],[0.,1.,0.],[-S,0.,E]])
rotation = turn/np.linalg.norm(turn, axis=1, keepdims=True)
back = np.linalg.inv(turn)
elements = {5120:'i1', 5121:'u1', 5122:'<i2', 5123:'<u2', 5125:'<u4', 5126:'<f4'}
widths = {'SCALAR':1, 'VEC2':2, 'VEC3':3, 'VEC4':4}


def streets(x,z):
    return X0+E*x-S*z, Z0+S*x+E*z


class Model:
    def __init__(self, name):
        self.name = name
        self.filename = cache / name
        with self.filename.open('rb') as stream:
            magic, version, size, length, tag = struct.unpack('<4sIII4s', stream.read(20))
            if magic != b'glTF' or version != 2 or tag != b'JSON' or size != self.filename.stat().st_size:
                raise ValueError(name)
            self.doc = json.loads(stream.read(length))
            count, chunk = struct.unpack('<I4s', stream.read(8))
            assert chunk == b'BIN\0' and count+stream.tell() == size
            self.offset = stream.tell()
        assert all(set(n) <= {'mesh','name','extras'} for n in self.doc['nodes']), name
        if name=='vegetation/trees-forest.glb':
            # Only the build-time texture converter reads the KTX2 images.
            assert self.doc['extensionsRequired']==['KHR_texture_basisu']
        else:
            assert not self.doc.get('extensionsRequired'), name

    @cached_property
    def binary(self):
        return np.memmap(self.filename, 'u1', mode='r', offset=self.offset)

    def view(self, index):
        view = self.doc['bufferViews'][index]
        assert view.get('buffer',0) == 0
        start = view.get('byteOffset',0)
        return self.binary[start:start+view['byteLength']]

    def read(self, index):
        a = self.doc['accessors'][index]
        assert 'sparse' not in a
        view = a['bufferView']
        dt = np.dtype(elements[a['componentType']])
        width = widths[a['type']]
        stride = self.doc['bufferViews'][view].get('byteStride', dt.itemsize * width)
        v = np.ndarray((a['count'],width), dt, self.view(view), a.get('byteOffset',0),
                       strides=(stride,dt.itemsize))
        if a.get('normalized'):
            return np.maximum(-1., v.astype(np.float32) / np.iinfo(dt).max)
        return v

    def image(self,index):
        raw = self.view(self.doc['images'][self.doc['textures'][index]['source']]['bufferView'])
        return Image.open(io.BytesIO(raw)).convert('RGBA')

    def parts(self):
        materials = self.doc.get('materials', [{}])
        for i,n in enumerate(self.doc['nodes']):
            mesh = self.doc['meshes'][n['mesh']]
            for p in mesh['primitives']:
                assert p.get('mode',4) == 4
                yield i, p, materials[p['material']]

    def arrays(self, p):
        attr = {k:self.read(v) for k,v in p['attributes'].items() if k != 'TANGENT'}
        count = len(attr['POSITION'])
        ix = self.read(p['indices']) if 'indices' in p else np.arange(count, dtype='u4')
        assert not ix.size or ix.max() < count
        return attr, ix.reshape(-1,3)
