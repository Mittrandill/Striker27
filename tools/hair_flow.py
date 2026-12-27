"""Finish CC0 cut surfaces and estimate strand directions in model space.

Inputs and outputs use millimetres. NumPy, SciPy and scikit-image are
build-time tools. Neither the volume nor the fitting solver ships.
"""

import numpy as np
from scipy.ndimage import gaussian_filter, maximum_filter
from scipy.sparse import coo_matrix, diags
from scipy.sparse.csgraph import connected_components
from scipy.spatial import cKDTree
from skimage.measure import marching_cubes


def unit(a):
    return a / np.maximum(1.e-8, np.linalg.norm(a, axis=1)[:, None])


def average(n, faces):
    i = faces.ravel()
    j = faces[:, [1,2,0]].ravel()
    weights = coo_matrix((np.ones(len(i)), (i,j)), shape=(n,n)).tocsr()
    weights = weights + weights.T
    return diags(1 / np.maximum(1, np.asarray(weights.sum(axis=1)).ravel())) @ weights


def simplify(v, f, target):
    # Shortest, flattest edges go first. Collapse only mutual choices, so
    # all pairs in one iteration have disjoint endpoints.
    for _ in range(16):
        if len(v) <= target:
            break
        a, b, c = (v[k] for k in f.T)
        n = unit(np.cross(b-a,c-a))
        planes = np.einsum('ij,ik->ijk', n,n).reshape(-1,9)
        q = np.zeros((len(v),9))
        for k in f.T:
            np.add.at(q,k,planes)
        edges = np.vstack([f[:,[0,1]],f[:,[1,2]],f[:,[2,0]]])
        e = np.unique(np.minimum(*edges.T)*len(v) + np.maximum(*edges.T))
        i, j = np.divmod(e,len(v))
        delta = v[i]-v[j]
        cost = .118*(delta**2).sum(axis=1) + np.einsum('ij,ijk,ik->i', delta, (q[i]+q[j]).reshape(-1,3,3),delta)
        best = np.full(len(v), np.inf)
        np.minimum.at(best,i,cost)
        np.minimum.at(best,j,cost)
        selected = np.where((cost==best[i]) & (cost==best[j]))[0]
        if not len(selected):
            break
        selected = selected[np.argsort(cost[selected])[:len(v)-target]]
        a, b = i[selected], j[selected]
        v[a] = (v[a]+v[b])*.5
        remap = np.arange(len(v))
        remap[b] = a
        f = remap[f]
        f = f[(f[:,0]!=f[:,1]) & (f[:,0]!=f[:,2]) & (f[:,1]!=f[:,2])]
        used, flat = np.unique(f.ravel(),return_inverse=True)
        v, f = v[used], flat.reshape(-1,3)
    return v, f


def clean_cut(style, pos, shade, faces):
    # The source characters have hair fused to skin. Close the open edges
    # left after separation, keep the outline and remove floating splinters.
    step = 1.04 if style in ('man', 'businessman','mechanic','hiker') else 1.24
    origin = np.floor(pos.min(axis=0)) - 12
    p = (pos-origin)/step
    cells = np.zeros(np.ceil(p.max(axis=0)+12).astype(int), np.float32)
    max_edge = np.max(np.linalg.norm(p[faces] - p[faces[:,[1,2,0]]], axis=2), axis=1)
    # Rasterise the triangles. Sample the long ones more densely.
    for span in (3,6,10,20,40,90):
        ids = (max_edge <= span) & (max_edge > 0)
        if not ids.any():
            continue
        a,b,c = (p[i] for i in faces[ids].T)
        b = (b-a)/span
        c = (c-a)/span
        for i in range(span+1):
            row = a+i*b
            for j in range(span+1-i):
                v = np.rint(row+j*c).astype(np.int32)
                cells[v[:,0],v[:,1],v[:,2]] = 1.
        max_edge[ids] = 0
    # Widen by a couple of millimetres. Blend the two sides of seams and
    # smooth the old polygon steps. The isosurface also caps the cut ends.
    cells = maximum_filter(cells, size=5)
    cells = gaussian_filter(cells, 1.075)
    verts, tri, _, _ = marching_cubes(cells, level=.59, step_size=3, allow_degenerate=False)
    verts = verts.astype(float)*step + origin
    tri = tri.astype(np.int32)[:, ::-1].copy()
    graph = average(len(verts),tri)
    _, labels = connected_components(graph, directed=False)
    keep = np.bincount(labels)[labels] >= 63
    tri = tri[keep[tri[:,0]]]
    ids, mapping = np.unique(tri.ravel(), return_inverse=True)
    verts = verts[ids]
    tri = mapping.reshape(-1,3)
    verts,tri = simplify(verts,tri,max(13500, int(len(pos)*1.09)))
    adj = average(len(verts), tri)
    for scale in (.47,-.35,.31):
        verts += scale*((adj@verts)-verts)
    # Keep the root tint and the streaks of the original cut.
    distance, near = cKDTree(pos).query(verts, k=4)
    w = 1 / (.4 + distance*distance)
    colour = (w * shade[near]).sum(axis=1) / w.sum(axis=1)
    colour = .73*colour+.27*(adj@colour)
    assert len(verts) < 51000
    return verts, colour, tri


def brush(style, v, f):
    # A ridge changes curvature across the lock and remains comparatively
    # flat along it. The smallest eigenvector of the local normal tensor
    # gives that direction. A weak combing prior orients flat patches.
    x, y, z = v.T
    side = np.clip((np.abs(x)-42.)/46., 0, 1)
    top = np.clip((y-30)/76.,0,1)
    long = style in ('business-woman','female-athlete','woman-in-sweater')
    swirl = {'businessman': .93,'man': -.79,'mechanic': -.60,'business-woman': -.51}.get(style,.17)
    prior = np.column_stack([swirl*top*(1.-.7*side) - x*.00054,
        (z/114.)*(.74+.22*top)-.58*side-(.37 if long else .15),
        -.3-.54*top-.48*side])
    adj = average(len(v),f)
    a,b,c = (v[k] for k in f.T)
    face = unit(np.cross(b-a,c-a))
    n = np.zeros_like(v)
    for k in f.T:
        np.add.at(n,k,face)
    n = unit(n)
    n = unit(n+(adj@n)*.6)
    prior = unit(prior - n*(prior*n).sum(axis=1)[:,None])

    def tensor(w):
        return np.einsum('ij,ik->ijk', w, w)
    def smooth(mat, count):
        flat = mat.reshape(-1,9)
        for _ in range(count):
            flat = .34*flat+.66*(adj@flat)
        return flat.reshape(-1,3,3)
    normal = tensor(n)
    local = smooth(normal, 6)+normal*2.-tensor(prior)*.048
    flow = np.linalg.eigh(local)[1][:,:,0]
    mat = smooth(tensor(flow), 5)-normal*2.+tensor(prior)*.087
    flow = np.linalg.eigh(mat)[1][:,:,2]
    flow = unit(flow-n*(flow*n).sum(axis=1)[:,None])
    flow[(flow*prior).sum(axis=1)<0] *= -1
    return np.rint(127*flow).astype(np.int8)


def finish(style, pos, shade, faces):
    if style == 'fisherman':
        return pos, shade, faces, None
    pos, shade, faces = clean_cut(style,pos,shade,faces)
    return pos, shade, faces, brush(style,pos,faces)
