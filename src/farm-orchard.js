import {T,scene,box,cyl,ell,beam,poster,mesh,finish,canvasMat,group,PI,batch,combineInterior,random,blob,sin,cos} from './engine.js'
import {Leaves,GroundFlowers,tree,sage} from './foliage.js'
import {clad} from './house-fabric.js'
import {dropLantern} from './lamp-fittings.js'
import {fixedLamp} from './street-lights.js'
import {fruitSeal} from './sun-bottle.js'

function board(text){
 return canvasMat(784,212,(g,w,h)=>{
  g.fillStyle='#155043';g.fillRect(0,0,w,h)
  g.strokeStyle='#d99e59';g.lineWidth=6;g.strokeRect(9,9,w-18,h-18)
  g.fillStyle='#fff0d0';g.textAlign='center';g.font='bold 84px Georgia'
  g.fillText(text,425,134,463)
  g.fillStyle='#e9ba69'
  g.beginPath();g.moveTo(685,72);g.lineTo(742,106);g.lineTo(685,141)
  g.lineTo(701,106);g.closePath();g.fill()
  fruitSeal(g,101,106,67)
 },false)
}
function marker(w,p,text,x,z){
 const pine=finish('timber','#93603d'),gold=finish('bronze','#cf9958')
 w.wall(x,z,.136,.136)
 box(p,.133,2.896,.133,x,1.447,z,pine,.009)
 box(p,.169,.091,.512,x,2.884,z+.161,pine,.008)
 box(p,2.322,.689,.096,x,1.581,z+.063,pine,.016)
 for(const y of [1.037,1.947,2.771])box(p,.154,.061,.154,x,y,z,gold)
 poster(p,2.252,.608,x,1.583,z+.116,board(text))
 for(const s of [-1,1]){
  for(const y of [1.318,1.833])ell(p,.018,.019,.011,x+s*1.08,y,z+.116,gold,7)
  beam(p,[x,1.051,z],[x+s*.689,1.509,z],.04,pine,6)
 }
 dropLantern(p,x,2.611,z+.284,.827)
 fixedLamp(scene,x,2.579,z+.284,4.357,6.7,{cone:.65})
 blob(p,x,.011,z,.921,.811,.692)
}
function hose(p,x,z,row,span){
 const rubber=finish('rubber','#243331'),steel=finish('bronze','#9a7247')
 const u=x+.418
 beam(p,[u,.026,z+.229],[u,.026,z-span-.378],.018,rubber)
 for(let j=0;j<3;j++){
  const v=z-j*7.33
  beam(p,[u,.026,v],[x-.267,.026,v],.012,rubber)
  beam(p,[u,.027,v-.017],[u,.027,v+.061],.037,steel)
  for(const k of [-1,1])cyl(p,.031,.024,.064,x+k*.262,.036,v,rubber,7)
 }
 // Individual shut-off levers face the path at the head of each row.
 const v=z+.368
 cyl(p,.028,.033,.412,u,.193,v,rubber)
 cyl(p,.051,.041,.086,u,.281,v,steel)
 const red=finish('enamel','#b54528')
 box(p,.209,.038,.042,u+.067,.406,v,red,.009).rotation.y=row*.19
 box(p,.138,.357,.079,u-.12,.157,v-.082,finish('timber','#b89062'))
 beam(p,[u,.039,v-.177],[u,.059,v],.022,rubber)
}

function fallen(p){
 const leaves=new Leaves()
 const colours=['#819530','#bda636','#85934e','#af7f39','#7a7131'].map(c=>new T.Color(c))
 for(let i=0;i<6;i++)for(let j=0;j<3;j++){
  const x=465+i*6.09,z=-105.8-7.33*j
  const n=i*877+j*911
  for(let k=0;k<37;k++){
   const t=n+k*2.399,r=.35+random(n-k)*1.823
   const a=x+r*cos(t),b=z+r*sin(t)
   const u=sin(k*1.488)*.127,v=cos(k*1.488)*.134
   leaves.blade({x:a,y:.005,z:b},{x:u,y:.027,z:v},.044,.028,colours[k%5],.139*cos(k))
   if(k>2||random(n+k*99)<.3)continue
   const lemon=ell(p,.045,.058,.044,a,.031,b,k%2?'#be9715':'#d9b22a',7)
   lemon.rotation.set(.51,t,1.12)
  }
 }
 const litter=leaves.geometry()
 delete litter.userData.leaves
 mesh(p,litter,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),0,0,0,false)
}
function orchardBox(p,x,z,n){
 const oak=finish('timber','#c69154'),old=finish('timber','#986039')
 blob(p,x,.017,z,1.102,.889,.69)
 for(const s of [-1,1]){
  for(const y of [.089,.192,.294]){
   box(p,.694,.088,.027,x,y,z+s*.224,y<.28?oak:old)
   box(p,.027,.089,.429,x+s*.331,y,z,oak)
  }
  for(const k of [-1,1]){
   box(p,.034,.322,.034,x+s*.293,.18,z+k*.194,old)
   for(const h of [.092,.297])ell(p,.007,.007,.004,x+s*.293,h,z+k*.239,'#58462b',5)
  }
 }
 box(p,.632,.059,.402,x,.173,z,old)
 for(let i=0;i<33;i++){
  const a=x+(i%6-2.5)*.094+.019*random(n+i)
  const v=z+(Math.floor(i/6)%4-1.53)*.095
  const lemon=ell(p,.045,.053,.042,a,.249+.046*random(n-i)+(i>23?.052:0),v,i%3?'#f6c11f':'#d9a40a',7)
  lemon.rotation.set(i*.57,.31*i,n+i)
 }
}

export function orchard(w,p){
 const work=group(p),ground=group(p)
 for(const [text,x,z] of [['BOSTAN',462.6,-77.63],['LİMONLUK',464,-98.19]])
  marker(w,work,text,x,z)
 for(let i=0;i<6;i++){
  const x=465+i*6.09
  hose(ground,x,-105.8,i,14.66)
  if(i%2===0){
   const z=-113.67
   orchardBox(ground,x-.461,z,i)
   w.wall(x-.461,z,.666,.446,false)
  }
 }
 const pipe=finish('rubber','#263838')
 beam(ground,[465.409,.029,-120.834],[495.94,.029,-120.834],.029,pipe)
 for(let i=0;i<9;i++){
  const u=465.93+3.74*i
  beam(ground,[u,.185,-93.851],[u,.051,-94.336],.021,pipe)
  cyl(ground,.049,.043,.059,u,.206,-93.713,finish('bronze','#96542c'),8)
 }
 beam(ground,[465.92,.044,-94.336],[495.97,.044,-94.336],.028,pipe)
 fallen(ground)
 batch(ground);batch(work);combineInterior(work)
 return d=>{ground.visible=d<47**2}
}

// Dry-stone walls sit beyond the playable boundary. The gaps between
// cypresses preserve a view of the ridge while screening its bare foot.
export function windbreak(farm){
 const bank=group(farm),parts=[]
 const stone=finish('masonry','#c0ae90'),cap=finish('stonework','#baa686')
 function run(x,z,dx,dz,n,seed){
  for(let i=0;i<n;i++){
   const p=group(bank),leaves=new Leaves(),flowers=new GroundFlowers()
   const a=x+(i+.5)*dx,b=z+(i+.5)*dz,s=i*311+seed
   const inside=(u,v)=>[a+dx*u+Math.sign(dz)*v,b+dz*u+Math.sign(dx)*v]
   clad(p,Math.abs(dx)+.432,.763,Math.abs(dz)+.427,a,.369,b,stone)
   for(let k=0;k<9;k++){
    const [u,v]=inside((k-4)/9,0)
    const side=.107+random(k+s)*.047
    box(p,dx?Math.abs(dx)/9-.027:.474,side,dz?Math.abs(dz)/9-.027:.471,u,.744+side*.5,v,cap,.023)
   }
   const [u,v]=inside(-.5,0)
   clad(p,.657,1.12,.648,u,.554,v,stone)
   box(p,.741,.146,.736,u,1.124,v,cap,.027)
   for(let j=0;j<8;j++){
    const [wx,wz]=inside((j-3.5)/8,-.658-.703*random(j+s))
    const h=.93+random(j+s*2)*1.417
    leaves.bush(wx,0,wz,1.38,h,33,s+j,j%2?sage:undefined)
    if(j%3===0)flowers.cluster(wx,h*.827,wz,.551,.26,.578,14,j%2?'#e9d48c':'#eee8c9')
   }
   for(let j=0;j<5;j++){
    const [wx,wz]=inside(random(j+s)*.869-.45,.606)
    const h=.394+random(j+s+18)*.419
    leaves.bush(wx,-.03,wz,.873,h,21,s+j)
    flowers.cluster(wx,h*.692,wz,.467,.168,.474,11,j%2?'#edb539':'#cf7769')
   }
   if(random(s+371)>.247){
    const [ax,az]=inside((random(s+173)-.5)*.686,-2.388)
    tree(p,ax,az,.981+.684*random(s+32),i%4?'cypress':'olive')
   }
   leaves.finish(p);flowers.draw(p)
   batch(p)
   parts.push({x:a,z:b,p})
  }
 }
 run(378,-132.006,10.722,0,12,589)
 run(506.667,-132.006,0,10.529,9,621)
 return c=>{
  for(const {p,x,z} of parts)p.visible=(c.x-x)**2+(c.z-z)**2<119**2
 }
}
