"""Read the original, uncompressed CC0 rigged GLBs, in metres."""
from pathlib import Path
import json
import numpy as np


def source(folder, name):
    buf=(Path(folder)/(name+'.glb')).read_bytes()
    size=int.from_bytes(buf[12:16],'little')
    model=json.loads(buf[20:20+size])
    data=memoryview(buf)[28+size:]

    def view(i):
        meta=model['bufferViews'][i]
        start=meta.get('byteOffset',0)
        return data[start:start+meta['byteLength']],meta.get('byteStride')

    def attribute(i):
        a=model['accessors'][i]
        blob,stride=view(a['bufferView'])
        kind={5126:'<f4',5125:'<u4',5123:'<u2'}[a['componentType']]
        n={'SCALAR':1,'VEC2':2,'VEC3':3}[a['type']]
        return np.ndarray((a['count'],n),kind,blob,a.get('byteOffset',0),
                          strides=(stride,np.dtype(kind).itemsize) if stride else None)

    assert 'extensionsRequired' not in model
    p=model['meshes'][0]['primitives'][0]
    pos=attribute(p['attributes']['POSITION'])
    uv=attribute(p['attributes']['TEXCOORD_0'])
    tri=attribute(p['indices']).reshape(-1,3)
    image=next(im for im in model['images'] if 'basecolor' in im['name'])
    return pos,uv,tri,view(image['bufferView'])[0]

# Crown-to-eye height, face origin, scale along XYZ, red channel cut,
# lowest level at the hairline, temples and nape (source millimetres).
styles = {
    'man':              (144, -21, .94,1.03,1.02,135,103,147,222),
    'hiker':            (137,  84, .91,1.03, .91,180,102,143,185),
    'mechanic':         (124,   1, .88,1.03, .96,114, 85,142,202),
    'businessman':      (141,  28, .96,1.02,1.00,122, 94,151,211),
    'fisherman':        (177,  30, .77, .89, .81,118,127,157,174),
    'teen-character':   (175,  -9, .87, .89, .87,167,166,203,244),
    'business-woman':   (132,  12, .91,1.03, .94,148,104,229,237),
    'woman-in-sweater': (200, -33, .86, .92, .92,139,172,230,205),
    'female-athlete':   (166,  16, .95, .97,1.02, 88,129,177,315),
    'teen-girl':        (144,  36, .93,1.00, .94,133,138,204,238)
}


def crown(folder, name):
    import cv2
    from scipy.sparse import coo_matrix
    from scipy.sparse.csgraph import connected_components
    xyz,tex,faces,image = source(folder,name)
    eye,z0,sx,sy,sz,red,front,side,back = styles[name]
    rgb = cv2.imdecode(np.frombuffer(image,np.uint8),cv2.IMREAD_COLOR)
    pos = xyz*1000
    pos[:,1] -= pos[:,1].max()
    pos[:,2] -= z0
    x,h,z = pos.T
    a=np.arctan2(np.abs(x),z)
    # The originals are fused into one skin. Cut by the silhouette and the
    # material across the temples, before the eyebrow or the top of the ears.
    lower=np.interp(a,[0,.6,1.31,1.61,2.05,3.14],[front,front,side,side,back,back])
    valid = (-h<lower)&(np.abs(x)<154)
    if name=='female-athlete':
        valid &= (h>-186)|(z<-41)
    tx=(tex[:,0]*(rgb.shape[1]-1)).astype(int)
    ty=(tex[:,1]*(rgb.shape[0]-1)).astype(int)
    col=rgb[ty,tx,::-1].astype(float)
    # Hair highlights can be brighter than skin. Preserve neutral grey
    # streaks and keep the entire wool cap down to its woven rim.
    if name=='fisherman':
        valid &= (-h<np.interp(a,[0,.6,1.55,2.4],[119,120,144,164]))
    else:
        light=(col[:,0]-col[:,2]<32)&(col[:,0]<201)
        valid &= (col[:,0]<red)|(h>-front*.57)|(light&(h>-front*.94))
    if name=='business-woman':
        valid &= (h>-75)|(np.abs(x)>55)|(z<40)|((col[:,0]-col[:,2]<29)&(h>-92))
    if name=='mechanic':
        valid |= (h>-61)&(z>42)&(np.abs(x)<79)
    faces=faces[valid[faces].sum(axis=1)>=2]
    # Weld the UV seams; the hair colour is interpolated at the vertices,
    # so none of the multi-megabyte clothing or skin maps need shipping.
    ids,tr=np.unique(faces,return_inverse=True)
    p=pos[ids]
    p[:,1]+=eye
    p*=[sx,sy,sz]
    size=2.55 if name in ('man','businessman','mechanic','hiker') else 3.05
    grid,ix=np.unique(np.rint(p/size).astype(int),axis=0,return_inverse=True)
    w=np.bincount(ix)
    vertices=np.column_stack([np.bincount(ix,weights=c)/w for c in p.T])
    intensity=np.bincount(ix,weights=col[ids].mean(axis=1))/w
    tri=ix[tr.reshape(-1,3)]
    tri=tri[(tri[:,0]!=tri[:,1])&(tri[:,0]!=tri[:,2])&(tri[:,1]!=tri[:,2])]
    rows=tri.flatten()
    links=coo_matrix((np.ones(rows.size),(rows,tri[:,[1,2,0]].flatten())),shape=(len(w),len(w)))
    _,labels=connected_components(links,directed=False)
    keep=np.bincount(labels)[labels]>99
    tri=tri[keep[tri[:,0]]]
    ids,index=np.unique(tri,return_inverse=True)
    tri=index.reshape(-1,3)
    # Sink the cut margin beneath the scalp to make a finished hairline.
    ends=np.sort(np.concatenate([tri[:,[0,1]],tri[:,[1,2]],tri[:,[2,0]]]),axis=1)
    edges,count=np.unique(ends,axis=0,return_counts=True)
    seam=np.unique(edges[count==1])
    v=vertices[ids]
    # Smooth quantisation ridges in the lock and retain its silhouette.
    adj=coo_matrix((np.ones(len(edges)),(edges[:,0],edges[:,1])),shape=(len(v),len(v))).tocsr()
    adj=adj+adj.T
    counts=np.maximum(1,np.asarray(adj.sum(axis=1)))
    for gain in (.59,-.31,.48):
        v+=gain*((adj@v)/counts-v)
    v[seam]*=[.95,.935,.93]
    shade=np.clip(intensity[ids]/np.median(intensity[ids]),.47,1.54)
    shade=.6*shade+.4*(adj@shade)/counts.ravel()
    return v, shade, tri
