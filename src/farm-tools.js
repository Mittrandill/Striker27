import {T,PI,group,V,cyl,box,ell,mesh,mat,beam,finish,random,sin,cos,batch,canvasMat,poster} from './engine.js'
import {clamp,smooth} from './data.js'
import {harvestLog} from './farm-life.js'

// Interlaced willow strips, not cylinders painted on the side of the basket.
export function trug(parent){
 const root=group(parent),rim=group(root)
 const wicker=mat('#b17636',.77),honey=mat('#da9c4f',.8),edge=finish('timber','#84502b')
 const tau=PI*2
 function outline(f,delta,h){
  const t=tau*f,b=.92+.088*h/.116+delta
  return V(.181*cos(t)*b,h,.107*sin(t)*b)
 }
 for(let i=0;i<36;i++){
  const a=i/36,d=outline(a,0,0),e=outline(a,.02,.124)
  beam(rim,d.toArray(),e.toArray(),.004,i%3?honey:wicker,5)
 }
 for(let j=0;j<13;j++){
  const h=.0088+j*.00936,r=j===12?.0068:.0052
  const points=[]
  for(let i=0;i<72;i++){
   const wave=j===12?.009:.038*cos(PI*(j+i/2))
   points.push(outline(i/72,wave,h+.00094*sin(7*i)))
  }
  const m=j===12?edge:j%4===1?honey:wicker
  mesh(rim,new T.TubeGeometry(new T.CatmullRomCurve3(points,true),120,r,5,true),m,0,0,0)
 }
 const liner=canvasMat(256,256,(g,w,h)=>{
  g.fillStyle='#fff1c8';g.fillRect(0,0,w,h);g.fillStyle='#c6392583'
  for(let i=0;i<16;i++){g.fillRect(i*16,0,8,h);g.fillRect(0,i*16,w,8)}
 },false)
 const cloth=cyl(root,.981,.89,.099,0,.059,0,liner,44)
 cloth.scale.set(.171,1,.102)
 for(const s of [-1,1]){
  for(const k of [-1,1]){
   beam(rim,[.171*s,.089,.034*k],[(.216+k*.052)*s,.165,0],.006,edge)
   cyl(rim,.008,.008,.011,.169*s,.087,.034*k,mat('#976029',.44,.4)).rotation.z=PI*.5
  }
  beam(rim,[.155*s,.165,0],[.276*s,.165,0],.0155,edge,12)
  for(const k of [-1,1])cyl(rim,.0165,.0165,.004,(.216+k*.052)*s,.165,0,honey).rotation.z=PI*.5
 }
 batch(rim)
 return root
}

function feedMesh(parent,hay,count){
 const seed=hay?new T.BoxGeometry(.004,.005,.094):new T.SphereGeometry(.006,5,4)
 const pile=new T.InstancedMesh(seed,mat('#e8b757',.82),count)
 pile.frustumCulled=false
 pile.castShadow=pile.receiveShadow=false
 const color=new T.Color()
 for(let i=0;i<count;i++)pile.setColorAt(i,color.set(hay?['#efefa7','#cede89','#cda461','#b1af59'][i%4]:['#fff6b7','#fea939','#e2d681'][i%3]))
 parent.add(pile)
 return pile
}

const stamp=new T.Object3D()
export function scoop(parent,hay){
 const p=group(parent),inside=group(p)
 const metal=finish('bronze','#71858a'),oak=finish('timber','#9a5127')
 // Tapered, open-backed tin scoop, rolled edges and a turned wood grip.
 const w=hay?.124:.086,r=w-.004
 beam(inside,[-.082,0,0],[.082,0,0],.017,oak,16)
 for(const x of [-.074,.074]){
  beam(inside,[x,0,0],[x,.008,.081],.007,metal,10)
  beam(inside,[x-.005,0,0],[x+.005,0,0],.019,metal,12)
 }
 box(inside,w*2,.006,.199,0,-.047,.175,metal,.002)
 for(const s of [-1,1]){
  box(inside,.006,.088,.199,w*s,-.004,.175,metal,.002)
  beam(inside,[w*s,.04,.075],[w*s,.04,.275],.0047,metal)
  for(const y of [-.027,.017])ell(inside,s===1?.006:.005,.005,.005,s*w,y,.091,metal,6)
 }
 box(inside,w*2,.107,.009,0,.004,.074,metal,.004)
 batch(inside)
 const load=group(p)
 ell(load,r,.057,.105,0,-.013,.174,hay?'#b0a94d':'#db952b')
 const scatter=feedMesh(load,hay,123)
 for(let i=0;i<scatter.count;i++){
  const x=2*random(2*i+411)-1,z=2*random(2*i+412)-1
  stamp.position.set(r*x*(hay?.68:1),.016+.027*(1-.7*x*x-.4*z*z)+.008*random(i),.177+z*.078)
  stamp.rotation.set(.2*sin(i),i,.203*cos(i));stamp.scale.set(1,1,hay?.87:1.34);stamp.updateMatrix()
  scatter.setMatrixAt(i,stamp.matrix)
 }
 // Each kernel starts at the moving lip at the instant of release.
 const flight=feedMesh(parent,hay,112)
 const packets=Array.from({length:flight.count},(_,i)=>({
  at:.047+.291*random(i*5+201),span:.398+.126*random(i*5+203),
  side:(random(i+1)-.5)*r*1.39,x:(random(127+i)-.5)*(hay?.71:.327),
  z:(random(569+i)-.5)*(hay?.349:.295),lift:.007+.054*random(i*3+8),origin:V(),out:false
 }))
 function emit(t,goal){
  flight.visible=t>.04&&t<.92
  load.position.z=.031*smooth(t,0,.31)
  load.scale.setScalar(1-smooth(t,.087,.357))
  if(t===0){for(const piece of packets)piece.out=false;return}
  if(!flight.visible)return
  p.updateMatrix()
  for(let i=0;i<packets.length;i++){
   const a=packets[i],age=t-a.at,f=clamp(age/a.span,0,1)
   if(age>=0&&!a.out){
    a.origin.set(a.side,-.04,.266).applyMatrix4(p.matrix)
    a.out=true
   }
   stamp.position.set(goal.x+a.x,goal.y+a.lift,goal.z+a.z).lerp(a.origin,1-f)
   stamp.position.y+=4.905*a.span*a.span*f*(1-f)
   if(age>a.span)stamp.position.y+=.028*sin(PI*clamp((age-a.span)*9,0,1))
   stamp.scale.set(1,1,hay?1.07:1.58).multiplyScalar(age>=0?1-smooth(t,.819,.916):0)
   stamp.rotation.set(i+f*5,3*i+f*7,f*3)
   stamp.updateMatrix();flight.setMatrixAt(i,stamp.matrix)
  }
  flight.instanceMatrix.needsUpdate=true
 }
 return {p,load,emit}
}

export function deposit(parent,hay,at){
 const root=group(parent,...at)
 // A scattering of loose grain has no hard boundary. Only the hay
 // needs a solid core under its longer fibres.
 if(hay){
  for(let j=0;j<4;j++)ell(root,.208+.123*random(j+71),.082+.04*random(j*5+11),.222,
   (j-1.5)*.233,-.026,.037*sin(j*3.1),finish('lawn',j%2?'#dfc056':'#c5b34a',2,2),13)
  batch(root)
 }
 const specks=feedMesh(root,hay,hay?294:243)
 for(let i=0;i<specks.count;i++){
  const t=i*2.3999,r=Math.pow(random(333+i),hay?.5:.67),h=Math.sqrt(1-r*r)
  const edge=.903+.193*random(i*8)
  const y=hay?(.087+.05*random(i*2))*h-.011:-.031+.029*h*h*random(i*3)
  stamp.position.set((hay?.619:.181)*cos(t)*r*edge,y,(hay?.227:.131)*sin(t)*r*edge)
  stamp.rotation.set(.37*cos(i),i,-.31*sin(3*i));stamp.scale.set(1,1,hay?1.39:1.26)
  stamp.updateMatrix();specks.setMatrixAt(i,stamp.matrix)
 }
 return root
}

// A moulded carton. The hinge is the fold in the back edge, so the
// lid opens from the player's fingertips and clears the tops of the eggs.
function eggCarton(parent){
 const root=group(parent),base=group(root),lid=group(root,0,.046,.066)
 const pulp=finish('suede','#a3b096',3,3),lip=finish('suede','#c7c7a1',2,2)
 box(base,.201,.01,.135,0,.042,0,lip,.005)
 const shape=new T.LatheGeometry([[0,0],[.011,.003],[.019,.009],[.022,.017],[.0225,.025],
  [.021,.034],[.017,.044],[.012,.051],[.006,.055],[0,.056]].map(([x,y])=>new T.Vector2(x,y)),22)
 for(let i=-1;i<=1;i++)for(const j of [-1,1]){
  const x=i*.063,z=j*.032
  cyl(base,.032,.021,.038,x,.024,z,pulp,13)
  cyl(base,.026,.03,.009,x,.049,z,lip,16)
  mesh(base,shape,mat(['#f6dfb6','#edc191','#be7951','#ffe7cd','#c28a55','#ecc092'][(i+1)*2+(j>0?1:0)],.72),
   x,.026,z).rotation.z=.089*sin(i+j)
  for(let k=0;k<12;k++){
   const angle=k*2.3998,t=.43+random(k*11+i*23+41)*.91
   ell(base,.00077,.00084,.00087,x+.018*sin(t)*cos(angle)-.004*sin(i+j),
    .059+.023*cos(t),z+.018*sin(t)*sin(angle),'#8e512f',4)
  }
 }
 for(const side of [-1,1]){
  cyl(base,.006,.018,.048,.0315*side,.072,0,pulp,8)
  box(base,.009,.015,.132,.095*side,.045,0,pulp,.003)
  box(lid,.007,.046,.127,.094*side,.024,-.065,pulp,.003)
 }
 for(const z of [-.129,-.001])box(lid,.195,.045,.008,0,.025,z,pulp,.003)
 box(lid,.196,.015,.131,0,.048,-.065,pulp,.005)
 box(lid,.061,.021,.009,0,.003,-.135,lip,.004)
 const card=canvasMat(512,252,(g,w,h)=>{
  g.fillStyle='#fff0cc';g.fillRect(0,0,w,h)
  g.strokeStyle='#a6522c';g.lineWidth=7;g.strokeRect(12,12,w-24,h-24)
  g.fillStyle='#14584a';g.textAlign='center';g.font='italic bold 84px Georgia'
  g.fillText('Solis',256,110)
  g.fillStyle='#a6522c';g.font='bold 32px Arial';g.fillText('KÖY YUMURTASI',256,165)
  g.font='italic 30px Georgia';g.fillText('Isabel’den, afiyet olsun.',256,207)
 },false)
 const label=poster(lid,.158,.078,0,.039,-.067,card)
 label.rotation.set(PI/2,0,PI)
 batch(base);batch(lid)
 root.visible=false
 return {root,lid}
}

export function feedingRig(w,id){
 if(w.country[id])return w.country[id]
 const hay=id==='feedCows',root=group(undefined,hay?403:419,.025,-89.436)
 root.rotation.y=PI
 const tool=scoop(root,hay),carton=hay?null:eggCarton(root)
 tool.p.visible=false
 const aim=[1,0,-1].map((x,i)=>V(x*(hay?1.337:.411),hay?.363:.152,hay?.997:1.493+(i===1?.157:0)))
 const piles=aim.map(a=>deposit(root,hay,a.toArray()))
 return w.country[id]={root,tool,carton,aim,piles,age:0,refresh(c,near,dt){
  const picks=harvestLog(c,id)
  root.visible=near&&picks.length>0
  if(!root.visible)return
  this.age+=dt
  for(let i=0;i<3;i++){
   const part=piles[i]
   part.visible=picks.includes(i)
   part.scale.set(1,1-.66*smooth(this.age,3,17),1)
  }
 }}
}
