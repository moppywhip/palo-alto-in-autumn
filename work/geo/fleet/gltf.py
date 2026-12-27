"""Read the rigid, embedded-buffer glTF scenes listed in the vehicle credits.
Only used when rebuilding the offline meshes. No network at build or play time.
"""
from pathlib import Path
import struct
import json
import sys
from collections import defaultdict
import numpy as np
from scipy.spatial.transform import Rotation

root=Path(__file__).resolve().parents[2]
raw=root/'build/fleet'

class Scene:
    def __init__(self,key):
        self.key=key
        path=raw/(key+'.glb')
        with open(path,'rb')as f:
            magic,version,size=struct.unpack('<4sII',f.read(12))
            assert (magic,version)==(b'glTF',2) and size==path.stat().st_size
            n,typ=struct.unpack('<I4s',f.read(8))
            assert typ==b'JSON'
            self.g=g=json.loads(f.read(n))
            n,typ=struct.unpack('<I4s',f.read(8))
            assert typ==b'BIN\x00'
            self.buf=f.read(n)
        self.mats=g['materials']
        self.extras=g['asset'].get('extras',{})

    def array(self,i):
        v=self.g['accessors'][i]
        view=self.g['bufferViews'][v['bufferView']]
        size={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}[v['type']]
        kind=np.dtype({5125:'<u4',5123:'<u2',5121:'u1',5120:'i1',5122:'<i2',5126:'<f4'}[v['componentType']])
        data=np.ndarray((v['count'],size),kind,self.buf,view.get('byteOffset',0)+v.get('byteOffset',0),
                        (view.get('byteStride',size*kind.itemsize),kind.itemsize))
        if v.get('normalized'):return np.maximum(-1.,data.astype('f')/np.iinfo(kind).max)
        return data

    def walk(self):
        def visit(i,parent,path):
            node=self.g['nodes'][i]
            if 'matrix' in node:m=np.array(node['matrix']).reshape(4,4).T
            else:
                m=np.eye(4)
                m[:3,:3]=Rotation.from_quat(node.get('rotation',[0,0,0,1])).as_matrix()*node.get('scale',[1,1,1])
                m[:3,3]=node.get('translation',[0,0,0])
            m=parent@m
            name=path+'/'+node.get('name','')
            if 'mesh' in node and abs(np.linalg.det(m[:3,:3]))>1e-18:
                for p in self.g['meshes'][node['mesh']]['primitives']:
                    if p.get('mode',4)!=4:continue
                    yield name,p,m
            for j in node.get('children',[]):yield from visit(j,m,name)
        for i in self.g['scenes'][self.g.get('scene',0)]['nodes']:yield from visit(i,np.eye(4),'')

    def parts(self):
        for name,p,m in self.walk():
            a=p['attributes']
            pos=np.einsum('ij,kj->ik',self.array(a['POSITION']),m[:3,:3])+m[:3,3]
            ix=(self.array(p['indices']) if 'indices' in p else np.arange(len(pos))).reshape(-1,3)
            if np.linalg.det(m[:3,:3])<0:ix=ix[:,::-1]
            if 'NORMAL' in a:n=np.einsum('ij,jk->ik',self.array(a['NORMAL']),np.linalg.inv(m[:3,:3]))
            else:
                vertices=pos[ix]
                normal=np.cross(vertices[:,1]-vertices[:,0],vertices[:,2]-vertices[:,0])
                n=np.zeros_like(pos)
                for j in range(3):np.add.at(n,ix[:,j],normal)
            size=np.linalg.norm(n,axis=1)
            n[size<1e-15]=[0,1,0]
            n/=np.maximum(np.linalg.norm(n,axis=1)[:,None],1e-20)
            yield name,p.get('material',0),pos,n,ix,a

    def inspect(self,split=False):
        print(self.key,self.extras)
        groups=defaultdict(list)
        for name,k,p,n,ix,attrs in self.parts():
            groups[(k,name if split else '')].append((len(ix),p.min(0),p.max(0)))
        for (k,name),items in sorted(groups.items()):
            mat=self.mats[k];pbr=mat.get('pbrMetallicRoughness',{})
            rgb=pbr.get('baseColorFactor',[1,1,1])
            color=''.join('%02x'%round(c**.46*255) for c in rgb[:3])
            bounds=np.round(np.r_[np.min([q[1]for q in items],0),np.max([q[2]for q in items],0)],3)
            print(k,mat.get('name','?')[:17],color,sum(q[0]for q in items),*bounds,name[-47:])

if __name__=='__main__':
    for s in sys.argv[1:]:
        if s!='--split':Scene(s).inspect('--split'in sys.argv)

