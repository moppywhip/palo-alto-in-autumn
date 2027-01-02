"""Round tight bends in the Stanford oaks, once per shared prototype.

The bark atlas unwraps each limb as a strip. Preserve that seam, taper,
lateral attachments and both end points. No extra vertices, draw calls or
changes to the billowed leaf clusters, instance extents or planting data.
"""
import numpy as np


def unit(v):
    return v / np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1.e-10)


def rings(uv, min_width=9):
    """Yield contiguous strips, including the duplicate vertex at the seam."""
    starts = np.flatnonzero((uv == 0.).all(axis=1))
    for a,b in zip(starts, np.r_[starts[1:], len(uv)]):
        seam = np.flatnonzero(uv[a:b,0] == 0.)
        if len(seam) < 3 or seam[1] < min_width or len(seam)*seam[1] != b-a:
            continue
        yield slice(a,b), int(seam[1])


def fair(center, radius, roots, trunk):
    # Clip the relaxed curve only at attachment points. A bend with no
    # shoot at its elbow has room for a longer curve through the fork.
    distance = np.linalg.norm(center[:,None]-roots[None], axis=-1)
    fixed = (distance.min(axis=1) < .001) | trunk
    # The lower trunk also carries the primary forks. Their bases can
    # sit between survey sections. A free section may move up to 32 cm.
    bound = np.where(fixed, .72*radius, .32)
    curve = center.copy()
    for _ in range(5):
        curve[1:-1] = .25*curve[:-2] + .5*curve[1:-1] + .25*curve[2:]
        delta = curve - center
        curve = center + unit(delta)*np.minimum(np.linalg.norm(delta, axis=1), bound)[:,None]
    return curve


def sweep(points,roots):
    # Each section has one extra vertex with the same position but a
    # separate U coordinate. Count it only once when recovering the axis.
    center = points[:,:-1].mean(axis=1)
    spoke = points[:,0] - center
    radius = np.linalg.norm(spoke,axis=1)
    curve = fair(center,radius,roots,points.shape[1] > 9)
    tangent = unit(np.gradient(curve,axis=0))
    # Ease section rotation over tight elbows. Without this, adjacent
    # rings can fold through one another even after relaxing the centers.
    for _ in range(4):
        tangent[1:-1] = unit(.25*tangent[:-2] + .5*tangent[1:-1] + .25*tangent[2:])
    # Parallel-transport the bark instead of choosing a new up vector at
    # every ring. The latter can rotate the texture through a half turn.
    first = spoke[0] - tangent[0]*np.dot(spoke[0],tangent[0])
    x = [unit(first)]
    for a,b in zip(tangent,tangent[1:]):
        x.append(x[-1] - (a+b)*(np.dot(x[-1],b)/(1.+np.dot(a,b))))
    x = unit(np.array(x))
    y = np.cross(tangent,x)
    theta = np.linspace(0.,2.*np.pi,points.shape[1])
    radial = x[:,None,:]*np.cos(theta)[None,:,None] + y[:,None,:]*np.sin(theta)[None,:,None]
    radial[:,-1] = radial[:,0]
    return curve[:,None,:] + radius[:,None,None]*radial, radial


def refine(attributes):
    p = attributes['POSITION'].copy()
    n = attributes['NORMAL'].copy()
    # Side shoots have six slices plus the repeated seam. Main limbs
    # have eight and the base of the tree has twelve.
    roots = np.array([p[span][:width-1].mean(axis=0)
                      for span,width in rings(attributes['TEXCOORD_0'], 7)])
    for span,width in rings(attributes['TEXCOORD_0']):
        points = p[span].reshape(-1,width,3)
        normals = n[span].reshape(-1,width,3)
        points[:], normals[:] = sweep(points.astype(float),roots)
    return {**attributes, 'POSITION':p, 'NORMAL':n}
