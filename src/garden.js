import {T,PI,box,group,cyl,beam,blob,floor,finish,canvasMat,label,batch,sin,cos,random,flat,quality} from './engine.js'
import {tree,Leaves,sage,GroundFlowers} from './foliage.js'

const iron='#284c43',stone='#e3d0a6',brass='#c6934c',clay='#b65e3f'
const parkZ=-22.34

function seat(t,p,centre,x){
 const z=-1.428,wood=finish('walnut','#efc592')
 for(const side of [-1,1]){
  box(p,.099,.475,.482,x+.787*side,.227,z,iron)
  box(p,.068,.56,.052,x+.787*side,.684,z-.235,iron)
 }
 for(let k=0;k<5;k++)box(p,2.023,.069,.089,x,.493,z+(k-2)*.105,wood)
 for(let k=0;k<3;k++)box(p,2.023,.095,.057,x,.661+k*.132,z-.241,wood)
 blob(p,x,.014,z,3.21,1.56,.68)
 t.world.wall(centre+x,parkZ+z,2,.57,false)
 t.world.hotSpot(centre+x,parkZ+z,'parkseat','Gölgede dinlen',1.6)
}

function walk(q,east){
 const inset=east?'#255749':'#95462c'
 floor(q,12.64,12.78,0,-.013,0,finish('plaza',east?'#f5dcb8':'#dfc694',4,4))
 for(const d of [-1,1]){
  box(q,.085,.009,12.78,d*1.17,-.006,0,inset)
  box(q,12.64,.009,.085,0,-.005,d*1.59,inset)
 }
 // A small inlaid sun marks the crossing of each park's two paths.
 for(const [r,y,c] of [[1.045,-.003,inset],[.989,0,stone],[.945,.003,inset],[.876,.006,stone]]){
  cyl(q,r,r,.004,0,y,0,c,36)
 }
 for(let i=0;i<12;i++){
  const a=i*PI/6
  const arm=box(q,.097,.006,i%3?.466:.747,.438*sin(a),.011,.438*cos(a),i%3?clay:inset)
  arm.rotation.y=a
 }
 cyl(q,.187,.187,.006,0,.016,0,inset,18)
}

function bed(t,q,centre,plants,flowers,j,k,east){
 const x=j*3.822,z=k*4.077
 floor(q,4.954,4.56,x,.027,z,finish('lawn','#e7eab9',1.91,1.78))
 for(const side of [-1,1]){
  box(q,5.12,.158,.15,x,.053,z+side*2.31,east?stone:clay)
  box(q,.15,.158,4.566,x+side*2.48,.053,z,east?stone:clay)
  box(q,5.146,.048,.18,x,.143,z+side*2.31,stone)
  box(q,.182,.048,4.556,x+side*2.48,.143,z,stone)
 }
 t.world.wall(centre+x,parkZ+z,4.91,4.57,false)
 const u=x+.78*j,b=centre+x
 const kind=east?k===j?'plane':'cypress':k===j?'olive':'lemon'
 tree(q,u,z,kind==='plane'?1.07:kind==='cypress'?1.012:.738+random(b)*.145,kind)
 t.world.wall(centre+u,parkZ+z,.61,.61)
 // Low curved drifts along both paths keep the centre of the bed open.
 const tone=east?['#e03a66','#ffab47','#fff5cd','#fb678e']:['#a98ada','#fff0e6','#9162c9','#83599c']
 for(let r=0;r<16;r++){
  const a=r<8?x-1.738+r*.493:x-j*(1.68+.226*sin(r))
  const c=r<8?z-k*(1.52+.327*cos(r*.887)):z-1.74+(r-8)*.49
  const v=random(11*r+b*k)
  const h=.524+.361*v
  plants.bush(a,.046,c,.414,h,quality?44:25,22*r+b,east?undefined:sage)
  for(let n=0;n<4;n++){
   const f=2.399*n+r
   const dx=a+.209*sin(f),dz=c+.233*cos(f)
   const y=h*.817+.16*random(r+32*n)
   const hue=tone[(Math.floor(r/3)+(k===j?0:2))%4]
   flowers.add(dx,y,dz,east?.103:.074,hue,.56)
   if(!east)flowers.add(dx,y+.067,dz,.043,hue,.8)
  }
 }
 // The west park has its own terracotta citrus tubs and silvery rosemary.
 if(!east){
  const a=x-.525*j,c=z+.681*k
  cyl(q,.42,.255,.57,a,.299,c,clay,16)
  cyl(q,.471,.46,.082,a,.604,c,'#d78652',16)
  cyl(q,.428,.428,.041,a,.654,c,'#382f21',16)
  plants.bush(a,.647,c,.605,.744,71,k*13+b,sage)
  flowers.cluster(a,1.248,c,.434,.173,.425,21,'#eee1ff')
 }
}

function lantern(q,x,y,z){
 cyl(q,.012,.017,.319,x,y-.134,z,iron,6)
 cyl(q,.054,.174,.138,x,y-.322,z,iron,6)
 cyl(q,.124,.113,.243,x,y-.492,z,flat('#ffce80',1.85),6)
 cyl(q,.125,.085,.065,x,y-.637,z,iron,6)
 for(let i=0;i<6;i++){
  const a=i*PI/3
  box(q,.012,.249,.012,x+.116*sin(a),y-.501,z+.116*cos(a),iron)
 }
}

function sign(q,name,x,y,z,w,color){
 box(q,w+.12,.527,.141,x,y,z,brass)
 box(q,w,.453,.154,x,y,z+.023,color)
 label(q,name,w-.08,.371,x,y,z+.105,null,'#ffe9b2')
}

function roseGallery(q,canopy,flowers){
 const height=x=>3.952-.044*x*x
 for(const s of [-1,1]){
  const z=s*1.943
  for(const j of [-1,1]){
   const x=j*4.916
   cyl(q,.074,.113,2.869,x,1.432,z,iron,12)
   for(const y of [.32,2.661,2.83])cyl(q,.141,.14,.079,x,y,z,brass,12)
   beam(q,[x,2.181,z],[x*.795,3.176,z],.042,iron)
   for(let k=0;k<8;k++){
    const h=.406+.329*k
    canopy.bush(x+.091*cos(k),h,z+.09*sin(k),.218,.457,10,k*17+j)
    if(k%2===0)flowers.cluster(x,h+.25,z+.11,.19,.114,.127,5,'#e94a86')
   }
  }
  for(let j=-10;j<10;j++){
   const x=j*.49,d=x+.49
   beam(q,[x,height(x),z],[d,height(d),z],.088,iron)
   beam(q,[x,height(x)-.173,z],[d,height(d)-.173,z],.025,brass,6)
  }
 }
 const oak=finish('walnut','#c58c62')
 for(let j=-10;j<=10;j++){
  const x=j*.49,h=height(x)
  box(q,.109,.138,4.366,x,h+.053,0,oak)
  for(let k=-3;k<=3;k++){
   const z=k*.614
   const seed=41*j+k
   canopy.bush(x,h-.139,z,.478,.534,quality?26:17,seed)
   if(k===3||k===-3||random(seed)>.53){
    const drop=.091+.137*random(seed*29)
    flowers.cluster(x,h-.08,z,.286,drop,.25,7,seed%3?'#d23874':'#ff84aa')
   }
  }
 }
 for(const j of [-1,1])lantern(q,j*2.451,height(2.451),1.943)
 sign(q,'ÇİÇEK  PARKI',0,3.482,2.003,2.461,iron)
}

// Open timber bays on either side of the north–south lane. The posts sit
// inside planting beds, away from the shared navigation and bench clearances.
function vineyard(q,close,canopy){
 const oak=finish('walnut','#e2a568')
 const berries=new T.InstancedMesh(new T.IcosahedronGeometry(.045),finish('leather','#ffffff',.16,.16),24*17)
 const matrix=new T.Matrix4(),grape=new T.Color('#603363'),plum=new T.Color('#923b76')
 berries.count=0;berries.receiveShadow=true
 for(const s of [-1,1]){
  const x=s*3.687
  for(const side of [-1,1]){
   const u=x+side*1.922
   for(const k of [-1,1]){
    const z=k*1.935
    box(q,.17,2.84,.17,u,1.42,z,oak)
    box(q,.247,.399,.249,u,.208,z,stone)
    beam(q,[u,2.132,z],[u-.636*side,2.802,z],.059,oak)
    beam(q,[u,2.132,z],[u,2.802,z-.636*k],.059,oak)
    for(let j=0;j<8;j++)canopy.bush(u+.121*sin(j),.33*j+.36,z+.135*cos(j),.218,.494,9,j+s)
   }
   box(q,4.41,.164,.181,x,2.842,side*1.935,oak)
  }
  for(let j=-5;j<=5;j++){
   const u=x+j*.382
   box(q,.122,.144,4.286,u,2.979,0,oak)
   for(let k=-3;k<=3;k++){
    const z=k*.609,seed=j*114+k
    canopy.bush(u,2.829,z,.379,.466,quality?24:15,seed)
    if((k===3||k===-3)&&j%2===0){
     const y=2.819-.108*random(seed)
     beam(close,[u,3.016,z],[u+.046,y,z+.096],.011,'#5b5a24',4)
     for(let i=0;i<17;i++){
      const a=i*2.399,r=.108*(1-i/19)
      matrix.makeTranslation(u+.046+r*sin(a),y-.015*i,z+.096+r*cos(a))
      berries.setMatrixAt(berries.count,matrix)
      berries.setColorAt(berries.count++,i%3?grape:plum)
     }
    }
   }
  }
  lantern(q,x-1.541*s,2.842,1.935)
 }
 close.add(berries)
 sign(q,'ASMA  PARKI',-3.687,2.611,2.021,1.98,'#653d32')
}

export function gardens(t){
 for(const s of [-1,1]){
  const x=s*28,east=s>0,q=group(t.root,x,0,parkZ),close=group(q)
  const flowers=new GroundFlowers(),canopy=new Leaves(),plants=new Leaves()
  close.userData.near=quality?32:23
  walk(q,east)
  for(const j of [-1,1])for(const k of [-1,1])bed(t,q,x,plants,flowers,j,k,east)
  for(const j of [-1,1])seat(t,q,x,j*3.74)
  if(east)roseGallery(q,canopy,flowers)
  else vineyard(q,close,canopy)
  canopy.finish(q)
  plants.finish(close,false)
  flowers.draw(close)
  batch(close);batch(q)
  t.blocks.push({q,x,z:parkZ,range:59})
 }
}
// A dry fan-pattern sett border. Irregular joints retain a small cast shadow.
export function pavingRing(p){
 const m=canvasMat(1024,1024,(g,w,h)=>{
  g.translate(w/2,h/2)
  for(let j=0;j<10;j++){
   const r=217+28*j,n=Math.round(2*PI*r/48)
   for(let k=0;k<n;k++){
    const a=(k+j*.5)*2*PI/n,b=a+2*PI/n
    g.beginPath();g.arc(0,0,r,a,b);g.arc(0,0,r+28,b,a,true);g.closePath()
    const v=128+random(n*k+67)*49+(j===1||j===8?-47:0)
    g.fillStyle='rgb('+v+','+(v*.913)+','+(v*.817)+')'
    g.fill();g.strokeStyle='#645343';g.lineWidth=1.37;g.stroke()
    g.beginPath();g.arc(0,0,r+1.92,a,b);g.strokeStyle='#ffffff50';g.lineWidth=1.48;g.stroke()
   }
  }
  for(let j=0;j<59000;j++){
   const r=219+276*random(j),a=PI*2*random(7*j)
   g.fillStyle=j%2?'#69472e44':'#ffeac654';g.fillRect(r*sin(a),r*cos(a),2,2)
  }
 },false,true)
 m.transparent=false;m.depthWrite=true;m.alphaTest=.6;m.roughness=.964;m.bumpMap=m.map;m.bumpScale=.023;m.map.anisotropy=6
 floor(p,10.32,10.32,0,-.004,-20.6,m)
}
