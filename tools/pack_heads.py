"""Pack CC0 MakeHuman face shapes and fitted meshes for the Striker rigs.

Offline tool. No code from the source repositories is executed by this script.
The archive contains shared UVs, topology, textures and expression deltas.
Each cast member contributes just the fitted positions for their own parts.
"""
from pathlib import Path
from functools import lru_cache
from zipfile import ZipFile
import argparse
import gzip
import io
import json
import struct
import subprocess
import numpy as np


def obj(text):
    points, uv, polys, group = [], [], [], ''
    for line in text.splitlines():
        if line.startswith('v '):
            points.append([float(v) for v in line.split()[1:4]])
        elif line.startswith('vt '):
            uv.append([float(v) for v in line.split()[1:3]])
        elif line.startswith('g '):
            group = line.split()[1]
        elif line.startswith('f '):
            face = [p.split('/') for p in line.split()[1:]]
            polys.append((group, [(int(p[0])-1, int(p[1])-1 if len(p)>1 and p[1] else 0) for p in face]))
    return np.array(points), np.array(uv), polys


class Proxy:
    def __init__(self, z, path):
        self.archive = z
        data = z.read(path).decode('utf8', 'replace').splitlines()
        self.prefix = path.rsplit('/', 1)[0] + '/'
        fields = {t.split()[0]: t.split()[1:] for t in data if t.strip()}
        self.material = self.prefix + fields['material'][0] if 'material' in fields else None
        mesh = self.prefix + fields['obj_file'][0] if 'obj_file' in fields else path[:-6]+'.obj'
        points, self.uv, self.faces = obj(z.read(mesh).decode('utf8', 'replace'))
        self.sizes = []
        for i, t in enumerate(data):
            if t.startswith(('x_scale ', 'y_scale ', 'z_scale ')):
                axis, a, b, size = t.split()[:4]
                self.sizes.append(('xzy'.index(axis[0]), int(a), int(b), float(size)))
            if t.startswith('verts '):
                break
        weights = []
        for line in data[i+1:]:
            row = line.split()
            if row and row[0].isdigit():
                if len(row)==1:
                    row = [row[0],0,0,1,0,0,0,0,0]
                weights.append(list(map(float,row[:9])))
                if len(weights)==len(points):
                    break
        assert len(weights)==len(points), path
        w = np.array(weights)
        self.index = w[:,:3].astype(int)
        self.bary = w[:,3:6]
        self.offset = w[:,6:]

    def fit(self, base):
        scale = np.ones(3)
        for axis, a, b, length in self.sizes:
            scale[axis] = abs(base[a,axis]-base[b,axis])/length
        return np.einsum('ij,ijk->ik', self.bary, base[self.index]) + self.offset*scale

    def image(self):
        if not self.material or self.material not in self.archive.namelist():
            return None
        for line in self.archive.read(self.material).decode('utf8','replace').splitlines():
            if line.startswith('diffuseTexture '):
                return self.prefix + line.split()[1]


class Source:
    def __init__(self, archive, system, hair):
        self.archive = ZipFile(archive)
        self.root = 'makehuman-a8bc2d54ff0ac92e78ff71431b1023eda42bf482/makehuman/data/'
        base=self.archive.read(self.root+'3dobjs/base.obj')
        self.base, self.uv, self.polys = obj(base.decode('utf8'))
        self.system = ZipFile(system)
        self.proxies = {}
        self.index = {}
        for z in (self.system, ZipFile(hair)):
            for f in z.namelist():
                if f.endswith('.mhclo'):
                    self.index[Path(f).stem] = (z,f)

    def proxy(self, name):
        if name not in self.proxies:
            self.proxies[name] = Proxy(*self.index[name])
        return self.proxies[name]

    @lru_cache(None)
    def target(self, name):
        data = np.zeros_like(self.base)
        raw = self.archive.read(self.root+'targets/'+name+'.target')
        rows = np.loadtxt(io.BytesIO(raw))
        data[rows[:,0].astype(int)] = rows[:,1:]
        return data

    def human(self, gender, race='caucasian', age='young'):
        return self.base + self.target(f'macrodetails/{race}-{gender}-{age}')

# Every NPC has an art direction. IDs refer to cast-list.js. 'short' names
# are from the MakeHuman system pack. Named hair sculpts are Grab3D.
cuts = {
    'sweep':'man', 'spikes':'hiker', 'side':'mechanic', 'quiff':'businessman',
    'watch':'fisherman', 'curls':'teen-character', 'waves':'business-woman',
    'knot':'woman-in-sweater', 'rope':'female-athlete', 'fringe':'teen-girl',
    'part':'short01', 'crop':'short02', 'taper':'short03', 'buzz':'short04',
    'bob':'bob01','page':'bob02','plait':'braid01',
    'loose':'long01', 'pony':'ponytail01', 'bow':'rehmanpolanski_hair_bun_brown',
    'messy':'hiker', 'round':'toigo_curled_under_bob',
    'bobcut':'littleright_bobcut_hair', 'bangs':'toigo_blunt_bob_with_bangs',
    'straight':'cortu_straight_bangs', 'bobtail':'toigo_inverted_bob',
}
tones = {
    'ebony':'221c20','black':'2c2121','ash':'53433e','coal':'393033',
    'brown':'55322a','chestnut':'6f3b27','copper':'9b4e2b','hazel':'734e36',
    'auburn':'733928','blond':'be935c','honey':'a77547','wine':'642735',
    'silver':'a8a39c','iron':'605855','steel':'777271','salt':'8c7f75',
    'cream':'d5c4aa','mahogany':'462521','cherry':'823642','sand':'92734e',
}

# Cut, pigment, skin palette, facial hair. A shape and an ancestry blend
# can be specified as additional fields. Ages come from the story registry.
people = {
    192:'crop iron 2 brush',193:'buzz brown 1 shadow',194:'sweep black 2',
    200:'knot salt 1',201:'waves copper 0',202:'plait black 1',203:'fade ebony 3 scruff',
    204:'bobtail mahogany 1',205:'bow silver 1',206:'waves steel 2',207:'quiff brown 1 shadow',
    208:'curls black 1',209:'loose chestnut 1',210:'none silver 1 brush',211:'buzz ebony 3 goatee',
    212:'rope ebony 3',213:'sweep hazel 0 scruff',214:'page brown 1',215:'knot black 2 brush',
    216:'spikes copper 0',217:'knot cream 0',218:'side iron 2 scruff',219:'fringe auburn 0',
    220:'bobcut brown 1',221:'part chestnut 1 shadow',222:'coils ebony 3 goatee',223:'round mahogany 1',
    224:'pony honey 2',231:'bangs mahogany 1',232:'side salt 2 bushy',233:'bob wine 0',
    234:'bow hazel 2',235:'quiff black 1 brush',236:'quiff sand 1 shadow',237:'knot chestnut 1',
    238:'none cream 0 scruff',239:'crop black 2 long',240:'fringe brown 1',241:'side coal 2 brush',
    242:'round auburn 0',243:'bobtail black 1',244:'pony wine 1',245:'none iron 2 goatee',
    246:'part iron 1 brush',247:'quiff brown 2 scruff',248:'coils coal 3 goatee',249:'waves honey 0',
    250:'messy ebony 1 brush',251:'straight mahogany 1',255:'watch steel 2 bushy',
    320:'curls chestnut 1',321:'knot copper 0',322:'buzz black 3 scruff',
    323:'sweep silver 1 goatee',324:'waves mahogany 1',325:'spikes brown 2 shadow',
    427:'crop coal 2 brush',566:'watch ash 1 brush',567:'spikes ebony 2 scruff',568:'round hazel 1',
    569:'sweep chestnut 1 shadow',664:'bow brown 2 scruff',665:'loose black 1',
    666:'fringe honey 0',667:'messy blond 0',731:'waves silver 1',732:'side salt 2 brush',733:'plait hazel 1',
    800:'sweep black 2 shadow',801:'none salt 1 bushy',802:'quiff brown 1 brush',803:'curls copper 0',
    804:'part iron 2 goatee',805:'spikes black 2',806:'crop ash 1 shadow',807:'knot chestnut 1 scruff',
    808:'part steel 1 bushy',809:'fringe ebony 1',
    810:'rope ebony 3',811:'fade black 2 goatee',812:'bobtail ash 0',813:'plait auburn 1',
    814:'taper black 2 scruff',815:'none iron 0 bushy',816:'knot brown 2',817:'sweep salt 1 shadow',
    818:'waves coal 3',819:'messy hazel 0 shadow',820:'round ebony 1',821:'side steel 2 brush'
}
women = {200,201,202,204,205,206,209,212,214,217,219,220,223,224,231,233,234,237,
         242,243,244,249,251,321,324,568,665,666,731,733,810,812,813,816,818,820}
lineups = [
    'side buzz spikes quiff rope none fringe sweep bow curls crop',
    'part spikes curls side messy crop coils quiff taper sweep fringe',
    'crop sweep rope quiff none side buzz curls fringe spikes bow',
    'bow taper sweep crop curls coils quiff spikes side fringe none',
    'messy part side spikes fringe sweep crop coils curls buzz quiff',
    'none quiff bow side coils sweep spikes buzz rope curls part',
    'quiff fringe coils none buzz bow side curls taper spikes sweep',
    'spikes curls side bow sweep buzz part fringe crop rope quiff'
]


def direction(person):
    i=person['id']
    if i in people:
        values=people[i].split()
        return *values[:2],int(values[2]),values[3] if len(values)>3 else 'clean'
    if i>=88:
        tone=['black','chestnut','brown','honey','ebony'][person['hair']]
        return ['sweep','quiff','crop','fringe','curls'][person['hair']],tone,person['skin'],'shadow'
    cut=lineups[i//11].split()[i%11]
    skin=person['skin']
    if cut in ('coils','rope'):
        skin=3
    elif skin==3:
        skin=(i//2)%3
    tone=['black','brown','chestnut','ash','hazel','ebony','blond','copper','coal','mahogany','sand','honey','auburn'][(i*7+i//11)%13]
    if skin==3 and i%2:
        tone='ebony'
    beard=['scruff','clean','shadow','brush','clean','goatee','shadow','scruff','clean','clean','shadow','bushy','clean'][(i*3+i//11*7)%13]
    if person['age']<21:
        beard='clean'
    if cut=='rope':
        cut,tone={4:('knot','brown'),24:('fade','hazel'),63:('woven','black'),86:('dreads','honey')}[i]
    return cut,tone,skin,beard


def cast():
    script="""import {people} from './src/cast-list.js'
import {footballer} from './src/squad.js'
for(const entry of people)if(entry.id<88)entry.skin=footballer(entry.club,entry.slot).skin
for(let skin=0;skin<4;skin++)for(let hair=0;hair<5;hair++)people.push({id:88+skin*7+hair,skin,hair,age:22})
console.log(JSON.stringify(people))
"""
    roster=json.loads(subprocess.check_output(['node','--input-type=module','-e',script]))
    assert set(people)=={p['id'] for p in roster if p['id']>=192}
    return roster

class Portrait:
    def __init__(self, src, person):
        self.person = person
        self.i = i = person['id']
        self.cut,tone,skin,self.beard = direction(person)
        self.color=tones[tone]
        self.skin=skin
        self.gender=gender='female' if i in women else 'male'
        self.female=gender=='female'
        age=person['age']
        self.epoch='old' if age>=57 else 'middleage' if age>=38 else 'young'
        # The player's five hair choices share a bone structure. All other
        # people are cast by ID rather than by scene, uniform or route.
        self.rng=r=np.random.default_rng((88+skin if 88<=i<192 else i)+419)
        self.race=race='african' if skin==3 else 'asian' if i in (6,25,46,57,73,193,220,236,251,568,809,820) else 'caucasian'
        amount = min(.97,max(0,(age-23)/48))
        blend = (r.uniform(.76,1) if race!='caucasian' else
                 r.uniform(.06,.51) if skin==2 else r.uniform(.02,.29))
        other = race if race!='caucasian' else ('african' if skin==2 and i%3 else 'asian')
        p = src.base.copy()
        for group,w in (('caucasian',1-blend),(other,blend)):
            for life,t in (('young',1-amount),('old',amount)):
                p += w*t*src.target(f'macrodetails/{group}-{gender}-{life}')

        shape=r.choice(('diamond','invertedtriangular','oval','rectangular','square','round','triangular'))
        p += r.uniform(.37,.84)*src.target('head/head-'+shape)
        def modify(name, weight, ends='decr incr'):
            suffix=ends.split()[int(weight>0)]
            for side in ('l','r') if '@' in name else ('',):
                p[:] += abs(weight)*src.target(name.replace('@',side)+'-'+suffix)
        draw=lambda strength: strength*r.uniform(-1,1)
        modify('head/head-fat',draw(.68))
        modify('head/head-age',min(.39,(age-34)*.014))
        modify('chin/chin-bones',draw(.67))
        modify('chin/chin-height',draw(.43))
        modify('chin/chin-width',draw(.77))
        modify('chin/chin-prominent',draw(.63))
        modify('chin/chin-cleft',draw(.71))
        modify('chin/chin-jaw-drop',draw(.13))
        modify('cheek/@-cheek-volume',draw(.71))
        modify('cheek/@-cheek-bones',draw(.8))
        modify('cheek/@-cheek-trans',draw(.56),'down up')
        modify('ears/@-ear-scale',draw(.63))
        modify('ears/@-ear-wing',draw(.42))
        modify('forehead/forehead-temple',draw(.46))
        modify('forehead/forehead-trans',draw(.46),'backward forward')
        modify('eyes/@-eye-scale',draw(.33)+.16)
        modify('eyes/@-eye-trans',draw(.41)+.14,'in out')
        modify('eyes/@-eye-corner1',draw(.52),'down up')
        modify('eyes/@-eye-corner2',draw(.69),'down up')
        modify('eyes/@-eye-height2',draw(.5))
        modify('eyes/@-eye-bag',draw(.17)+.39*amount)
        modify('eyebrows/eyebrows-angle',draw(.72),'down up')
        modify('eyebrows/eyebrows-trans',draw(.39)+.2,'down up')
        modify('nose/nose-scale-depth',draw(.77))
        modify('nose/nose-scale-vert',draw(.57))
        modify('nose/nose-point',draw(.72),'down up')
        modify('nose/nose-point-width',draw(.72))
        modify('nose/nose-scale-horiz',draw(.72))
        modify('nose/nose-curve',draw(.7),'concave convex')
        modify('nose/nose-hump',draw(.63))
        modify('nose/nose-nostrils-width',draw(.55))
        modify('mouth/mouth-trans',draw(.33),'down up')
        modify('mouth/mouth-scale-horiz',draw(.55)+.17)
        modify('mouth/mouth-cupidsbow',draw(.52))
        modify('mouth/mouth-lowerlip-height',draw(.71))
        modify('mouth/mouth-upperlip-volume',draw(.65))
        modify('mouth/mouth-angles',draw(.39)+.18,'down up')
        self.brow='eyebrow%03d'%r.integers(1,13)
        self.iris=r.choice(['brown','brownlight','brown','brownlight','green','grey','bluegreen','deepblue'][:2 if skin==3 else 8])
        self.p=p
        eyes=src.proxy('high-poly').fit(p)
        self.level= (.102 if self.female else .111)+draw(.002)
        scale=.101 if self.female else .103
        self.scale = np.array([scale*(1.027+draw(.061)),scale*(.963+draw(.046)),scale*(1+draw(.037))])
        self.center=np.array([0,eyes[:,1].mean(),eyes[:,2].max()])
        self.offset=np.array([0,self.level,.090 if self.female else .094])
        self.axis=draw(.034)
        self.volume=r.uniform(.955,1.12)
        self.mirror=1 if r.random()<.5 else -1
        self.tone=1+draw(.092)
        # Individual exposure in linear colour. The same factor feeds the
        # complexion, the collar and the exposed parts of the uniform.
        self.tone *= {17:.92,38:1.41,59:1.08,68:1.59,51:1.16,222:1.29,248:1.19,
                      63:1.16,86:1.38,4:1.34,24:1.61,212:1.24,322:1.0}.get(i,1)
        self.tilt=draw(.005)

    def to_local(self,v):
        local=(v-self.center)*self.scale+self.offset
        # Very slight natural asymmetry in the jaw, central lip and septum.
        x,y,z=local.T
        x+=self.tilt*np.exp(-(x/.029)**2-((y-.071)/.042)**2)*np.clip((z-.082)*27,0,1)
        return local

    def skull(self, coords, neutral):
        # The lower edge is inside the original animated collar. At the
        # nape the skin still follows the head. Below it the original neck
        # blends from head to spine, including turns, headers and swimming.
        x,y,z=coords.T
        r=np.hypot(x,z-.002)
        mask=np.clip((7.41-neutral[:,1])/.68,0,1)*np.clip((1.27-neutral[:,2])/.29,0,1)
        width=.037 if self.female else .045
        s=1-mask+mask*width/np.maximum(.01,r)
        x*=s
        z[:]=(z-.002)*s+.002
        y[:]=y*(1-mask)+(-.033+(neutral[:,1]-6.77)*.066)*mask
        return coords

    def scalp(self, vertices):
        # A small radial depth map of this person's upper skull. Project
        # across the vertex normals' hemisphere with a stereographic map
        # (positive Y is the pole). Each stored step is half a millimetre.
        from scipy.spatial import cKDTree
        v=vertices.copy()
        v[:,1]-=self.level
        v=v[v[:,1]>.007]
        radius=np.linalg.norm(v,axis=1)
        uv=v[:,[0,2]]/(radius+v[:,1])[:,None]
        grid=np.mgrid[-1:1:33j,-1:1:33j].reshape(2,-1).T
        dist,ix=cKDTree(uv).query(grid,k=5)
        weight=1/(dist**2+.00093)
        depth=(weight*radius[ix]).sum(1)/weight.sum(1)
        depth[(grid**2).sum(1)>1.06]=0
        return np.clip(np.rint(depth*2000),0,255).astype('u1')

    def style(self,coords):
        x,y,z=coords.T
        lift=np.clip((y-self.level)/.101,0,1)
        gain=np.clip((y-self.level+.095)/.131,0,1)
        x+=self.axis*lift**2*.37
        x*=1+gain*(.026+.2*(self.volume-1))
        z*=1+.04*gain
        y+= (y-self.level)*lift*(self.volume-1)+.008*lift
        return coords

# Repack only the three head UV islands. The two small islands land in
# unused space above the face. This also avoids uploading body textures.
def head_uv(uv):
    uv=uv.copy()
    a=uv[:,0]<.2
    b=(uv[:,0]>.2)&(uv[:,0]<.6)
    uv[~(a|b),0]-=1152/2048
    uv[a,1]+=700/2048
    uv[b,0]-=192/2048
    uv[:,0]*=2048/896
    assert np.min(uv)>=0 and np.max(uv)<=1
    return uv


def encode(data, width, skin):
    cmd=['ffmpeg','-nostdin','-loglevel','error','-i','pipe:0']
    if skin:
        cmd+=['-filter_complex',
              'scale=2048:2048,format=rgb24,split=3[base][socket][neck];'
              '[base]crop=896:2048:1152:0[p];[socket]crop=320:276:0:700[a];'
              '[neck]crop=560:276:512:0[b];[p][a]overlay=0:0[f];[f][b]overlay=320:0,format=yuv420p']
    else:
        cmd+=['-vf',f'scale={width}:-2:flags=lanczos']
    cmd+=['-c:v','libwebp','-q:v','93' if skin else '88','-f','webp','pipe:1']
    return subprocess.check_output(cmd,input=data)


class Pack:
    def __init__(self, src, grab):
        self.src=src
        self.grab=grab
        self.blobs=[]
        self.length=0
        self.necks={}
        self.bases={}
        self.meshes={}
        self.shapes={}
        self.maps={}
        self.people={}
        self.reference=p=src.human('male')
        self.face=[(k,f) for k,f in src.polys if k=='body' and all(p[n,1]>6.59 and abs(p[n,0])<.86 for n,t in f)]
        self.eyes=src.proxy('high-poly')
        self.units=[]
        for names in [('eye-left-closure','eye-right-closure'), ('mouth-open',),
                      ('mouth-corner-puller',),('eyebrows-left-up','eyebrows-right-up'),
                      ('eyebrows-left-down','eyebrows-right-down')]:
            self.units.append(sum(src.target('expression/units/caucasian/'+n) for n in names))

    def put(self,data):
        if isinstance(data,np.ndarray):
            data=data.tobytes()
        ref=[self.length,len(data)]
        self.blobs.append(data)
        self.length+=len(data)
        if self.length%4:
            self.blobs.append(bytes(4-self.length%4))
            self.length+=4-self.length%4
        return ref

    def texture(self, name, archive, path, width=512, skin=False):
        if name not in self.maps:
            self.maps[name]=self.put(encode(archive.read(path),width,skin))
        return name

    def build(self, key, kind):
        src=self.src
        if kind=='sculpt':
            from locks import crown
            from hair_flow import finish
            pos,shade,tri=crown(self.grab,key)
            pos=np.rint(pos*50)/50
            shade=np.rint(shade*125)/125
            pos,shade,tri,comb=finish(key,pos,shade,tri)
            self.shapes[key]=pos*.001
            self.meshes[key]={'index':self.put(tri.astype('<u2')),'shade':self.put(np.rint(shade*125).astype('u1'))}
            if comb is not None:
                self.meshes[key]['comb']=self.put(comb)
            return
        if kind=='head':
            proxy=None
            tex=src.uv
            polys=self.face
        else:
            proxy=src.proxy(key)
            tex=proxy.uv
            polys=proxy.faces
        teeth=proxy.fit(self.reference) if kind=='teeth' else None
        ids={}
        indices=[]
        for label,face in polys:
            if kind=='eyes' and any(tex[j][0]>.86 and tex[j][1]<.14 for i,j in face):
                continue
            if kind=='teeth' and all(teeth[i,2]<1.356 for i,j in face):
                continue
            row=[ids.setdefault(v,len(ids)) for v in face]
            for j in range(2,len(row)):
                indices.extend((row[0],row[j-1],row[j]))
        vi,ti=np.array(list(ids)).T
        uv=tex[ti]
        if kind=='head':
            uv=head_uv(uv)
        self.shapes[key]=vi
        entry=self.meshes[key]={'index':self.put(np.array(indices,'<u2')),
                             'uv':self.put(uv.astype('<f4'))}
        if kind not in ('hair','eyes'):
            neutral=proxy.fit(src.base) if proxy else src.base
            expr={}
            for j,unit in enumerate(self.units):
                move=(proxy.fit(src.base+unit)-neutral if proxy else unit)[vi]
                if kind=='teeth' and j!=1:
                    continue
                if np.abs(move).max()>.001:
                    expr[j]=self.put(np.rint(move*30000).astype('<i2'))
            entry['morphs']=expr

    def piece(self, person, part, kind, key, texture=None):
        if key not in self.meshes:
            self.build(key,kind)
        ids=self.shapes[key]
        if kind=='sculpt':
            pos=ids
        elif kind=='head':
            pos=person.skull(person.to_local(person.p[ids]),self.reference[ids])
        else:
            proxy=self.src.proxy(key)
            pos=person.to_local(proxy.fit(person.p)[ids])
            if kind=='hair':
                pos=person.style(pos)
            if kind=='brows':
                pos[:,2]+=.0008
                pos[:,1]+=.002
            if not texture:
                texture=self.texture(key,proxy.archive,proxy.image(),768 if kind=='hair' else 384)
        if kind=='head':
            person.cap=self.put(person.scalp(pos))
        assert np.abs(pos).max()<.65,(person.i,key)
        quant=np.rint(pos*50000).astype('<i2')
        if key not in self.bases:
            self.bases[key]=quant
            self.meshes[key]['base']=self.put(quant)
        offset=quant-self.bases[key]
        part.append([kind,key,texture,self.put(offset) if offset.any() else None])

    def add(self,p):
        from locks import styles
        person=Portrait(self.src,p)
        src=self.src
        skin='_'.join([person.epoch,person.race,person.gender])
        image=next(n for n in src.system.namelist() if n.startswith('skins/'+skin+'/') and n.endswith('.png'))
        derm=self.texture(skin,src.system,image,skin=True)
        iris=self.texture(person.iris,src.system,'eyes/materials/'+person.iris+'_eye.png',384)
        parts=[]
        self.piece(person,parts,'head','skin',derm)
        if skin not in self.necks:
            import cv2
            tex=cv2.imdecode(np.frombuffer(src.system.read(image),np.uint8),cv2.IMREAD_COLOR)
            ids=np.array([(i,t) for _,face in self.face for i,t in face if 6.98<self.reference[i,1]<7.25 and self.reference[i,2]<.74])
            coords=src.uv[ids[:,1]]
            rgb=tex[((1-coords[:,1])*tex.shape[0]).astype(int),(coords[:,0]*tex.shape[1]).astype(int),::-1]
            self.necks[skin]=''.join('%02x'%n for n in np.median(rgb,axis=0).astype(int))
        self.piece(person,parts,'eyes','high-poly',iris)
        self.piece(person,parts,'brows',person.brow)
        self.piece(person,parts,'lashes','eyelashes01')
        self.piece(person,parts,'teeth','teeth_base')
        # Close curls and beards follow this individual's scalp and moving jaw at runtime.
        hair=None if person.cut in ('none','coils','fade','woven','dreads') else cuts[person.cut]
        if hair:
            self.piece(person,parts,'sculpt' if hair in styles else 'hair',hair)
        self.people[p['id']]=dict(parts=parts,scalp=person.cap,skin=person.skin,col=person.color,level=round(person.level,5),
            neck=self.necks[skin],volume=round(person.volume,4),axis=round(person.axis,5),
            female=person.female,cut=person.cut,beard=person.beard,scale=person.scale.round(5).tolist(),
            flip=person.mirror<0,tint=round(person.tone,3),age=p['age'])

    def save(self,output):
        header=json.dumps(dict(meshes=self.meshes,maps=self.maps,people=self.people),separators=(',',':')).encode()
        header+=b' '*(-len(header)%4)
        data=struct.pack('<I',len(header))+header+b''.join(self.blobs)
        compressed=gzip.compress(data,compresslevel=6,mtime=0)
        Path(output).write_bytes(compressed)
        print(len(self.people),'profiles,',len(self.maps),'textures,',len(self.meshes),'meshes,',len(compressed),'bytes')


if __name__=='__main__':
    parser=argparse.ArgumentParser()
    for arg in ('archive','system','hair','cast'):
        parser.add_argument(arg)
    parser.add_argument('--out',default='models/people/heads.gz')
    args=parser.parse_args()
    pack=Pack(Source(args.archive,args.system,args.hair),args.cast)
    for p in cast():
        pack.add(p)
    pack.save(args.out)
