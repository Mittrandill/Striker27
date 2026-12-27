"""Bake local occlusion and thin skin from the fitted heads, in millimetres.

Run after pack_heads.py and pack_studio.py. Only NumPy and Numba are needed.
python tools/face_light.py [--samples 192] [--threads 4]
"""
import argparse
import gzip
import json
import math
from pathlib import Path
import struct
import time

import numpy as np
from numba import njit, prange, set_num_threads, get_num_threads


ROOT = Path(__file__).resolve().parents[1] / 'models' / 'people'


def load(name):
    data = gzip.decompress((ROOT / name).read_bytes())
    size, = struct.unpack_from('<I', data)
    obj = json.loads(data[4:4 + size])
    def points(ref, kind='<i2'):
        start, length = ref
        vals = np.frombuffer(data, kind, count=length // 2, offset=4 + size + start)
        return vals.reshape(-1, 3)
    return obj, points


def tree(base, faces):
    """One median split layout. Refit the bounds for each actual face."""
    centres = base[faces].mean(axis=1)
    nodes, order = [], []
    def split(rows):
        i = len(nodes)
        nodes.append(None)
        if len(rows) > 6:
            local = centres[rows]
            axis = np.argmax(np.ptp(local, axis=0))
            half = len(rows) // 2
            rows = rows[np.argpartition(local[:, axis], half)]
            split(rows[:half])
            split(rows[half:])
            nodes[i] = (len(nodes), -1, -1)
        else:
            nodes[i] = (i + 1, len(order), len(order) + len(rows))
            order.extend(rows)
    split(np.arange(len(faces)))
    return np.array(nodes, np.int32), faces[order]


@njit
def prepare(pos, tri, nodes):
    bounds = np.zeros((len(nodes), 6))
    normals = np.zeros_like(pos)
    data = np.zeros((len(tri), 9))
    for i in range(len(tri)):
        a, b, c = tri[i]
        d = pos[b] - pos[a]
        e = pos[c] - pos[a]
        data[i, 0:3] = pos[a]
        data[i, 3:6] = d
        data[i, 6:9] = e
        x, y, z = d[1]*e[2]-d[2]*e[1], d[2]*e[0]-d[0]*e[2], d[0]*e[1]-d[1]*e[0]
        scale = 1 / math.sqrt(x*x + y*y + z*z + 1.e-8)
        for vertex in tri[i]:
            normals[vertex, 0] += x*scale
            normals[vertex, 1] += y*scale
            normals[vertex, 2] += z*scale
    for n in range(len(nodes) - 1, -1, -1):
        end, a, b = nodes[n]
        if a == -1:
            l = n+1
            r = nodes[l, 0]
            for k in range(3):
                bounds[n, k] = min(bounds[l, k], bounds[r, k])
                bounds[n, k+3] = max(bounds[l, k+3], bounds[r, k+3])
        else:
            for k in range(3):
                lo, hi = 1.e10, -1.e10
                for j in range(a, b):
                    for v in tri[j]:
                        lo = min(lo, pos[v, k])
                        hi = max(hi, pos[v, k])
                bounds[n, k] = lo - .0001
                bounds[n, k+3] = hi + .0001
    return normals, data, bounds


@njit(fastmath=True)
def nearest(nodes, bounds, data, x, y, z, dx, dy, dz, limit):
    rx, ry, rz = 1/(dx+1.e-14), 1/(dy+1.e-14), 1/(dz+1.e-14)
    i = 0
    while i < len(nodes):
        x0, x1 = (bounds[i, 0]-x)*rx, (bounds[i, 3]-x)*rx
        y0, y1 = (bounds[i, 1]-y)*ry, (bounds[i, 4]-y)*ry
        z0, z1 = (bounds[i, 2]-z)*rz, (bounds[i, 5]-z)*rz
        near = max(0., min(x0,x1), min(y0,y1), min(z0,z1))
        far = min(limit, max(x0,x1), max(y0,y1), max(z0,z1))
        if far < near:
            i = nodes[i, 0]
            continue
        if nodes[i, 1] >= 0:
            for j in range(nodes[i, 1], nodes[i, 2]):
                ax, ay, az = data[j, 3], data[j, 4], data[j, 5]
                bx, by, bz = data[j, 6], data[j, 7], data[j, 8]
                hx, hy, hz = dy*bz-dz*by, dz*bx-dx*bz, dx*by-dy*bx
                det = ax*hx + ay*hy + az*hz
                if abs(det) < 1.e-9:
                    continue
                sx, sy, sz = x-data[j, 0], y-data[j, 1], z-data[j, 2]
                u = (hx*sx + hy*sy + hz*sz) / det
                if u < 0 or u > 1:
                    continue
                qx, qy, qz = sy*az-sz*ay, sz*ax-sx*az, sx*ay-sy*ax
                v = (dx*qx + dy*qy + dz*qz) / det
                if v < 0 or u + v > 1:
                    continue
                t = (bx*qx + by*qy + bz*qz) / det
                if .028 < t < limit:
                    limit = t
        i += 1
    return limit


@njit(parallel=True, fastmath=True)
def bake(pos, tri, nodes, samples):
    normals, data, bounds = prepare(pos, tri, nodes)
    out = np.zeros((len(pos), 2))
    for i in prange(len(pos)):
        x, y, z = pos[i]
        nx, ny, nz = normals[i]
        norm = math.sqrt(nx*nx+ny*ny+nz*nz)
        if norm < .001:
            continue
        nx, ny, nz = nx/norm, ny/norm, nz/norm
        # Orthonormal basis around the surface normal.
        sx, sy, sz = (-ny, nx, 0.) if abs(nz) < .89 else (0., -nz, ny)
        scale = 1 / math.sqrt(sx*sx+sy*sy+sz*sz)
        sx, sy, sz = sx*scale, sy*scale, sz*scale
        tx, ty, tz = ny*sz-nz*sy, nz*sx-nx*sz, nx*sy-ny*sx
        a, b = 0., 0.
        for k in range(samples):
            phi = (k+.37)*2.3999632297 + (i%29)*.21666156
            u = (k+.5) / samples
            s, t, h = math.sqrt(u)*math.cos(phi), math.sqrt(u)*math.sin(phi), math.sqrt(1.-u)
            dx = s*sx+t*tx+h*nx
            dy = s*sy+t*ty+h*ny
            dz = s*sz+t*tz+h*nz
            # Cosine-weighted visibility for the sockets, lip crease and pinna.
            hit = nearest(nodes, bounds, data, x+.19*nx, y+.19*ny, z+.19*nz, dx, dy, dz, 32.)
            a += max(0., 1-hit/32.)**1.27
            if k % 2 == 0:
                # Look into the surface. Thin folds admit warm backlight.
                hit = nearest(nodes, bounds, data, x-.29*nx, y-.29*ny, z-.29*nz, -dx, -dy, -dz, 13.)
                b += max(0., 1-hit/13.)**1.46
        out[i, 0] = a / samples
        out[i, 1] = b * 2 / samples
    return out


def main():
    p = argparse.ArgumentParser()
    p.add_argument('--samples', type=int, default=192)
    p.add_argument('--threads', type=int, default=4)
    p.add_argument('--preview', action='store_true')
    args = p.parse_args()
    assert args.samples > 1 and args.samples % 2 == 0
    set_num_threads(min(get_num_threads(), args.threads))
    heads, points = load('heads.gz')
    studio, extra = load('studio.gz')
    source = heads['meshes']['skin']
    base = points(source['base']).astype(float)
    faces = points(source['index'], '<u2')
    nodes, tri = tree(base, faces)
    actors = {}
    for i, obj in enumerate(studio['faces']):
        actors['p'+str(i)] = extra(obj['points']['skin']).astype(float)
    for key, recipe in heads['people'].items():
        change = next(row[3] for row in recipe['parts'] if row[0] == 'head')
        actors[key] = base + points(change) if change else base
    started = time.time()
    tiles = []
    for key, data in actors.items():
        field = bake(data*.02, tri, nodes, args.samples)
        assert np.isfinite(field).all() and np.max(field) <= 1.0001, (key, np.nanmin(field), np.nanmax(field), np.isnan(field).sum(axis=0))
        if args.preview:
            print(key, np.percentile(field, [0,25,50,75,95,99,100], axis=0))
            for vertex in [2361, 3402, 3431, 2670, 2694, 2595, 3192, 4360, 4199]:
                print(vertex, (data[vertex]*.02).round(1), field[vertex].round(3))
            return
        tiles.append(np.round(255*field).astype(np.uint8).tobytes())
        if len(tiles) in (1, 3) or len(tiles) % 20 == 0:
            print(len(tiles), '/', len(actors), round(time.time()-started, 1), flush=True)
    header = json.dumps(dict(keys=list(actors), count=len(base)), separators=(',',':')).encode()
    output = struct.pack('<I', len(header)) + header + b''.join(tiles)
    packed = gzip.compress(output, compresslevel=9, mtime=0)
    (ROOT/'shade.gz').write_bytes(packed)
    print(len(tiles), len(packed), 'bytes', round(time.time()-started, 1), 's')


if __name__ == '__main__':
    main()
