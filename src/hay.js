import {T,scene,PI,mesh,box,blob,finish,canvasMat,random,sin,cos} from './engine.js'

const rolls=new WeakMap()
function ends(){
 if(rolls.has(scene))return rolls.get(scene)
 const straw=canvasMat(512,512,q=>{
  q.translate(256,256)
  q.fillStyle='#ad712f';q.fillRect(-256,-256,512,512)
  const palette=['#af722f','#deb657','#ffda74','#f6ca58','#d59a42','#9e5b20','#ffc773','#db973a']
  // Stalks follow the spiral made by the baler. Lay darker sheaves
  // down first and let brighter broken stalks cross the seams.
  const theta=2*PI*10.5
  for(let j=0;j<24000;j++){
   const f=Math.sqrt((j+1)/24000),a=theta*f,r=f*268
   const offset=random(j+72)-.5
   const d=r+24*offset+1.96*sin(5*a)+1.08*cos(7*a+f*21)
   const x=cos(a)*d,y=sin(a)*d
   const skew=a+(.742*random(j)-.385)+.253*sin(a*7+f*33)
   const L=5+25*random(j+451)
   q.strokeStyle=offset>.347?'#75482199':palette[Math.floor(8*random(3*j+17))]
   q.lineWidth=.64+1.74*random(j*17+51)
   q.beginPath()
   q.moveTo(x+sin(skew)*L,y-cos(skew)*L)
   q.quadraticCurveTo(x+3*random(j+13),y+4*random(j-9),x-L*.52*sin(skew),y+L*.52*cos(skew))
   q.stroke()
  }
  for(let j=0;j<15000;j++){
   q.fillStyle=j%2?'#38160960':'#feef934b'
   q.fillRect(512*random(j+8923)-256,512*random(j+7911)-256,2,2)
  }
 },false)
 straw.roughness=.946
 straw.bumpMap=straw.map;straw.bumpScale=.012
 straw.userData.surface='bale-ends'
 rolls.set(scene,straw)
 return straw
}

export function hay(p,x,y,z,r=.72,detail=p){
 const seed=x*7+z+y
 const mat=finish('hay','#e4ac48',1.872,.842),cord=finish('canvas','#97612d')
 const shell=new T.CylinderGeometry(r,r,1.75*r,36,4,true)
 const a=shell.attributes.position
 for(let j=0;j<a.count;j++){
  const u=a.getX(j),v=a.getZ(j),k=Math.atan2(u,v)
  const f=1+.008*sin(k*7+seed)+.008*cos(k*4+a.getY(j))
  a.setXYZ(j,u*f,a.getY(j),v*f)
 }
 shell.computeVertexNormals()
 mesh(p,shell,mat,x,y+r,z).rotation.x=PI/2
 for(const s of [-1,1]){
  const end=mesh(p,new T.CircleGeometry(r*1.015,36),ends(),x,y+r,z+s*r*.874)
  end.rotation.set(0,s<0?PI:0,seed,'YXZ')
  mesh(p,new T.TorusGeometry(r+.005,.014,6,36),cord,x,y+r,z+s*r*.52)
  mesh(p,new T.TorusGeometry(r+.005,.005,4,36),finish('canvas','#daa253'),x,y+r,z+s*r*.542)
 }
 if(y<.2)blob(p,x,.017,z,r*3.2,r*3.67,.726)
 for(let j=0;j<49;j++){
  const t=j*2.39+seed,s=j%2?1:-1
  const w=r*(.932+.081*random(seed+j))
  const blade=box(detail,.153,.009,.007,x+w*cos(t),y+r+w*sin(t),z+s*(r*.882),
    j%2?'#f5d16f':'#bf903e')
  blade.rotation.set(.136,.097*sin(j),t+PI*.5+.41*cos(j*2))
 }
}
export function bale(p,x,y,z,angle=0){
 const m=finish('hay','#e6ae52',.917,.542)
 const body=box(p,.918,.468,.531,x,y+.239,z,m,.037)
 body.rotation.y=angle
 for(const s of [-1,1]){
  const a=x+s*.274*cos(angle),b=z-s*.274*sin(angle)
  box(p,.024,.476,.538,a,y+.239,b,finish('canvas','#986a35'),.007).rotation.y=angle
 }
}
