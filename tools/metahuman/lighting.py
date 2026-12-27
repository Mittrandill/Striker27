"""Cache per-vertex visibility and thickness using Striker 27's existing ray baker."""
import argparse
from pathlib import Path
import sys
import time
import zlib
import numpy as np
from casting import Cast, OUT
from project import Fit

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from face_light import bake, tree, set_num_threads


def illumination_key(positions):
    return f'{zlib.crc32(positions.astype("<f4").tobytes()):08x}'


def save(f, positions, tree_data, samples):
    values = bake(positions, tree_data[1], tree_data[0], samples)
    if not np.isfinite(values).all():
        raise ValueError('Bad visibility measurement')
    # Suppress the noise of the discrete ray pattern but leave narrow
    # creases intact. Use a tighter spatial pass at both eyelid margins.
    smooth = f.adj @ values
    field = .72*values + .28*smooth
    path = OUT/'shade'/f'{illumination_key(positions)}-{samples}.npy'
    np.save(path, np.rint(np.clip(field, 0, 1)*255).astype(np.uint8))
    return path


def lookup(positions, samples):
    path = OUT/'shade'/f'{illumination_key(positions)}-{samples}.npy'
    return np.load(path) if path.is_file() else None


def main():
    p = argparse.ArgumentParser()
    p.add_argument('--samples', type=int, default=128)
    p.add_argument('--threads', type=int, default=4)
    p.add_argument('keys', nargs='*')
    args = p.parse_args()
    set_num_threads(args.threads)
    start = time.perf_counter()
    folder = OUT/'shade'
    folder.mkdir(exist_ok=True)
    c = Cast()
    f = Fit(c)
    acceleration = tree(f.base, f.tri)
    todo = args.keys or list(c.profiles)
    for i, key in enumerate(todo):
        pos, _ = f.shape(key)
        if lookup(pos, args.samples) is None:
            save(f, pos, acceleration, args.samples)
        if len(todo) < 41 or i % 10 == 0 or i == len(todo)-1:
            print(i+1, len(todo), key, 'elapsed', round(time.perf_counter()-start, 2), flush=True)


if __name__ == '__main__':
    main()
