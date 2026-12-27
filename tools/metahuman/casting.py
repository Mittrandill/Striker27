"""Local paths, units and geometry readers for the optional casting pass."""
from pathlib import Path
import gzip
import json
import struct
import numpy as np

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / 'tests' / 'captures' / 'epic-lab'
OUT = LAB / 'export'
SCULPTS = OUT / 'cast'
ASSETS = ROOT / 'models' / 'people'
OUT.mkdir(parents=True, exist_ok=True)


def unpack(name):
    raw = gzip.decompress((ASSETS / (name + '.gz')).read_bytes())
    offset = 4 + struct.unpack_from('<I', raw)[0]
    info = json.loads(raw[4:offset])

    def data(ref, dtype='<i2'):
        start, n = ref
        return np.frombuffer(raw, dtype, count=n // np.dtype(dtype).itemsize, offset=offset + start)

    return info, data


class Cast:
    def __init__(self):
        heads, self.h = unpack('heads')
        atelier, self.a = unpack('studio')
        self.profiles = {f'p{k}': face for k, face in enumerate(atelier['faces'])}
        self.profiles.update(heads['people'])
        self.mesh = heads['meshes']
        head = self.mesh['skin']
        self.uv = self.h(head['uv'], '<f4').reshape(-1, 2).astype(float)
        self.tri = self.h(head['index'], '<u2').reshape(-1, 3)
        self.morph = np.stack([self.h(head['morphs'][str(i)]).reshape(-1, 3) for i in range(5)]).astype(float) / 300

    def points(self, key, part='skin'):
        cfg = self.profiles[key]
        if 'points' in cfg:
            p = self.a(cfg['points'][part])
        else:
            item = next(t for t in cfg['parts'] if t[1] == part)
            p = self.h(self.mesh[part]['base']).astype(float)
            if item[3]:
                p += self.h(item[3])
        return p.reshape(-1, 3) * .02

    def eye_line(self, key):
        return 1000 * self.profiles[key]['level']


def geometry(path, part=0):
    """Read one uncompressed Unreal GLB primitive, preserving seams and vertex IDs."""
    raw = path.read_bytes()
    magic, version, length, n, chunk = struct.unpack_from('<4sIII4s', raw)
    assert (magic, version, length, chunk) == (b'glTF', 2, len(raw), b'JSON')
    info = json.loads(raw[20:20+n])
    prim = info['meshes'][0]['primitives'][part]

    def get(i):
        desc = info['accessors'][i]
        view = info['bufferViews'][desc['bufferView']]
        dtype = {5121: '<u1', 5123: '<u2', 5125: '<u4', 5126: '<f4'}[desc['componentType']]
        size = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4}[desc['type']]
        width = np.dtype(dtype).itemsize
        pos = 28 + n + view.get('byteOffset', 0) + desc.get('byteOffset', 0)
        stride = view.get('byteStride', size*width)
        return np.ndarray((desc['count'], size), dtype, raw, pos, strides=(stride, width)).copy()

    values = {k: get(i) for k, i in prim['attributes'].items()}
    return values['POSITION'].astype(float)*1000, values['TEXCOORD_0'].astype(float), get(prim['indices']).reshape(-1, 3)


def read_fit(name):
    return np.fromfile(SCULPTS / (name + '.xyz'), '<f4').reshape(-1, 3).astype(float)[:, [0, 2, 1]] * 10


def level(index, part=0):
    return geometry(SCULPTS / f'lod{index}.glb', part)


def neutral(key):
    return np.array(json.loads((SCULPTS / (key + '.json')).read_text()))[:, [0, 2, 1]] * 10
