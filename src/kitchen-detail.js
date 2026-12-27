import {T,scene,group,cyl,mat,ell,poster,mesh,random,PI,batch,canvasMat} from './engine.js'
import {rim,lathe} from './meals.js'

// Reuse one glazed tile sheet per room. Colour, cloudy glaze and relief are
// baked once. The grout follows the actual dimensions of the splashback.
const tileSets=new WeakMap()
function tileSheet(){
 if(tileSets.has(scene))return tileSets.get(scene)
 const size=144,w=size*13,h=size*3
 const depth=document.createElement('canvas')
 depth.width=w;depth.height=h
 const d=depth.getContext('2d')
 d.fillStyle='#555';d.fillRect(0,0,w,h)
 const glaze=canvasMat(w,h,(q)=>{
  q.fillStyle='#b9ac94';q.fillRect(0,0,w,h)
  for(let y=0;y<3;y++)for(let x=0;x<13;x++){
   const j=y*13+x,u=x*size,v=y*size
   for(const [inset,c] of [[2,'#777'],[3,'#aaa'],[5,'#d4d4d4'],[8,'#ddd']]){
    d.fillStyle=c;d.beginPath()
    d.roundRect(u+inset,v+inset,size-2*inset,size-2*inset,6)
    d.fill()
   }
   q.fillStyle=['#f2e7c9','#f4e8cc','#f6ecd8','#eee2c3'][j%4]
   q.beginPath();q.roundRect(u+2,v+2,size-4,size-4,6);q.fill()
   q.save();q.translate(u+72,v+72)
   q.rotate((random(j)-.5)*.051)
   q.lineWidth=2.5
   const teal='#2a7777',ink='#1d4d5c',red='#b04b33'
   for(let a=0;a<4;a++){
    q.rotate(PI/2)
    q.fillStyle=ink
    q.beginPath();q.arc(68,68,21,PI,1.5*PI);q.lineTo(68,68);q.fill()
    q.strokeStyle=teal
    q.beginPath();q.arc(68,68,28,PI,PI*1.5);q.stroke()
    q.beginPath();q.moveTo(0,44);q.quadraticCurveTo(15,58,41,61);q.stroke()
    q.beginPath();q.moveTo(0,44);q.quadraticCurveTo(-15,58,-41,61);q.stroke()
    q.fillStyle=teal
    q.beginPath();q.moveTo(0,9);q.bezierCurveTo(18,24,19,42,0,58);q.bezierCurveTo(-19,42,-18,24,0,9);q.fill()
    q.fillStyle=j%2?ink:red
    q.beginPath();q.ellipse(0,36,6,11,0,0,PI*2);q.fill()
    for(const a of [1,-1]){
     q.fillStyle=ink;q.beginPath();q.ellipse(a*24,32,4,16,a*.68,0,2*PI);q.fill()
     q.beginPath();q.arc(a*34,47,3,0,2*PI);q.fill()
    }
    q.fillStyle=j%2?teal:ink
    q.beginPath();q.moveTo(6,7);q.bezierCurveTo(21,4,33,16,37,37);q.bezierCurveTo(16,33,4,21,6,7);q.fill()
    q.fillStyle='#d2b875'
    q.beginPath();q.arc(20,20,5,0,2*PI);q.fill()
   }
   q.fillStyle=ink;q.beginPath();q.arc(0,0,13,0,2*PI);q.fill()
   q.fillStyle=red;q.beginPath();q.arc(0,0,8,0,2*PI);q.fill()
   q.restore()
   const mist=q.createRadialGradient(u+61,v+64,7,u+62,v+69,96)
   mist.addColorStop(0,'#fbf3da22');mist.addColorStop(1,'#60432a20')
   q.fillStyle=mist;q.fillRect(u,v,144,144)
   for(let i=0;i<310;i++){
    q.fillStyle=i%3?'#fffce532':'#67452e2c'
    q.fillRect(u+144*random(j*470+i),v+144*random(j*470+i+17),1+i%3,2)
   }
  }
 },false)
 glaze.bumpMap=new T.CanvasTexture(depth);glaze.bumpMap.anisotropy=4
 glaze.bumpScale=.006;glaze.roughness=.31
 tileSets.set(scene,glaze)
 return glaze
}
export function tiledWall(p,w,h,y,z){
 poster(p,w,h,0,y,z,tileSheet())
}

function spout(p,brass,upper){
 const start=upper?.056:.077
 const curve=new T.CatmullRomCurve3([
  new T.Vector3(0,.038,start),
  new T.Vector3(0,.062,start+.042),
  new T.Vector3(0,.12,start+.064),
  new T.Vector3(0,.13,start+.091)
 ])
 const g=new T.TubeGeometry(curve,22,.014,16,false)
 const a=g.attributes.position
 for(let i=0;i<a.count;i++){
  const t=Math.floor(i/17)/22,mid=curve.getPointAt(t)
  const r=1.69-t*.96
  a.setXYZ(i,a.getX(i)*r,mid.y+(a.getY(i)-mid.y)*r,mid.z+(a.getZ(i)-mid.z)*r)
 }
 g.computeVertexNormals()
 mesh(p,g,brass,0,0,0)
}
export function teapot(q,x,y,z){
 const cherry=mat('#b42d22',.235,.21),brass=mat('#bc7141',.249,.72),black=mat('#302721',.45)
 for(const j of [0,1]){
  const p=group(q,x,y+j*.157,z)
  if(j)p.scale.set(.832,.839,.832)
  p.rotation.y=-2.86
  const m=j?cherry:brass
  lathe(p,[[0,.001],[.076,.001],[.083,.004],[.094,.022],[.097,.049],[.09,.101],[.084,.122],[.069,.139],[.071,.149],[.074,.156],[0,.156]],m)
  for(const y of [.034,.042,.106])rim(p,y>.08?.088:.096,.0011,y,brass)
  rim(p,.074,.0029,.156,brass)
  spout(p,m,j)
  const grip=new T.CatmullRomCurve3([[0,.025,-.086],[0,.037,-.138],[0,.119,-.139],[0,.129,-.078]].map(a=>new T.Vector3(...a)))
  mesh(p,new T.TubeGeometry(grip,18,.012,10,false),black,0,0,0)
  if(j){
   lathe(p,[[.074,.155],[.073,.161],[.034,.178],[.013,.178],[0,.18]],cherry)
   ell(p,.019,.018,.019,0,.19,0,black,18)
  }
  batch(p)
 }
}
export function teaSet(q){
 teapot(q,.778,.979,.048)
 const cream=mat('#fff2dd',.18),blue=mat('#1c575a',.18),cherry=mat('#b42d22',.235,.21)
 for(const x of [.033,.169]){
  const p=group(q,x,.877,-.143)
  const accent=x<.1?cherry:blue
  lathe(p,[[0,0],[.041,0],[.043,.004],[.051,.095],[.045,.095],[.041,.023],[0,.023]],cream)
  rim(p,.049,.002,.095,accent)
  for(const y of [.03,.039])rim(p,.043+.087*y,.0017,y,accent)
  mesh(p,new T.TorusGeometry(.026,.006,8,24),cream,.051,.048,0)
  cyl(p,.044,.044,.004,0,.079,0,mat('#351b0a',.167),32)
  batch(p)
 }
}
