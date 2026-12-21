import {T,V,cam,scene,light,group,box,cyl,beam,floor,tex,glow,flat,human,canvasMat,poster,blob,batch,label,PI,sin,cos,hypot,min,max,ease} from './engine.js'
import {clubs,clamp} from './data.js'
import {ball} from './props.js'
const white='#ffffff'
function markings(){
 return canvasMat(2048,3072,(q,w,h)=>{
  q.scale(w/68,h/105)
  for(let j=0;j<20;j++){
    q.fillStyle=j%2?'#f6ffcc17':'#132d1612'
    q.fillRect(0,j*5.25,68,5.25)
  }
  q.strokeStyle='#fffff6';q.lineWidth=.145;q.fillStyle=white
  q.strokeRect(.08,.08,67.84,104.84)
  function arc(x,z,r,start=0,end=PI*2){
   q.beginPath();q.arc(x,z,r,start,end);q.stroke()
  }
  q.fillRect(0,52.4,68,.15);arc(34,52.5,9.15);arc(34,52.5,.12)
  for(let i=0;i<2;i++){
   q.strokeRect(13.84,0,40.32,16.5);q.strokeRect(24.84,0,18.32,5.5)
   arc(34,11,.12);arc(34,11,9.15,.65,2.49);arc(0,0,1);arc(68,0,1)
   q.translate(68,105);q.rotate(PI)
  }
 },true,true)
}
function goal(p,z){
 const s=Math.sign(z)
 const net=canvasMat(128,128,q=>{
  q.strokeStyle='#ffffffa9';q.lineWidth=1.73;q.strokeRect(0,0,128,128)
 },true,true)
 net.map.wrapS=net.map.wrapT=T.RepeatWrapping;net.map.repeat.set(49,17)
 for(let j of [-1,1]){
  cyl(p,.069,.069,2.5,j*3.66,1.25,z,white)
  beam(p,[j*3.66,2.43,z],[j*3.66,2.21,z+s*1.91],.041,white)
  beam(p,[j*3.66,0,z+s*2.04],[j*3.66,2.21,z+s*1.91],.041,white)
  const mesh=poster(p,2.02,2.34,3.66*j,1.173,z+s*.99,net,PI*.5)
  mesh.material.side=T.DoubleSide
 }
 beam(p,[-3.66,2.44,z],[3.66,2.44,z],.069,white)
 poster(p,7.32,2.3,0,1.13,z+s*1.97,net)
 floor(p,7.32,2.04,0,2.335,z+s,net).rotation.x+=s*.11
}
function stadium(){
 const p=group(),navy='#101a27'
 scene.fog=new T.FogExp2(0x7296b1,.0069)
 scene.background=new T.Color('#051429')
 light(false,true)
 floor(p,96,140,0,-.01,0,tex('turf',34,51,false,0xaed59d))
 floor(p,68,105,0,.014,0,markings())
 for(const s of [-1,1]){
  goal(p,s*52.5)
  for(const k of [-1,1]){
   cyl(p,.023,.023,1.46,s*34,.73,k*52.5,'#fff27c')
   box(p,.34,.23,.02,s*34+.17,1.34,k*52.5,'#ef3428')
  }
 }
 const board=canvasMat(2048,112,(q,w,h)=>{
  q.fillStyle='#0f1c34';q.fillRect(0,0,w,h);q.fillStyle='#bdff36';q.fillRect(0,0,w/2,h)
  q.font='italic 900 72px Arial';q.textAlign='center';q.fillStyle='#0c1826';q.fillText('S T R I K E R   27',512,82)
  q.fillStyle='white';q.fillText('B O Ğ A Z    A R E N A',1536,82)
 })
 for(let j=0;j<4;j++){
  const side=group(p);side.rotation.y=j*PI*.5
  const d=j%2?39.5:59,w=j%2?152:114
  for(let k=0;k<3;k++){
   const h=6.8+k*7.46,z=-d-7.2-k*6.3
   const crowd=poster(side,w+14*k,9.8,0,h,z,tex('stands',j%2?7:5,1,true,k===2?0x8299b6:0xacbfd4))
   crowd.rotation.x=-.73
   box(side,w+14*k,1.54,1,0,h-4.36,z+3.19,navy)
   box(side,w+14*k,.082,1.09,0,h-4.16,z+3.24,flat(k===1?'#7cdcea':'#adc3fc'))
   for(let i=-6;i<=6;i++)box(side,.36,.7,.3,i*w/13,h-4.41,z+3.8,'#344358')
  }
  box(side,w+54,1.12,26,0,26,-d-13,navy)
  for(let i=-10;i<=10;i++){
   const x=i*w/20
   beam(side,[x,25.61,-d-1],[x,23.66,-d-16],.1,'#657378')
   box(side,5.28,.58,.66,x,24.88,-d-1,flat('#edfbff'))
   for(let k=0;k<7;k++)box(side,.036,.62,.681,x-2.49+k*.791,24.88,-d-1,navy)
   glow(side,x,24.86,-d+.16,16,9,'#86ccff',.75)
   if(!(i%3))glow(side,x,24.7,-d+.19,31,31,'#b1ddff',.39)
  }
  const n=j%2?6:4
  for(let i=0;i<n;i++)poster(side,19.56,.993,(i-(n-1)*.5)*19.56,.539,-d,board)
  batch(side)
 }
 batch(p)
}
export class Field{
 constructor(m){
  stadium();this.m=m;this.marker=group()
  const mark=new T.Mesh(new T.ConeGeometry(.178,.32,4),flat('#bdfe39'))
  mark.rotation.x=PI;this.marker.add(mark)
  this.humans=m.players.map((p,i)=>{
   const c=m.c,a=clubs[p.side?m.foe:c.club],me=p===m.me
   const shirt=p.j?a[2]:p.side?'#ffb617':'#ed4094',trim=p.j?a[3]:navyColor()
   return human(scene,{shirt,trim,skin:me?c.skin:(i*7)%4,hair:me?c.hair:i%4,num:me?c.num:([1,2,4,5,3,6,8,18,11,7,9][p.j]===c.num?22:[1,2,4,5,3,6,8,18,11,7,9][p.j]),name:me?c.name.split(' ').at(-1):'',boots:i%3===0?'#f96339':me?'#b3ff40':'#dddddf'})
  })
  this.ball=ball(scene,0,.135,0,.146)
  this.shadow=blob(scene,0,.027,0,.72,.62,.83)
  this.aim=V();this.move(0,true)
 }
 move(dt,snap=false){
  const m=this.m,f=m.me,b=m.ball
  m.players.forEach((p,i)=>{
    const o=this.humans[i]
    o.root.position.set(p.x,.017,p.z);o.root.rotation.y=p.face
    o.root.rotation.z=p.dive?sin(p.dive*PI/.44)*1.01*(p.x<b.x?-1:1):0
    o.animate(dt,hypot(p.vx,p.vz),p.kick/.38,m.celebrate>0&&m.scorer===p?'cheer':p.dive?'dive':'',m.clock)
  })
  this.marker.position.set(f.x,2.21+.044*sin(m.clock*4),f.z)
  this.ball.position.set(b.x,b.y+.023,b.z)
  this.ball.rotation.x+=dt*(b.vz||(m.owner?.vz||0))*4
  this.ball.rotation.z-=dt*(b.vx||(m.owner?.vx||0))*4
  this.shadow.position.set(b.x,.032,b.z)
  const y=cam.aspect<1?8:0,dist=hypot(b.x-f.x,b.z-f.z)
  let pos,aim
  if(m.celebrate>0){
   const p=m.scorer
   pos=V(p.x+3.9*cos(m.clock),1.41,p.z+3.9*sin(m.clock))
   aim=V(p.x,1.19,p.z)
  }else if(m.cam){
   pos=V(clamp(b.x*.62,-14,12)+29+y,18+y,b.z*.88)
   aim=V(b.x*.79,0,b.z*.88)
  }else{
   const k=clamp(dist/27,0,1)
   const x=f.x+(b.x-f.x)*(.23+.25*k),z=f.z+(b.z-f.z)*(.25+.24*k)
   const extra=min(24,dist*.52)
   pos=V(x*.98,5.41+y+extra*.74,z+8.1+extra)
   aim=V(x*.89,.6,z-4.2)
  }
  const a=snap?1:1-Math.exp(-dt*7)
  cam.position.lerp(pos,a);this.aim.lerp(aim,a)
  cam.lookAt(this.aim)
 }
}
function navyColor(){return '#07162b'}
