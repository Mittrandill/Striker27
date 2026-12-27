"""Pack fit deltas for a player's face, in the topology of heads.gz.

Only fitted measurements are shipped. No archive, new skin image, proxy
topology, or expression is duplicated in the game.
"""
import argparse
import gzip
import json
import struct
from pathlib import Path

import numpy as np

from pack_heads import Source, Pack, Portrait, cuts


# Modifier IDs are part of a save. Each entry has two independently drawn
# extremes, not a single delta mirrored about the rest pose.
def modifier(path, amount, ends='decr incr'):
    return [(path, amount, ends.split())]


def vertical(path, amount):
    return modifier(path, amount, 'down up')


axes = {
    'fullness': modifier('head/head-fat', .86),
    'temples': modifier('forehead/forehead-temple', .69),
    'cheeks': modifier('cheek/@-cheek-volume', .85),
    'cheekbones': modifier('cheek/@-cheek-bones', .82),
    'cheekHeight': vertical('cheek/@-cheek-trans', .84),
    'jaw': modifier('chin/chin-bones', .76) + modifier('chin/chin-jaw-drop', .38),
    'chinWidth': modifier('chin/chin-width', .82),
    'chinLength': modifier('chin/chin-height', .54),
    'chinDepth': modifier('chin/chin-prominent', .84),
    'cleft': modifier('chin/chin-cleft', .9),
    'noseLength': modifier('nose/nose-scale-vert', .89),
    'noseWidth': modifier('nose/nose-scale-horiz', 1.04),
    'noseDepth': modifier('nose/nose-scale-depth', .95),
    'bridge': modifier('nose/nose-curve', .92, 'concave convex') + modifier('nose/nose-hump', .57),
    'tip': vertical('nose/nose-point', .92),
    'tipWidth': modifier('nose/nose-point-width', 1.0),
    'nostrils': modifier('nose/nose-nostrils-width', 1.0),
    'mouthWidth': modifier('mouth/mouth-scale-horiz', .98),
    'mouthHeight': vertical('mouth/mouth-trans', .68),
    'upperLip': modifier('mouth/mouth-upperlip-height', .69) + modifier('mouth/mouth-upperlip-volume', .8),
    'lowerLip': modifier('mouth/mouth-lowerlip-height', .65) + modifier('mouth/mouth-lowerlip-volume', .81),
    'cupid': modifier('mouth/mouth-cupidsbow', .88),
    'corners': vertical('mouth/mouth-angles', .82),
    'eyeSize': modifier('eyes/@-eye-scale', .88),
    'eyeHeight': modifier('eyes/@-eye-height2', .48),
    'eyeSpace': modifier('eyes/@-eye-trans', .84, 'in out'),
    'eyeTilt': vertical('eyes/@-eye-corner2', .84),
    'browHeight': vertical('eyebrows/eyebrows-trans', .83),
    'browAngle': vertical('eyebrows/eyebrows-angle', .82),
    'earSize': modifier('ears/@-ear-scale', .85),
    'earHeight': vertical('ears/@-ear-trans', .85),
    'earAngle': modifier('ears/@-ear-wing', .84),
    'earTilt': modifier('ears/@-ear-rot', .8, 'backward forward'),
    'earLobe': modifier('ears/@-ear-lobe', .88),
}

# Eleven new neutral foundations are deliberately independent of the skin
# swatch and hairstyle. Five more retain the old player's exact bone structure.
# All personal adjustments start at zero after picking a foundation.
#                  mix A/B,  silhouette    width, height, cheek,  chin, nose, eye, lip
foundations = [
    (.07, .14, 'rectangular',       1.00, 1.00, .33, .22, .18, .06, .14),
    (.15, .62, 'diamond',            .99, 1.02, .54,-.17, .29, .19, .33),
    (.76, .06, 'oval',              1.03,  .98, .24,-.26,-.34,-.12,-.09),
    (.21, .12, 'square',            1.04,  .97,-.21, .36, .04, .22, .25),
    (.04, .89, 'invertedtriangular', .98, 1.02, .12,-.12, .11,-.28, .50),
    (.11, .03, 'oval',               .97, 1.03, .26,-.35, .48, .13,-.15),
    (.35, .28, 'round',             1.02,  .98, .49, .13, .09, .32, .38),
    (.49, .09, 'triangular',        1.01, 1.02,-.26, .33, .16,-.05, .01),
    (.14, .46, 'rectangular',        .97, 1.03,-.14, .50,-.13,-.18, .65),
    (.83, .13, 'diamond',            .99,  .98, .38,-.07, .12, .17, .05),
    (.03, .31, 'invertedtriangular',1.02, 1.00,-.23, .18, .51,-.05, .17),
]
legacy = [95, 88, 102, 103, 109]


def designed(src, index, params):
    a, b, shape, w, h, cheek, chin, nose, eye, lip = params
    face = Portrait(src, {'id': 95, 'age': 22, 'skin': 1, 'hair': 0})
    face.p = sum(weight * src.human('male', name) for name, weight in
                 (('caucasian', 1-a-b), ('asian', a), ('african', b)))
    face.p += .72 * src.target('head/head-' + shape)
    for key, value in [('cheekbones',cheek), ('chinWidth',chin), ('noseDepth',nose),
                       ('eyeSize',eye), ('upperLip',lip), ('lowerLip',lip),
                       ('browHeight',.12), ('corners',.1)]:
        face.p += abs(value) * movement(src, key, int(value > 0))
    face.scale = np.array([.104*w, .0998*h, .102])
    eyes = src.proxy('high-poly').fit(face.p)
    face.center = np.array([0, eyes[:,1].mean(), eyes[:,2].max()])
    face.level = .111
    face.offset = np.array([0, face.level, .094])
    face.tilt = (.0013, -.001, .0005)[index % 3]
    face.axis, face.volume = 0, 1
    return face


def movement(src, key, end):
    return sum(weight * src.target(path.replace('@', side) + '-' + suffix[end])
               for path, weight, suffix in axes[key]
               for side in (('l','r') if '@' in path else ('',)))


# 20 microns per integer for rest positions. Finer steps for small deltas
# keep the seam vertices of the lips and eyelids in register.
def measure(points, factor=50000):
    scaled = np.rint(points * factor)
    assert np.abs(scaled).max() < 32768
    return scaled.astype('<i2')


def build(src, output):
    pack = Pack(src, None)
    parts = {'skin':'head','high-poly':'eyes','teeth_base':'teeth','eyelashes01':'lashes'}
    parts.update({f'eyebrow{i:03}':'brows' for i in range(1,13)})
    parts.update({cuts[item]:'hair' for item in ('part','crop','taper','buzz','bow','pony')})
    for key, kind in parts.items():
        pack.build(key, kind)
    # Keep the exact vertex order from the main pack, discard that pack's
    # copies of triangle lists, textures and animation morphs.
    pack.blobs.clear()
    pack.length = 0
    faces = []
    for i in range(len(foundations) + len(legacy)):
        if i < len(foundations):
            p = designed(src, i, foundations[i])
        else:
            code = legacy[i - len(foundations)] - 88
            p = Portrait(src, {'id':88+code, 'age':22, 'skin':code//7, 'hair':code%7})
        points = {}
        for name, kind in parts.items():
            ids = pack.shapes[name]
            if kind == 'head':
                pos = p.skull(p.to_local(p.p[ids]), pack.reference[ids])
                cap = pack.put(p.scalp(pos))
            else:
                pos = p.to_local(src.proxy(name).fit(p.p)[ids])
                if kind == 'hair':
                    pos = p.style(pos)
                if kind == 'brows':
                    pos[:,2] += .0008
                    pos[:,1] += .002
            points[name] = pack.put(measure(pos))
        faces.append(dict(points=points, scalp=cap, level=round(p.level,5),
                          scale=p.scale.round(5).tolist(), axis=round(p.axis,5),
                          volume=round(p.volume,4), flip=p.mirror<0))

    # Fit each proxy on the deformed surface as well as the neutral one.
    # The eyes, teeth, brows and lashes therefore follow their own anchors.
    rest = src.human('male')
    ids = pack.shapes['skin']
    mask = 1 - np.clip((7.41-rest[ids,1])/.68,0,1)*np.clip((1.27-rest[ids,2])/.29,0,1)
    targets = {}
    for axis in axes:
        targets[axis] = []
        for sign in [0,1]:
            delta = movement(src, axis, sign)
            changes = {}
            for name, kind in parts.items():
                take = pack.shapes[name]
                if kind == 'head':
                    shift = delta[ids] * mask[:,None]
                elif kind == 'hair' and axis not in ('fullness','temples'):
                    continue
                else:
                    proxy = src.proxy(name)
                    shift = (proxy.fit(rest+delta) - proxy.fit(rest))[take]
                if np.abs(shift).max() < .00017:
                    continue
                # Skip unused leading and trailing vertices.
                quant = measure(shift, 30000).ravel()
                index = quant.nonzero()[0]
                start, end = int(index[0]), int(index[-1]) + 1
                changes[name] = [start, *pack.put(quant[start:end])]
            assert 'skin' in changes, axis
            targets[axis].append(changes)
    header = json.dumps(dict(version=1,faces=faces,targets=targets), separators=(',',':')).encode()
    header += b' '*(-len(header)%4)
    data = struct.pack('<I',len(header)) + header + b''.join(pack.blobs)
    compressed = gzip.compress(data, compresslevel=7, mtime=0)
    Path(output).write_bytes(compressed)
    print(len(faces),'foundations,',len(targets),'axes,',len(data),'raw,',len(compressed),'packed bytes')


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    for arg in ('archive','system','hair'):
        parser.add_argument(arg)
    parser.add_argument('--out', default='models/people/studio.gz')
    args = parser.parse_args()
    build(Source(args.archive,args.system,args.hair),args.out)
