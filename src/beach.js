import {T,PI,cos,sin,random,group,mesh,box,beam,ell,cyl,batch,finish,label,blob} from './engine.js'
import {sandHeight,shore} from './waves.js'
import {shrub} from './foliage.js'
import {sandSurface} from './sand-surface.js'
import {swimSign} from './swim-markers.js'

function parasol(world,p,x,z,color,angle){
 const y=sandHeight(x,z),q=group(p,x,y,z)
 q.rotation.y=angle
 const wood=finish('timber','#b57849'),fabric=finish('canvas',color)
 cyl(q,.027,.041,2.45,0,1.19,0,wood)
 world.wall(x,z,.19,.19,false)
 for(let i=0;i<12;i++){
  const a=i*PI/6,m=i%2?fabric:finish('canvas','#ffefc7')
  for(const [top,bottom,h,y] of [[.025,1.356,.535,2.164],[1.356,1.35,.139,1.831]]){
   const g=new T.CylinderGeometry(top,bottom,h,3,1,true,a,PI/6)
   mesh(q,g,m,0,y,0)
  }
  beam(q,[0,2.38,0],[sin(a)*1.36,1.88,cos(a)*1.36],.011,wood,4)
 }
 ell(q,.069,.104,.069,0,2.45,0,'#ecce88')
 blob(q,0,.095,0,3.96,3.98,.6)
 for(const s of [-1,1]){
  const dx=s*.83
  for(const side of [-1,1]){
   beam(q,[dx+side*.333,.18,-.94],[dx+side*.333,.18,.93],.038,wood)
   beam(q,[dx+side*.333,.18,-.36],[dx+side*.333,.738,-.95],.031,wood)
   for(const j of [-1,1])box(q,.074,.41,.076,dx+side*.329,.03,j*.65,wood)
  }
  box(q,.63,.072,1.35,dx,.184,.29,fabric)
  box(q,.63,.061,.836,dx,.45,-.655,fabric).rotation.x=.76
  box(q,.645,.047,.39,dx,.245,.655,finish('canvas','#ffe8bd'))
  world.wall(x+dx*cos(angle),z-dx*sin(angle),.91,2.08,false)
 }
 batch(q)
}
export function beach(world){
 const p=group(world.static)
 sandSurface(world,p)
 swimSign(world,p)
 for(const s of [-1,1]){
  const x=-42.5+s*15
  box(p,.38,1.83,12,x,-.895,21.5,finish('masonry','#d1ba9c',1,5))
  for(let j=0;j<12;j++){
   const z=25.69+j*.58
   ell(p,.46+random(j)*.46,.29+random(2*j)*.48,.64,x+random(j)*.24,-.22-.057*j,z,finish('highland','#c7b198'),7)
  }
  world.wall(x,28.27,.8,6.4,false)
 }
 for(const [i,x] of [-54.3,-48.9,-36.3,-30.77].entries()){
  parasol(world,p,x,21.2+sin(i*4),i%2?'#1b8586':'#ce5537',.17*cos(i*6.7))
  for(let j=0;j<5;j++)shrub(p,x-1.28+.59*j,.036,16.75+.36*sin(j),.44,.82,26,i*5+j,true)
 }
 const wood=finish('timber','#926643')
 for(let j=0;j<16;j++){
  const z=15.67+j*.342
  box(p,2.21,.068,.316,-42.5,sandHeight(-42.5,z)+.049,z,wood)
 }
 for(const s of [-1,1]){
  cyl(p,.055,.064,2.79,-44.95+s*.932,1.31,16.92,wood)
  world.wall(-44.95+s*.932,16.92,.13,.13)
 }
 box(p,2.17,.65,.115,-44.95,2.24,16.92,wood)
 label(p,'  BEBEK   PLAJI  ',2.08,.53,-44.95,2.24,16.85,'#1a6763','#fff1c8',PI)
 // The last high tide leaves small groups of half-buried stone and shell.
 const minerals=['#a48462','#726057','#d6b38e','#ffefcd','#bd9871','#987c69']
 for(let j=0;j<53;j++){
  const centre=-56+random(j+8)*27,depth=1.68+random(j+147)**2*2.5
  const count=1+Math.floor(random(j+63)**2*7)
  for(let i=0;i<count;i++){
   const k=j*13+i+181,x=centre+.74*(random(k)-.5)
   const z=shore(x)-depth+.34*(random(k+230)-.5)
   const r=.009+.044*random(k+711)**3
   const stone=ell(p,r,r*.32,r*(.48+.42*random(k+853)),x,sandHeight(x,z)+r*.086,z,
    minerals[Math.floor(random(k+1251)*minerals.length)],5)
   stone.rotation.set(.31*(random(k+1529)-.5),k,.33*(random(k+890)-.5))
  }
 }
 batch(p)
}
