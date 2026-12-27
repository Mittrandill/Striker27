"""Atlas seams, lash attachment, enamel, and orbital motion for the web rig."""
import numpy as np
from scipy.spatial import cKDTree
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
from casting import level
from project import ORIGIN, smooth


def components(tri, p):
    a = tri[:, [0, 1, 2]].ravel()
    b = tri[:, [1, 2, 0]].ravel()
    graph = coo_matrix((np.ones(len(b)), (a, b)), shape=(len(p), len(p)))
    _, idx = connected_components(graph, directed=False)
    return [np.flatnonzero(idx == k) for k in np.argsort(-np.bincount(idx))]


class Lids:
    def __init__(self, fit):
        x, y, z = fit.base.T
        u, v = fit.uv.T
        self.sides = []
        # Identify the two free margins of each lid. The inner socket loops
        # sit behind them on separate atlas islands.
        for side in (1, -1):
            bands = []
            for top in (True, False):
                candidate = ((v > .364) & (v < .38053)) if top else ((v >= .38053) & (v < .3895))
                anchor = []
                for a in np.arange(16.8, 48.2, .54):
                    use = np.flatnonzero(candidate & (z > 73) & (abs(x*side-a) < .96))
                    if len(use):
                        tag = y[use]*(-1 if top else 1) - .44*abs(x[use]*side-a)
                        anchor.append(use[tag.argmax()])
                bands.append(np.unique(anchor))
            active = (z > 63) & (x*side > 12) & (x*side < 54) & (y > 91) & (y < 137)
            self.sides.append((side, bands, np.flatnonzero(active)))
        up = (v < .38053) & ~fit.socket | fit.socket & (y > 109.6)
        w = np.where(up, smooth(.324, .3745, v), smooth(.420, .384, v))
        w[fit.socket] = 1
        self.up, self.mobility = up, w
        self.adj = fit.adj

    def close(self, p, eyes):
        result = np.zeros((len(p), 2))
        for (side, bands, use), (cx, cy, cz, radius) in zip(self.sides, eyes):
            x, y, z = p[use].T
            edge = []
            for rim in bands:
                key = rim[np.argsort(p[rim, 0])]
                edge.append(np.interp(x, p[key, 0], p[key, 1]))
            upper, lower = edge
            opening = np.clip(upper-lower, 0, 14)
            f = smooth(14, 23, side*x) * smooth(49, 42, side*x)
            # Keep cartilage thickness. Moving every point to a single
            # line would invert the folds and show sclera through the skin.
            amount = self.mobility[use]*f
            distance = np.where(self.up[use], -.814*opening-1.11, .186*opening+.26)
            dy = distance*amount
            # Rotate the margin around the underlying globe. Match the
            # change in apparent depth, including at the inner canthus.
            def front(height):
                return np.sqrt(np.maximum(18, (radius+1.6)**2-((x-cx)*.85)**2-((height-cy)*.95)**2))
            dz = np.clip(front(y+dy)-front(y), -.69, 2.84)
            dz += amount*(.63+.17*(self.up[use]))
            result[use] = np.stack([dy, dz], axis=1)
        for _ in range(2):
            result = result*.58 + (self.adj @ result)*.42
        return result


def attachments(f, buf):
    native = {}

    def part(name, xyz, uv, tri):
        info = {'pos': buf.add(xyz, '<f4'), 'uv': buf.add(uv, '<f4'), 'tri': buf.add(tri, '<u2')}
        native[name] = info
        return info

    # The eyeballs are rigid. Use their neutral topology and restore each
    # actor's actual centre and radius independently for the two sockets.
    for number, slot, name in ((0, 3, 'eyes'), (4, 2, 'eyes4'), (5, 2, 'eyes5')):
        lp, luv, lt = level(number, slot)
        rp, ruv, rt = level(number, slot+1)
        for eye in (lp, rp):
            eye -= (eye.max(0)+eye.min(0))*.5
            eye /= np.ptp(eye[:, 2])*.5
        part(name, np.vstack((lp, rp)), np.vstack((luv, ruv)), np.vstack((lt, rt+len(lp))))
    # Preserve a dark oral cavity even when an actor speaks at a distance.
    # Each local blend follows the corresponding tongue and lower teeth.
    for number, name in ((2, 'teeth'), (5, 'teeth4')):
        pos, uv, tri = level(number, 1)
        pos -= ORIGIN
        tri = tri[(pos[tri, 2].max(1) > 58) & (pos[tri, 1].max(1) > 21)]
        take, indices = np.unique(tri.ravel(), return_inverse=True)
        pos, uv, tri = pos[take], uv[take], indices.reshape(-1, 3)
        lower = (uv[:, 1] > .20) & (uv[:, 1] < .382)
        # Teeth are stiff. Only the tongue also deforms on a speaking beat.
        tongue = uv[:, 1] > .39
        lid = np.where(lower, 1., np.where(tongue, .76, 0.))
        delta = np.stack([pos[:, 0]*-.038*lid, -(.149*pos[:, 2]+6.1)*lid, -9.4*lid], axis=1)
        part(name, pos, uv, tri)['open'] = buf.add(delta, '<f4')

    # Each card attaches to the surface at a single root. All its vertices
    # follow the same eyelid, even while the lash tips curl outwards.
    pos, uv, tri = level(2, 6)
    pos -= ORIGIN
    x, y, z = f.base.T
    v = f.uv[:, 1]
    refs = np.zeros(len(pos), np.uint16)
    style = np.zeros((len(pos), 2))
    for card in components(tri, pos):
        q = pos[card]
        upper = np.mean(q[:, 1]) > 109
        lo, hi = (.368, .3748) if upper else (.385, .392)
        active = np.flatnonzero((v > lo) & (v < hi) & (z > 73) & (abs(x) < 49) & (abs(x) > 15))
        root = q[np.argsort(q[:, 2])[:2]].mean(0)
        i = active[cKDTree(f.base[active]).query(root)[1]]
        refs[card] = i
        style[card, 0] = np.clip((q[:, 2]-root[2])*.115, 0, 1)
        style[card, 1] = 1 if upper else -1
    lashes = part('lashes', pos-f.base[refs], uv, tri)
    lashes.update(roots=buf.add(refs, '<u2'), curl=buf.add(style, '<f4'))
    return native
