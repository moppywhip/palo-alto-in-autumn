"""Check the Stanford oak meshes using the local vegetation survey.

From work, use the Stanford environment and run python test/oak_geometry.py.
No campus bake, app or graphics context is needed.
"""
from pathlib import Path
import sys

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parents[1]/'geo'/'stanford'))
import grove
from oak_bark import refine, rings, unit


def fold_count(points, normals, triangles):
    p,q,r = points[triangles].transpose(1,0,2)
    face = np.cross(q-p,r-p)
    outward = normals[triangles].sum(axis=1)
    return np.count_nonzero(np.sum(face*outward,axis=1) <= 0.)


def turns(center):
    direction = unit(np.diff(center, axis=0))
    return np.arccos(np.sum(direction[1:]*direction[:-1],axis=1).clip(-1.,1.))


def inspect(name, attributes, triangles):
    original = attributes['POSITION']
    old_normals = attributes['NORMAL']
    result = refine(attributes)
    for key,value in attributes.items():
        assert result[key].shape == value.shape
        if key not in ('POSITION','NORMAL'):
            assert result[key] is value
    points = result['POSITION']
    normals = result['NORMAL']
    assert np.isfinite(points).all() and np.isfinite(normals).all(), name
    mask = np.zeros(len(points), bool)
    old_bends, new_bends = [], []
    shoots = [original[s][:w-1].mean(axis=0) for s,w in rings(attributes['TEXCOORD_0'],7) if w == 7]
    for span,width in rings(attributes['TEXCOORD_0']):
        mask[span] = True
        a = original[span].reshape(-1,width,3)[:,:-1]
        b = points[span].reshape(-1,width,3)
        np.testing.assert_array_equal(b[:,0], b[:,-1])
        b = b[:,:-1]
        c,d = a.mean(axis=1), b.mean(axis=1)
        np.testing.assert_allclose(c[[0,-1]],d[[0,-1]],atol=3.e-6)
        radius = np.linalg.norm(a-c[:,None],axis=-1)
        np.testing.assert_allclose(radius,np.linalg.norm(b-d[:,None],axis=-1),atol=3.e-6)
        # Lateral shoots keep their original starts. Ensure they don't
        # become detached even at tight bends beside the amphitheater.
        anchors = (np.linalg.norm(c[:,None]-shoots,axis=2).min(axis=1)<.001) | (width==13)
        offset = np.linalg.norm(c-d,axis=1)
        assert (offset[anchors] < .75*radius[anchors,0]).all(), name
        assert offset.max() <= .32001, name
        old_bends.extend(turns(c))
        new_bends.extend(turns(d))
    assert new_bends and max(new_bends) < np.pi/2, name
    assert np.percentile(new_bends,90) < np.percentile(old_bends,90), name
    for before,after in ((original,points),(old_normals,normals)):
        np.testing.assert_array_equal(before[~mask],after[~mask])
    np.testing.assert_allclose(np.linalg.norm(normals[mask],axis=-1),1.,atol=1.e-6)
    touched = mask[triangles]
    assert np.all(touched.any(axis=1) == touched.all(axis=1)), name
    wood = triangles[touched[:,0]]
    assert not fold_count(points,normals,wood), name
    return len(wood), fold_count(original,old_normals,wood)


if __name__ == '__main__':
    model = grove.Model(grove.geometry)
    counts = {}
    for i,part,material in model.parts():
        name = model.doc['nodes'][i]['name']
        if (name.endswith('_near') and name.startswith(('coast_live_oak_', 'valley_oak_'))
                and material.get('alphaMode') != 'MASK'):
            counts[name] = inspect(name,*model.arrays(part))
    assert len(counts) == 10
    faces,folds = np.sum(list(counts.values()),axis=0)
    print(f'{len(counts)} oaks, {faces} trunk and limb triangles, {folds} folded faces before, 0 after')
