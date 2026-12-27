"""Resolve the casting against the workshop's body solves (centimetres)."""
from functools import lru_cache
import json
import numpy as np
from scipy.spatial import cKDTree
from casting import OUT, level, read_fit

NAMES = ('wing', 'engine', 'target', 'guardian', 'compact', 'slender', 'regular',
         'stocky', 'broad', 'light', 'medium', 'solid', 'active', 'tall')
MEN = ('slender', 'regular', 'regular', 'stocky', 'broad', 'engine')
WOMEN = ('light', 'medium', 'medium', 'solid', 'active', 'tall')
PLAYERS = ('guardian', 'wing', 'target', 'target', 'wing', 'compact',
           'engine', 'engine', 'wing', 'target', 'wing')
EDITOR = ('engine', 'target', 'wing', 'compact', 'target', 'wing', 'compact', 'target',
          'guardian', 'wing', 'engine', 'engine', 'compact', 'guardian', 'wing', 'target')


def choose(key, p):
    if key[0] == 'p':
        i = int(key[1:])
        return EDITOR[i], 'engine', .14
    i = int(key)
    rng = np.random.default_rng(i+7711)
    if i < 116 or i in [192, 193, 194]:
        a = PLAYERS[i % 11] if i < 88 else 'engine'
        b = ('engine', 'target', 'wing', 'compact')[rng.integers(4)]
        return a, b, rng.uniform(.09, .42)
    choices = WOMEN if p.get('female') else MEN
    a, b = rng.choice(choices, 2, replace=False)
    if i in (810, 811, 812, 813, 814, 815, 816, 818):
        a = 'active' if p.get('female') else 'engine'
    return a, b, rng.uniform(.12, .46)


@lru_cache(maxsize=1)
def landmarks():
    p, uv, _ = level(0)
    return cKDTree(read_fit('rest')).query(p)[1], uv[:, 1]


def radii(points, v, height):
    # Measure the evaluated throat in a cross section through both tendons.
    # Average both sides at the same bearing. The ring is later wrapped
    # between the face joint and each costume's actual skinned neckline.
    front, side = np.cos(np.linspace(0, np.pi, 25)), np.sin(np.linspace(0, np.pi, 25))
    band = points[np.abs(v-height)<.017]
    x, _, z = band.T
    mid = .5*(z.max()+z.min())
    r = np.hypot(x, z-mid)
    w = np.maximum(0, (np.abs(x[:, None])*side+(z-mid)[:, None]*front)/r[:, None])**149
    return (w.T @ r) / w.sum(axis=0)


@lru_cache(maxsize=len(NAMES))
def form(tag):
    path = OUT / 'form' / tag
    stats = json.loads(path.with_suffix('.json').read_text())
    xyz = np.fromfile(path.with_suffix('.xyz'), '<f4').reshape(-1, 3).astype(float)*10
    ix, v = landmarks()
    xyz = xyz[ix]
    neck = xyz[np.abs(v-.778)<.013, 2]
    xyz[:, 2] -= (neck.max()+neck.min())*.5+4.
    return xyz, stats, radii(xyz, v, .818), radii(xyz, v, .859)


@lru_cache(maxsize=256)
def body(key, female):
    a, b, t = choose(key, {'female': female})
    x, va, m, n = form(a)
    y, vb, u, v = form(b)
    params = {k: round(va[k]+t*(vb[k]-va[k]), 3) for k in (
        'Height', 'Muscularity', 'Chest', 'Waist', 'Hip', 'Neck', 'Neck Length',
        'Across Shoulder', 'Bicep', 'Forearm', 'Thigh', 'Calf', 'Wrist')}
    params.update(base=str(a), mid=(m+t*(u-m)).round(2).tolist(), low=(n+t*(v-n)).round(2).tolist())
    return (a, b, t), params


def throat(key, female, indices):
    (a, b, t), _ = body(key, female)
    x = form(a)[0][indices]
    y = form(b)[0][indices]
    return x + t*(y-x)


def neckline(pos, uv, triangles, number):
    # Cut along the neck, before the base of the trapezius folds over the
    # shirt. The rest of the garment transition follows the animation rig.
    inside = uv[:, 1] < (.778 if number < 4 else .795)
    return triangles[inside[triangles].all(axis=1)]


def border(points, tri):
    # Oriented half edges. After welding, the garment opening must be the
    # ONLY boundary in the skull. Another loop means a crack, even under hair.
    _, indices, inverse = np.unique(points.round(3), axis=0, return_index=True, return_inverse=True)
    v = inverse.ravel()[tri]
    edges = v[:, [0, 1, 1, 2, 2, 0]].reshape(-1, 2)
    _, ids, freq = np.unique(np.sort(edges, axis=1), axis=0, return_index=True, return_counts=True)
    rim = edges[ids[freq == 1]]
    links = dict(rim)
    a = next(iter(links))
    order = []
    while a in links:
        order.append(a)
        a = links.pop(a)
    if len(order) != len(rim) or a != order[0] or points[indices[order], 1].max() > 22:
        raise ValueError('Unexpected open edges past the neckline')
    return indices[order]
