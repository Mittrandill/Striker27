"""Pack the local experiment. Epic's GLBs and .uassets never go in the web directory."""
import argparse
from base64 import b64encode
import gzip
import json
import struct
import numpy as np
from scipy.spatial import cKDTree
from casting import Cast, OUT, LAB, ASSETS, level
from project import Fit, ORIGIN, near_triangles, smooth, mix, stitch_groups
from lighting import lookup
from anatomy import Lids, attachments
from sizing import neckline, body, border

U16 = '<u2'
I16 = '<i2'
F32 = '<f4'


class Buffer:
    def __init__(self):
        self.bytes = bytearray()

    def add(self, data, dtype=None):
        if dtype:
            data = np.asarray(data, dtype=dtype).tobytes()
        self.bytes.extend(bytes((-len(self.bytes)) % 4))
        ref = [len(self.bytes), len(data)]
        self.bytes.extend(data)
        return ref

    def assemble(self, header):
        meta = json.dumps(header, separators=(',', ':')).encode()
        meta += b' ' * ((-len(meta)) % 4)
        return struct.pack('<I', len(meta)) + meta + self.bytes


def rig(f):
    """Local expression controls, with separate lips and articulating eyelids."""
    x, y, z = f.base.T
    a = np.abs(x)
    # Eyelid trajectories depend on each sculpt's orbital radius.
    # Lids.close() bakes them independently later in the pack step.
    expressions = np.array([f.transfer(m) for m in f.cast.morph[1:]])
    # A finite opening around the mouth, spreading towards the chin.
    k = smooth(32, 9, a)
    outside = smooth(87, 101, z)
    upper_lip = f.upper * f.lips * outside
    lower_lip = f.lower * f.lips * outside
    jaw = expressions[0]
    jaw[:, 1] = mix(jaw[:, 1:2], -1.+2.87*k[:, None], upper_lip)[:, 0]
    jaw[:, 2] = mix(jaw[:, 2:], -1.3-.5*k[:, None], upper_lip)[:, 0]
    jaw[:, 1] = mix(jaw[:, 1:2], -9.-16.4*k[:, None], lower_lip)[:, 0]
    jaw[:, 2] = mix(jaw[:, 2:], -4.6-6.4*k[:, None], lower_lip)[:, 0]
    # The mouth cavity has its own UV island. Do not pull its upper seam
    # downwards by smoothing between the two lip loops in 3D.
    jaw[f.throat & f.upper] = [0., 0., -1.6]
    jaw[f.throat & ~f.upper] = [0., -24., -11.]
    grin = expressions[1]
    grin[:, 1] += smooth(5, 21, a)*smooth(53, 21, a)*smooth(14, 35, y)*smooth(62, 41, y)*smooth(65, 95, z)*1.5
    for i, delta in enumerate(expressions):
        for _ in range(3 if i != 0 else 1):
            delta[:] = .41*delta+.59*(f.adj @ delta)
        delta[f.neck > .985] = 0
        for ids in f.seams:
            delta[ids] = delta[ids].mean(axis=0)
    return expressions


def make_levels(buf, f):
    lods = []
    tree = cKDTree(f.base)
    marks = {k: f.base[v] for k, v in f.feature.items()}
    for number in (0, 2, 4, 5):
        if number == 0:
            tri, base = f.tri, f.base
            link = None
        else:
            p, uv, tri = level(number)
            p -= ORIGIN
            tri = neckline(p, uv, tri, number)
            keep, remap = np.unique(tri.ravel(), return_inverse=True)
            tri = remap.reshape(-1, 3)
            base = p[keep]
            if number == 2:
                dist, index = tree.query(base)
                # LOD2 retains original vertices except at the cut collar.
                if dist[base[:, 1] > 20].max() > .09:
                    raise ValueError('LOD2 no longer shares the LOD0 vertices')
                link = dict(sample=buf.add(index, U16))
            else:
                # Transfer the *evaluated* expression rig and face id, not
                # a separate generic head. Use the same three samples for
                # colour, eyelid motion, beard density and slider movement.
                proj = near_triangles(base, f.base, f.tri)
                link = dict(sample=buf.add(proj.indices, U16),
                            weight=buf.add(np.rint(proj.weights[:, :2]*65535), U16))
        # Duplicate vertices along the UV rim of each level remain split
        # for texture sampling only. Retain the groups for shared normals.
        seams = [i for group in stitch_groups(base) for i in (len(group), *group)]
        near = cKDTree(base)
        features = {k: int(near.query(p)[1]) for k, p in marks.items()}
        lods.append(dict(level=number, size=len(base), index=buf.add(tri, U16),
                         features=features, seams=buf.add(seams, U16),
                         rim=buf.add(border(base, tri), U16), **(link or {})))
        print('LOD', number, len(base), 'vertices', len(tri), 'triangles')
    return lods


def shared(f, buf):
    ref, _ = f.shape('p0')
    expressions = rig(f)
    common = dict(
        levels=make_levels(buf, f),
        count=len(ref),
        base=buf.add(ref, F32),
        atlas=buf.add(np.rint(65535*f.maps), U16),
        morphs=[buf.add(np.rint(d*300), I16) for d in expressions],
        epicUV=buf.add(np.rint(f.uv*65535), U16),
        native=attachments(f, buf),
        control=buf.add(f.transfer.indices, U16),
        blend=buf.add(np.rint(f.transfer.weights[:, :2]*65535), U16))
    return common, ref


def delta_stream(pos, ref, shade, closed):
    # A signed 0.005 mm step is smaller than the lip and eyelid contours.
    # The reference and all expressions are shared by every identity.
    change = np.rint((pos-ref)*200)
    assert np.max(abs(change)) < 32767
    delta = change.astype(I16)
    diff = np.diff(delta, axis=0, prepend=np.zeros((1, 3), dtype=I16))
    var = ((diff << 1) ^ (diff >> 15)).astype(U16)
    values = np.concatenate((var.astype('u1').T, (var >> 8).astype('u1').T, shade.T))
    motion = np.rint(np.clip(closed.T*9.3, -127, 127)).astype('i1')
    return gzip.compress(values.tobytes()+motion.tobytes(), compresslevel=5, mtime=0)


def pack(args):
    c = Cast()
    f = Fit(c)
    common = Buffer()
    rig, ref = shared(f, common)
    data = Buffer()
    lids = Lids(f)
    table = dict(version=2, common=data.add(gzip.compress(common.assemble(rig), compresslevel=6, mtime=0)), people={})
    table['maps'] = {k: data.add((OUT/'maps'/(k+'.png')).read_bytes()) for k in
                     ['enamel', 'sclera', 'irisA', 'irisC', 'irisF', 'dermis', 'zones', 'tint', 'curl', 'fine']}
    for i, name in enumerate(args.keys or c.profiles):
        p, eyes = f.shape(name)
        ao = lookup(p, args.samples)
        if ao is None:
            if args.preview:
                ao = lookup(ref, args.samples)
            if ao is None:
                raise ValueError(f'Missing lighting pass for {name}')
        # The visibility pass has independent samples on each UV chart.
        # Join at the geometric seam before interpolation into the lower LODs.
        ao = ao.copy()
        for ids in f.seams:
            ao[ids] = np.rint(ao[ids].mean(axis=0))
        stream = delta_stream(p, ref, ao, lids.close(p, eyes))
        table['people'][name] = dict(points=data.add(stream), eyes=eyes.round(5).tolist(),
                                    form=body(name, bool(c.profiles[name].get("female")))[1])
        if i % 40 == 0:
            print(i+1, name, 'compressed bytes', len(stream))
    blob = data.assemble(table)
    if args.preview:
        (LAB/'faces.js').write_text("globalThis.strikerMetaHuman='" + b64encode(blob).decode('ascii') + "'\n")
    else:
        assert len(table['people']) == len(c.profiles)
        (ASSETS/'metahuman.bin').write_bytes(blob)
    print(len(table['people']), 'fitted faces in', len(blob), 'bytes')


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--samples', type=int, default=192)
    parser.add_argument('--preview', action='store_true')
    parser.add_argument('keys', nargs='*')
    pack(parser.parse_args())
