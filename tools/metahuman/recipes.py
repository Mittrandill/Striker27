"""Make repeatable MetaHuman sculpt requests from the game's existing casting.
Base head choices remain distinct, independent of changes to hair or clothes.
"""
from argparse import ArgumentParser
import json
import numpy as np
from casting import Cast, OUT

# Sculpt direction for each of the sixteen saved head bases. Millimetres,
# positive values mean wider or longer. Keep the IDs aligned with player-style.
BASES = [
    # jaw   chin   cheek   tip   brow   eyes   lips   chin Z
    ( 1.7,   .4,     .5,   .8,    .3,    .1,   .2,     .3),
    ( 2.2,  1.4,   -3.4,  4.2,  -1.7,   -.6,  -.8,    3.6),
    (-4.2,   .8,     .8, -2.1,   2.9,   1.1,  1.2,   -1.4),
    ( 7.1, -1.2,    2.3,  1.0,  -2.4,   -.4,  -.6,    1.3),
    ( 5.4,  2.8,   -1.7,  3.8,   1.9,   -.8,  -.4,    -.5),
    (-6.3,  3.2,   -2.6,   .2,   2.1,    .4,  -.7,   -3.6),
    ( 2.2, -4.7,    4.3, -3.6,   1.3,   1.1,  1.9,   -2.3),
    ( 5.7,  3.3,   -3.3,  1.1,  -2.3,  -1.2,   .9,    4.5),
    (-3.5,  7.8,   -2.5,  3.5,   1.6,    .4,  -.8,    1.2),
    (-4.8,  3.7,    -.2,  1.3,   2.4,    .7,   .6,    3.1),
    (-5.3, -1.6,    2.1, -3.1,    .3,   1.0,   .8,     .8),
    (  .2, -1.3,    1.1, -5.0,   1.4,   -.9,  1.7,   -2.4),
    ( 6.9,  1.9,    5.6,   .6,   -.6,    .7,   .4,    1.0),
    ( 1.2,  3.9,   -2.0,  5.5,  -2.6,    .3,  1.4,    2.4),
    (-1.1, -3.6,    4.1, -1.9,   3.5,   1.4,  2.1,    -.9),
    ( 4.1,  2.1,   -1.7,  2.4,  -1.5,   -.3,   .8,    2.1),
]


def variations(cast, key):
    p = cast.points(key)
    face = cast.profiles[key]
    f = float(face.get('female', False))
    age = np.clip((face.get('age', 21)-25) / 45, -.1, 1)
    editor = key.startswith('p')
    seed = int(key[1:])+1212 if editor else int(key)
    r = np.random.default_rng(40027 + seed).uniform(-1, 1, 24)
    width = np.clip(p[:, 0].max() - (91-6.3*f), -9, 9)
    height = np.clip((cast.eye_line(key)-p[1796, 1]) - (108.4-13.2*f), -9, 9)
    nose = np.clip(p[:, 2].max() - (123-3.8*f), -8, 8)
    eyes = np.clip((p[2361, 0]+p[2309, 0])*.5-(33.1-3.3*f), -3.2, 3.2)
    aperture = np.clip(p[3402, 1]-p[3431, 1]-(8+.6*f), -1.8, 1.8)
    mouth = np.clip(p[2694, 0] - (24-2.8*f), -4, 4)
    if editor:
        jaw, length, cheek, tip, brow, lid, lips, profile = BASES[int(key[1:])]
        jaw += .16*width
        length += .19*height
        tip += .19*nose
        lid += .31*aperture
    else:
        jaw = .58*width + r[0]*5.2 - 4.7*f + age*1.2 + 1.4
        length = .57*height + r[1]*3.7 - f*3.1 + 1.0
        cheek = .41*width + r[2]*4.8 + f*1.5 - age*1.9
        tip = .48*nose + r[3]*3.8 - f*1.9 + age*1.4
        brow = r[4]*3.2 + 2.8*f - .55 - age*1.2
        lid = .76*aperture + r[5]*.94 + f*.71 - age*1.51
        lips = r[6]*2.2 + .86*f - age*1.26
        profile = r[7]*4.6 - f*1.4
    jaw = np.clip(jaw, -8.8, 8)
    length = np.clip(length, -8, 8)
    cheek = np.clip(cheek, -6.5, 7)
    brow = np.clip(brow, -4, 6)
    tip = np.clip(tip, -6.5, 6.5)
    lid = np.clip(lid, -1.95, 1.6)
    lips = np.clip(lips, -2.4, 2.7)
    d = np.zeros((79, 3))

    def pair(left, right, x=0, y=0, z=0, tilt=0):
        # The MetaHuman editor runs a local fit, including the surrounding
        # landmarks. Retain small individual asymmetries on the two halves.
        d[left] = -x, y+tilt, z
        d[right] = x, y-tilt, z

    # Jaw, chin and cheek plane
    pair(1, 28, jaw, -.45*length, .71*cheek+r[8]*3)
    pair(2, 29, .71*jaw+.19*cheek, -.64*length, cheek*.82)
    pair(55, 21, .58*jaw+.18*width, -.42*length, r[8]*2.7)
    pair(63, 43, .67*jaw+.89*r[8], -length, profile*.58)
    pair(3, 30, .46*jaw+1.82*r[8], -.93*length, profile)
    d[62] = r[9]*1.04, -length, profile
    d[8] = 0, -length*.69, .43*profile
    d[4] = .7*r[9], -.52*length, profile*.62
    pair(66, 23, .64*cheek+1.9*r[10], r[11]*5.1+1.7*f, .8*cheek+1.4*f, r[8]*.9)
    pair(58, 41, .46*width+1.9*r[11], r[10]*2.1, .46*cheek)
    pair(70, 74, r[10]*1.86, r[11]*1.9, .58*cheek+1.63*f)
    pair(11, 17, .32*cheek+.38*jaw, -.3*length, .55*cheek-.7*age)
    # Eyelids, orbit and brow
    spacing = .74*eyes + 1.42*r[12]
    depth = r[13]*2.6 + .71*f
    spread = r[14]*2.3 - .16 + 1.04*f
    slant = r[15]*2.71 + .57*f
    pair(33, 19, spacing-.35*spread, -.3*slant, depth, r[6]*.3)
    pair(22, 18, spacing+.67*spread, .72*slant, depth, r[6]*.3)
    pair(44, 20, spacing, lid, depth, r[6]*.36)
    pair(53, 37, spacing, -.85*lid, depth)
    pair(51, 35, spacing, lid+slant*.28+.26*brow, depth)
    pair(52, 36, spacing, lid-slant*.28+.26*brow, depth)
    pair(57, 40, .34*spacing, -.27*slant, .71*depth)
    arch = 2.44*r[16]
    pair(77, 24, .43*spacing, brow-.56*arch, depth*.52+1.68-3.4*f, .91*r[0])
    pair(10, 26, .38*spacing, brow+.48*arch, depth*.43+1.52-3.2*f, r[0])
    pair(78, 25, .31*width, brow+.68*arch, depth*.42, .81*r[0])
    d[59] = 0, .61*brow, 1.2+depth*.56-3.8*f
    pair(71, 75, .24*width+r[1]*2.1, .6*brow, .24*depth)
    pair(0, 27, .21*width+r[1]*2.1, .39*brow, r[15]*1.8)
    d[7] = 0, 1.52*r[17], 2.71*r[15]
    # Bridge, alae and tip
    bridge = r[17]*3.31+tip*.24-f*.8
    down = r[18]*3.53+length*.24 - 1.6*f + age*1.1
    d[6] = .8*r[9], -.36*down, bridge
    d[64] = 1.62*r[9], -down, tip
    d[65] = .93*r[9], -.79*down, tip*.54
    pair(67, 45, r[19]*3.64+.12*width-.81*f, -.61*down, tip*.49+.71*r[14], .43*r[0])
    # Philtrum, nasolabial folds, upper and lower vermilion
    span = mouth*.72+r[20]*2.22
    level = (p[2670, 1]-48-1.56*f)*.49-.38*length-.29*down
    pout = r[21]*2.27+.63*f
    d[5] = .38*r[9], level+lips*.78, pout+lips*.61
    d[50] = .48*r[9], level-lips*.73, pout+lips*.67
    pair(9, 16, .41*span, level-lips*.86, pout+.49*lips)
    pair(47, 31, .64*span, level+lips*.48, pout+.38*lips)
    pair(48, 32, span, level+1.93*r[22]-.79*age, pout*.71, r[4]*.94)
    pair(49, 34, .58*span, level-.46*lips, pout+.63*lips)
    # Pinna and tragus
    pair(54, 38, r[23]*3.65+width*.41, -r[13]*3.43-1.6*age, 3.48*r[20])
    pair(56, 39, r[23]*3.19+width*.44, r[13]*3.43, 3.51*r[20])
    pair(69, 73, .38*width, r[7]*1.41, 1.94*r[20])
    return dict(id=key, delta=d.round(4).tolist(), steps=[1.28, 1.23, 1.13])


def main():
    parser = ArgumentParser()
    parser.add_argument('ids', nargs='*')
    args = parser.parse_args()
    c = Cast()
    keys = args.ids or c.profiles.keys()
    jobs = [variations(c, key) for key in keys]
    (OUT/'jobs.json').write_text(json.dumps(jobs, separators=(',', ':')))
    print('MetaHuman landmark sets', len(jobs))


if __name__ == '__main__':
    main()
