"""Fit the game's landmarks, existing skin atlas and slider deltas to the workshop topology."""
import numpy as np
from scipy.interpolate import RBFInterpolator
from scipy.spatial import cKDTree
from scipy.sparse import coo_matrix, diags
from casting import Cast, level, read_fit


def mix(a, b, t):
    return a + (b-a)*np.asarray(t)[..., None]


def smooth(a, b, x):
    t = np.clip((x-a)/(b-a), 0., 1.)
    return t*t*(3-2*t)


def near_triangles(points, surface, triangles, k=22):
    """Closest point and barycentrics. Candidate centroids and all three edges.
    Works in UV space and in millimetres, including projections outside the face.
    """
    coords = surface[triangles]
    tree = cKDTree(coords.mean(1))
    normal = []
    weights = []
    for begin in range(0, len(points), 1536):
        p = points[begin:begin+1536]
        near = tree.query(p, k=k)[1]
        a, b, c = coords[near].transpose(2, 0, 1, 3)
        u = b-a
        v = c-a
        rel = p[:, None, :]-a

        def dot(x, y):
            return np.einsum('...k,...k->...', x, y)

        aa, ab, bb = dot(u, u), dot(u, v), dot(v, v)
        ax, bx = dot(u, rel), dot(v, rel)
        det = np.maximum(1e-28, aa*bb-ab*ab)
        s, t = (bb*ax-ab*bx)/det, (aa*bx-ab*ax)/det
        v0 = np.clip(ax / np.maximum(aa, 1e-28), 0, 1)
        v1 = np.clip(bx / np.maximum(bb, 1e-28), 0, 1)
        v2 = np.clip((bx-ax-ab+aa)/np.maximum(aa+bb-2*ab, 1e-28), 0, 1)
        e = s[..., None]*u + t[..., None]*v - rel
        score = dot(e, e)
        score[(s < 0) | (t < 0) | (s+t > 1)] = np.inf
        for x, y in ((v0, np.zeros_like(v0)), (np.zeros_like(v1), v1), (1-v2, v2)):
            r = x[..., None]*u + y[..., None]*v - rel
            d = dot(r, r)
            improve = d < score
            s[improve] = x[improve]
            t[improve] = y[improve]
            score[improve] = d[improve]
        key = np.arange(len(p)), score.argmin(axis=1)
        normal.append(triangles[near[key]])
        weights.append(np.stack([1-s[key]-t[key], s[key], t[key]], axis=1))
    return Project(np.vstack(normal), np.vstack(weights))


class Project:
    def __init__(self, indices, weights):
        self.indices = indices
        self.weights = weights

    def __call__(self, values):
        if values.ndim == 1:
            return np.einsum('ij,ij->i', self.weights, values[self.indices])
        return np.einsum('ij,ijk->ik', self.weights, values[self.indices])

    def assign(self, where, other):
        self.indices[where] = other.indices
        self.weights[where] = other.weights


def neighbors(n, triangles):
    edges = triangles[:, [0, 1, 1, 2, 2, 0]].reshape(-1, 2)
    r = coo_matrix((np.ones(len(edges)), edges.T), shape=(n, n)).tocsr()
    r = r + r.T
    den = np.asarray(r.sum(axis=1)).ravel()
    return diags(1/np.maximum(1, den)) @ r


def stitch_groups(points):
    """Keep UV islands, but assign one geometric vertex to each seam."""
    _, inverse, counts = np.unique(points.round(3), axis=0, return_inverse=True, return_counts=True)
    order = np.argsort(inverse.ravel(), kind='stable')
    starts = counts.cumsum()-counts
    return [order[start:start+n] for start, n in zip(starts, counts) if n > 1]


def stitched_adjacency(points, triangles):
    # Averaging left and right independently pulls the back of the head
    # apart. Diffuse on a single closed skull, then restore the UV splits.
    _, ids = np.unique(points.round(3), axis=0, return_inverse=True)
    ids = ids.ravel()
    count = len(points)
    gather = coo_matrix((np.ones(count), (np.arange(count), ids))).tocsr()
    mean = diags(1/np.bincount(ids)) @ gather.T
    return gather @ neighbors(gather.shape[1], ids[triangles]) @ mean


def texcoords(uv):
    # Corresponding points on the two *different* UV layouts. Values follow
    # vermilion edges and tear ducts, not just the outer limits of the mouth
    # and eye. Define half the atlas and reflect around the sagittal plane.
    pairs = [
        (.5000, .043, .279, .48317), (.5000, .128, .431, .48317),
        (.5000, .2211, .526, .48317), (.5000, .3127, .592, .48317),
        (.5000, .355, .616, .48317), (.5000, .4067, .650, .48317),
        (.5000, .438, .676, .48317), (.5000, .472, .702, .48317),
        (.5000, .505, .724, .48317), (.5000, .516, .731, .48317),
        (.5000, .5347, .748, .48317), (.5000, .549, .763, .48317),
        (.5000, .564, .774, .48317), (.5000, .579, .782, .48317),
        (.5000, .586, .792, .48317), (.5000, .597, .806, .48317),
        (.5000, .612, .820, .48317), (.5000, .625, .831, .48317),
        (.5000, .651, .854, .48317), (.5000, .6792, .879, .48317),
        (.5000, .733, .950, .48317), (.5000, .778, .972, .48317),
        (.540, .381, .6388, .4934), (.572, .3825, .6290, .5056),
        (.586, .381, .6313, .5095), (.589, .342, .6110, .5095),
        (.616, .369, .6248, .5157), (.619, .379, .6300, .5162),
        (.620, .384, .6348, .5163), (.620, .390, .6414, .5163),
        (.620, .408, .6596, .5166), (.617, .353, .6152, .5162),
        (.659, .381, .630, .5237), (.669, .379, .625, .5265),
        (.670, .397, .646, .5275), (.638, .343, .6088, .5232),
        (.537, .314, .592, .497), (.611, .299, .581, .517),
        (.677, .321, .599, .539), (.689, .46, .695, .544),
        (.638, .240, .541, .532), (.731, .304, .576, .568),
        (.751, .401, .643, .575), (.821, .230, .482, .608),
        (.615, .096, .398, .542), (.794, .110, .389, .598),
        (.764, .545, .731, .578), (.770, .645, .803, .591),
        (.826, .555, .727, .613), (.827, .398, .620, .616),
        (.861, .387, .620, .632), (.880, .461, .652, .636),
        (.915, .293, .527, .674), (.991, .27, .347, .767),
        (.997, .534, .683, .806), (.997, .767, .815, .818),
        (.972, .039, .237, .601), (.803, .772, .881, .655),
        (.693, .582, .755, .545), (.621, .670, .869, .530),
        (.562, .660, .872, .498), (.614, .738, .930, .552),
        (.543, .615, .825, .493), (.549, .555, .766, .496),
        (.568, .565, .773, .499), (.584, .585, .789, .503),
        (.546, .578, .778, .494), (.547, .598, .803, .494),
        (.557, .612, .816, .499), (.612, .533, .754, .512),
        (.606, .582, .784, .508), (.575, .528, .742, .501),
        (.564, .484, .713, .496), (.534, .482, .712, .490),
        (.536, .506, .724, .491), (.596, .442, .691, .508),
        (.634, .506, .736, .524), (.552, .430, .676, .498),
    ]
    xy = np.array(pairs)
    other = xy[xy[:, 0] > .5001].copy()
    other[:, 0] = 1-other[:, 0]
    other[:, 3] = 2*.48317-other[:, 3]
    xy = np.concatenate((xy, other))
    warp = RBFInterpolator(xy[:, :2], xy[:, 2:], smoothing=.000002)
    return warp(uv)


ORIGIN = np.array([0., 1498., 16.])
# Named feature points used for facial hair, eye placement and expression
# controls. Positions on lower levels are mapped from the same landmarks.
FEATURES = {
    'lip': (3.5, 46.4, 113.2), 'chin': (0, .6, 97.4), 'mouth': (24.6, 38.1, 96.4),
    'nostril': (3.18, 62.5, 111.4), 'groove': (0, 24, 104.1),
    'inner': (17.2, 107., 89.1), 'outer': (46.8, 109.3, 82.3),
    'upper': (32., 115.6, 94.7), 'lower': (32., 104.5, 92.5)
}


class Fit:
    def __init__(self, cast):
        self.cast = cast
        self.p0 = cast.points('p0')
        self.rest = read_fit('rest')
        self.tree = cKDTree(self.rest)
        p, uv, tri = level(0)
        local = p-ORIGIN
        from sizing import neckline
        tri = neckline(local, uv, tri, 0)
        take, inverse = np.unique(tri.ravel(), return_inverse=True)
        self.tri = inverse.reshape(-1, 3).astype('<u2')
        self.take = take
        self.base = local[take]
        self.points = self.tree.query(p[take])[1]
        assert np.abs(self.rest[self.points]-p[take]).max() < .002
        self.uv = uv[take]
        self.adj = stitched_adjacency(self.base, self.tri)
        self.seams = stitch_groups(self.base)
        self.feature = {k: int(cKDTree(self.base).query(v)[1]) for k, v in FEATURES.items()}
        self.prepare()
        self.accessories()

    def prepare(self):
        c = self.cast
        x, y, z = self.base.T
        a = np.abs(x)
        u, v = self.uv.T
        side = np.abs(u-.5)
        self.inside = (side > .38) & (v < .14) & (z > 14) & (y < 136)
        self.throat = self.inside & (v < .077)
        self.socket = self.inside & ~self.throat
        self.eye = smooth(2, 12, a)*smooth(59, 47, a)*smooth(84, 98, y)*smooth(137, 122, y)*smooth(39, 74, z)
        self.eye[self.socket] = 1
        self.lips = smooth(34, 23, a)*smooth(12, 27, y)*smooth(63, 50, y)*smooth(69, 87, z)
        self.lips[self.throat] = 1
        top = smooth(134, 180, y)
        scalp = np.maximum(top, smooth(76, -13, z)*smooth(17, 56, y))
        ear = smooth(69, 82, a)*smooth(48, 78, y)*smooth(155, 130, y)*smooth(38, 8, z)
        scalp *= 1-.94*ear
        self.scalp = scalp
        neck = smooth(42, -16, y)*smooth(85, 50, z)
        self.neck = neck
        target = self.base.copy()
        target[:, 2] += 14*smooth(0, -105, z)
        target[:, 1] -= 3*top
        target[:, 0] *= 1-.052*scalp
        shell = (c.uv[:, 1] > .143) & (c.uv[:, 1] < .835)
        outer = c.tri[shell[c.tri].all(axis=1)]
        fitted = near_triangles(target, self.p0, outer)
        uv = texcoords(self.uv)
        # Align the detail atlas across the forehead, skull and complex pinna
        # region. Never interpolate across the back-of-head seam.
        skin_uv = fitted(c.uv)
        skin_uv[:, 1] = .48317 + np.sign(u-.5)*np.abs(skin_uv[:, 1]-.48317)
        curved = np.maximum(smooth(61, 80, a), np.maximum(smooth(29, -10, z), smooth(170, 213, y)))
        uv = mix(uv, skin_uv, curved*(1-self.inside))
        uv[:, 0] = np.clip(uv[:, 0], .206, .956)
        uv[:, 1] = np.clip(uv[:, 1], .155, .81)
        uv[self.socket] = [.082, .94]
        uv[self.throat] = [.66, .067]
        self.maps = uv
        # Use UV correspondence for the eyelid and mouth loops. The gap
        # between upper and lower lips can be much smaller than a millimetre.
        front = (z > 72) & (a < 60) & (y > 11) & (y < 142) & ~self.inside
        fitted.assign(front, near_triangles(uv[front], c.uv, outer))
        cavity = self.inside & self.throat
        inside = c.tri[(c.uv[c.tri, 1] < .143).all(axis=1)]
        fitted.assign(cavity, near_triangles(target[cavity], self.p0, inside))
        # When editing a split loop, follow the outer skin rather than the
        # independently projected oral or eyelid UV island.
        for ids in self.seams:
            root = ids[self.inside[ids].argmin()]
            fitted.indices[ids] = fitted.indices[root]
            fitted.weights[ids] = fitted.weights[root]
        self.transfer = fitted
        self.pivot = fitted(self.p0)
        conform = self.pivot - self.base
        # Keep the visible eye, nose, lips, chin and cheeks on Epic's surface.
        # Hair roots must land on the existing cap. Smooth the corrections
        # over the vertex graph before the fitting is applied.
        w = scalp*.962
        w *= 1-self.inside
        shift = conform * w[:, None]
        for _ in range(4):
            shift = self.adj @ shift
        self.aligned = self.base + shift
        self.amplitude = .50 + .49*scalp + .096*smooth(68, 26, y)
        self.amplitude *= 1-.6*self.eye
        self.amplitude *= 1-.38*self.lips
        self.amplitude *= 1-.66*neck
        self.upper = ((v < .5857) & ~self.inside) | (self.throat & (y > 39.4))
        self.lower = 1-self.upper.astype(float)

    def accessories(self):
        self.orbits = []
        for part in (3, 4):
            p, _, _ = level(0, part)
            self.orbits.append(self.tree.query(p)[1])
        self.eye0 = self.cast.points('p0', 'high-poly')

    def shape(self, key):
        c = self.cast
        current = c.points(key)
        fitted = read_fit(key)
        d = fitted[self.points] - self.rest[self.points]
        if not np.isfinite(d).all() or abs(d).max() > 21:
            raise ValueError(f'Sculpt outside casting volume {key}')
        dy = c.eye_line(key) - 111
        old = self.transfer(current)-self.pivot
        # The level is the actor's eye line in the head joint, not world height.
        local = self.base
        x, y, z = local.T
        eye_y = dy*(.59+.41*smooth(15, 99, y))
        old[:, 1] -= eye_y
        for _ in range(3):
            old = .29*old + .71*(self.adj @ old)
        # The previous cast influences the silhouette but the face is the
        # evaluated MetaHuman, including the lips and inner eyelid surfaces.
        p = self.aligned + old*self.amplitude[:, None] + d*(1-.78*self.scalp[:, None])
        p[:, 1] += eye_y
        ref = self.eye0
        eyes = c.points(key, 'high-poly')
        center = []
        for side, ids in zip((1, -1), self.orbits):
            orbital = fitted[ids]-ORIGIN
            a = eyes[eyes[:, 0]*side>0]
            b = ref[ref[:, 0]*side>0]
            offset = (a.mean(0)-b.mean(0))*[.51, 0, .84]+[0, dy, 0]
            region = (x*side>0)
            move = self.eye*region
            # Translate socket and ball together. Preserve the amount of
            # exposed sclera as the head becomes narrower or more recessed.
            anchor = self.aligned+d+offset
            p = mix(p, anchor, move)
            center.append([*((orbital.max(0)+orbital.min(0))*.5+offset),
                           np.ptp(orbital[:, 2])*.5])
        # Transfer the selected MetaHuman build under the chin and nape.
        # Keep the natural angled sides and the larynx in the same loop as
        # the skull. The skirt beneath this ring uses the shirt's skeleton.
        from sizing import throat
        measured = throat(key, bool(c.profiles[key].get('female')), self.take)
        v = self.uv[:, 1]
        weight = smooth(.638, .774, v)*smooth(57, -2, y)*smooth(86, 46, z)
        measured[:, 1] = y+dy*.44
        measured[:, 0] *= .974
        measured[:, 2] += 2.5
        p = mix(p, measured, weight)
        for ids in self.seams:
            p[ids] = p[ids].mean(axis=0)
        return p, np.array(center)
