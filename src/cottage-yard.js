import {PI,T,V,scene,group,box,cyl,ell,mesh,beam,blob,canvasMat,poster,finish,batch,sin,cos,quality,random} from './engine.js'
import {clad,flattenShell} from './house-fabric.js'
import {dropLantern} from './lamp-fittings.js'
import {fixedLamp} from './street-lights.js'
import {Leaves,GroundFlowers,sage} from './foliage.js'
import {cord} from './cedar.js'
import {pelargonium,wallGarden} from './wall-garden.js'

const blue='#18434b',copper='#b78a51',tile='#a44d33',green='#37675c',ivory='#f2ddaf'
const enamel=()=>finish('enamel',green)
const brass=()=>finish('bronze',copper)

function gateBadge(p,x,y,z){
 const face=canvasMat(880,204,(g,w,h)=>{
  g.fillStyle=blue;g.fillRect(0,0,w,h)
  g.beginPath();g.roundRect(9,10,862,184,20)
  g.strokeStyle=ivory;g.lineWidth=6;g.stroke()
  g.fillStyle=ivory;g.textAlign='center'
  g.font='700 70px Arial';g.fillText('TERRA',350,99)
  g.font='600 43px Arial';g.fillText('S O K A K',350,156)
  g.fillRect(612,29,5,146)
  g.font='bold 139px Arial';g.fillText('3',723,153)
  for(const k of [50,830])for(const j of [42,162]){g.beginPath();g.arc(k,j,8,0,2*PI);g.fill()}
 },false)
 face.roughness=.348;face.metalness=.088
 box(p,1.534,.384,.042,x,y,z,brass(),.01)
 poster(p,1.493,.347,x,y,z+.022,face)
 for(const a of [-1,1])for(const b of [-1,1])ell(p,.012,.012,.009,x+.662*a,y+.103*b,z+.024,brass(),8)
}

export function gardenFence(p,near,lot,wall){
 const {u,v,frontage,depth,len}=lot,e=len-.16,half=frontage*.5-.18,span=half-1.168
 const stone=finish('masonry','#c6baa0'),cap=finish('brushed','#eed1a7')
 const fence=finish('clapboard',green),beamWood=finish('walnut','#b98963')
 for(const s of [-1,1]){
  const x=s*(half-span*.5)
  clad(p,.164,.645,depth-.32,s*half,.311,e-depth*.5,stone)
  wall?.(s*half,e-depth*.5,.17,depth-.32,false)
  for(let j=0;j<17;j++){
   const z=e-.445-j*.886
   clad(near,.205,.073,.879,s*half,.655,z,cap)
   box(near,.204,.022,.871,s*half,.606,z,tile)
  }
  clad(p,span,.319,.212,x,.145,e,stone)
  wall?.(x,e,span,.223,false)
  box(p,span,.071,.272,x,.312,e,cap)
  for(const dx of [1.172,half]){
   const a=s*dx
   clad(p,.373,1.063,.39,a,.518,e,finish('stonework','#cbb08a'))
   for(const [h,w,y] of [[.151,.419,.078],[.061,.4,.18],[.059,.429,1.052],[.071,.466,1.109]])box(p,w,h,w,a,y,e,cap,.006)
   box(near,.456,.024,.451,a,1.064,e,tile)
   if(dx===half){
    cyl(near,.044,.189,.126,a,1.201,e,finish('brushed','#d9b084'),4).rotation.y=PI*.25
    continue
   }
   cyl(p,.081,.167,.085,a,1.181,e,enamel(),12)
   dropLantern(p,a,1.39,e,.863)
   ell(p,.024,.051,.024,a,1.662,e,brass(),8)
   if(wall)fixedLamp(scene,u+a,1.412,v+e+.059,3.742,3.964,{cone:.581})
   // Exposed hinge blocks frame the opening. Keep its full walkable width.
   for(const y of [.382,.783]){
    box(near,.049,.158,.07,a-s*.196,y,e,brass(),.01)
    cyl(near,.026,.028,.181,a-s*.213,y,e,finish('enamel','#203839'),10)
   }
  }
  for(const y of [.487,.855])clad(p,span,.08,.093,x,y,e-.062,beamWood)
  for(let j=-6;j<=6;j++){
   const y=.947+.117*cos(j*.407)+.024*random(18*s+j),a=x+.205*j
   const plank= (j+6)%4===1 ?finish('clapboard','#507b6b'):fence
   clad(p,.164,y-.313,.064,a,(y+.313)/2,e,plank,true)
   const tip=cyl(p,.039,.116,.067,a,y+.032,e,plank,4)
   tip.rotation.y=PI*.25;tip.scale.z=.389
   for(const h of [.487,.855])ell(near,.009,.009,.005,a,h,e+.032,brass(),6)
  }
 }
 gateBadge(near,-2.35,.735,e+.067)
}

function approach(p,lot,world,leaves,flowers){
 const under=finish('loam','#5c4937')
 const mix=['#e3cfaa','#ebd0ad','#d2c3a9','#c8b7a2','#efe3ca'].map(c=>finish('brushed',c))
 const start=1.321,length=lot.len-start+.061
 clad(p,1.547,.025,length,0,-.004,start+length*.5,under)
 world.floors.add(lot.u,.017,lot.v+start+length*.5,1.547,length)
 let last=-1.531
 for(let i=0;i<12;i++){
  const z=start+(i+.5)*length/12
  // Three sizes, running bond. Close the last joint at the brick border.
  const joint=-.37+.74*random(711+i)
  let previous=-.644
  for(const x of [Math.abs(joint-last)<.18?(last>0?-.357:.357):joint,.644]){
   last=previous<-.63?x:last
   const y=.015+.004*random(74+i+x)
   box(p,x-previous-.008,.037,length/12-.011,(previous+x)*.5,y-.0185,z,mix[Math.floor(5*random(1569+i+x))],.006)
   previous=x
  }
 }
 for(const s of [-1,1]){
  for(let j=0;j<21;j++){
   const offset=(j+.5)*length/21
   const z=start+offset
   clad(p,.115,.042,length/21-.007,.709*s,-.001,z,finish('brick',j%3?'#eab294':'#ce8766'))
   for(let k=0;k<5;k++){
    const seed=j*161+k+1983*s
    const a=s*(.797+.179*random(seed)),b=z+.194*(random(seed+6)-.5)
    const h=.039+.078*random(seed-728)
    for(let f=0;f<7;f++){
     const t=f*2.396+random(seed+1)
     leaves.blade(V(a,-.019,b),V(cos(t)*.078,h+.038*random(seed-f),sin(t)*.071),.01,.018,sage[f%5])
    }
    if(random(seed-29)>.805)flowers.add(a,h-.021,b,.017+.016*random(55+seed),seed%2?'#faefe2':'#f6c845',.417)
   }
  }
 }
}

function herbPots(p,leaves,flowers){
 for(const [i,h] of [.297,.393,.239,.365].entries()){
  const x=-2.826+.44*i,z=.599+.076*sin(i*1.628)
  const soil=finish('loam','#704e30')
  const clay=finish('plaster',['#b95e38','#e69757','#c17444','#894833'][i]),salt=finish('plaster','#dd995a')
  cyl(p,.209,.132,h,x,h/2,z,clay,20)
  cyl(p,.146,.148,.046,x,.028,z,salt,20)
  cyl(p,.216,.206,.062,x,h-.02,z,salt,20)
  cyl(p,.189,.183,.02,x,h+.003,z,soil,20)
  for(const y of [.604,.757])cyl(p,.139+y*.075,.134+y*.075,.016,x,y*h,z,i%2?enamel():salt,20)
  blob(p,x,-.007,z,.611,.578,.731)
  if(i%2===0)pelargonium(p,leaves,flowers,x,h+.016,z,i+3)
  else for(let k=0;k<10;k++){
   const a=k*2.4,r=.11*Math.sqrt(k/10)
   const top=V(x+r*cos(a),h+.306+.14*random(i+k),z+r*sin(a))
   beam(p,[x,h,z],top.toArray(),.003,'#4d672e',5)
   for(let j=0;j<14;j++){
    const t=j*2.4+i
    const o=V(x,h,z).lerp(top,.31+.69*j/14)
    leaves.blade(o,V(.074*cos(t),.062,.087*sin(t)),.019,.043,sage[(i+j)%5],.48)
   }
   flowers.add(top.x,top.y,top.z,.026,'#bca2ee',.731)
  }
 }
}

function reel(p){
 const a=group(p,2.802,.538,.221),rubber=finish('enamel','#255551')
 const metal=brass(),enamelled=finish('enamel','#c8763d')
 for(const z of [-.119,.122]){
  cyl(a,.242,.247,.018,0,0,z,enamelled,26).rotation.x=PI/2
  cyl(a,.139,.138,.031,0,0,z,metal,20).rotation.x=PI/2
 }
 cyl(a,.063,.069,.406,0,0,-.021,enamel(),14).rotation.x=PI/2
 for(let i=-2;i<=2;i++)mesh(a,new T.TorusGeometry(.219,.023,6,26),rubber,0,0,i*.044)
 const handle=box(a,.056,.175,.029,.049,.048,.191,metal,.008)
 handle.rotation.z=-.815
 cyl(a,.028,.026,.109,.097,.095,.244,enamel(),9).rotation.x=PI/2
 cord(a,[[-.169,-.141,.084],[-.402,-.327,.208],[-.579,-.524,.475],[-.985,-.525,.415],[-.951,-.526,.21],[-.671,-.384,.047],[-.655,-.054,-.034]],.019,rubber,36,7)
 const tap=group(a,0,-.174,0),x=-.655,z=-.034
 cyl(tap,.044,.039,.104,x,.132,z,metal,12)
 cord(tap,[[x,.132,z],[x,.225,z-.012],[x,.241,-.119],[x,.24,-.229]],.029,metal,16,9)
 cyl(tap,.014,.014,.086,x,.287,-.139,metal,9)
 mesh(tap,new T.TorusGeometry(.057,.011,6,19),enamelled,x,.332,-.139).rotation.x=PI/2
 for(const s of [-1,1])beam(tap,[x,.332,-.139],[x+s*.058,.332,-.139],.008,enamelled)
}

function basket(parent){
 const p=group(parent,3.539,.006,3.524)
 p.rotation.y=-.46
 const willow=finish('walnut','#ffdf9f'),edge=finish('walnut','#cc8d58')
 const body=cyl(p,.226,.176,.286,0,.143,0,edge,24)
 body.scale.x=1.246
 for(let i=0;i<20;i++){
  const t=i*PI/10
  beam(p,[.218*cos(t),.008,.174*sin(t)],[.297*cos(t),.304,.24*sin(t)],.011,willow,6)
 }
 for(let j=0;j<=12;j++){
  const r=.181+.00455*j
  const ring=mesh(p,new T.TorusGeometry(r,j%6===0?.014:.009,5,28),j%2?willow:edge,0,.014+j*.024,0)
  ring.rotation.x=PI/2;ring.scale.x=1.238
 }
 for(const s of [-1,1])cord(p,[[.199*s,.179,.122],[.263*s,.342,.151],[.269*s,.396,.074],[.269*s,.396,-.074],[.263*s,.342,-.151],[.199*s,.179,-.122]],.011,willow,18)
 for(let j=0;j<3;j++){
  const cloth=finish('weave',[ivory,blue,'#c96f4e'][j],3,2)
  const m=box(p,.37,.051,.236,0,.307+j*.041,0,cloth,.024)
  m.rotation.y=.341*sin(4*j)
 }
 for(const [i,x] of [-.071,.021,.095].entries()){
  const pin=group(p,x,.42,.014+.033*sin(i*2));pin.rotation.y=.784*sin(1+2*i)
  for(const s of [-1,1])box(pin,.012,.018,.089,s*.008,0,0,willow,.003).rotation.y=.09*s
  cyl(pin,.008,.008,.023,0,.002,.007,brass(),7)
 }
 blob(p,0,-.012,0,.96,.671,.617)
}

function rearWindow(p,m,lit){
 const pine=finish('clapboard',green),frame=finish('walnut','#d59462')
 box(p,2.144,1.658,.086,0,1.634,.05,frame)
 m.windows(p,0,1.628,.104,1.985,1.527,lit,2)
 for(const x of [-1,0,1])box(p,.089,1.615,.122,x,1.636,.106,pine)
 for(const y of [.866,1.966,2.423])box(p,2.102,.074,.14,0,y,.102,pine)
 box(p,2.33,.085,.311,0,.819,.131,ivory)
 for(const s of [-1,1]){
  const leaf=group(p,s*1.383,1.631,.094)
  leaf.rotation.y=-s*.125
  box(leaf,.551,1.62,.081,0,0,0,frame)
  for(let j=-6;j<=6;j++)box(leaf,.479,.095,.068,0,j*.112,.041,pine).rotation.x=-.365
  for(const h of [-.633,.633])box(leaf,.557,.051,.051,0,h,.096,brass())
 }
 box(p,2.333,.095,.322,0,2.491,.122,ivory)
}

export function gardenDetails(q,near,back,t,lot,wall){
 const {u,v,d}=lot,world=t.world
 const layer=group(q)
 layer.userData.near=quality?21:15
 const leaves=new Leaves(),flowers=new GroundFlowers()
 approach(near,lot,world,leaves,flowers)
 herbPots(layer,leaves,flowers)
 wall(-2.164,.634,1.77,.405,false)
 reel(layer)
 basket(layer)
 wall(3.538,3.524,.52,.436,false)
 for(let j=0;j<6;j++){
  const a=j*2.4,r=.317+.935*random(j+117)
  const x=-2.801+cos(a)*r,z=3.519+sin(a)*r
  ell(layer,.06,.046,.041,x,.037,z,finish('plaster','#f7bd39'),8).rotation.y=a
  leaves.blade(V(x-.031,.026,z+.014),V(.157*cos(a),.043,.134*sin(a)),.036,.035,sage[j%5])
 }
 // Match the sash and the garden outside the playable room.
 rearWindow(back,t.materials,!world.c.starter||world.c.lamps)
 const facing=-d-1.563
 clad(near,8.412,.684,.172,0,.324,facing,finish('masonry','#b7aa96'))
 wall(0,facing,8.412,.172,false)
 if(!world.c.starter||world.c.lamps)fixedLamp(scene,u,1.492,v-d-.137,4.862,4.105,{width:1.849})
 flattenShell(layer);batch(layer)
 leaves.finish(layer,false)
 const blooms=group(layer),rearFlowers=wallGarden(layer,facing,6)
 flowers.draw(blooms)
 return climate=>{rearFlowers.visible=blooms.visible=climate.now.cold<.5}
}
