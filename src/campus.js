import {T,group,box,mat,batch,scene} from './engine.js'
import {mastX,mastZ,lightHeight} from './training-light.js'

// The detailed training centre, including its floor, is put to sleep when
// the player crosses town. Keep the real pitch and a batched silhouette
// visible from roofs, upstairs windows and the raised railway.
export function distantCampus(centre,pitch){
 const p=group(scene,centre.x,0,centre.z)
 p.name='Aster AC · Uzak görünüm'
 const field=pitch.clone(false)
 field.castShadow=false
 p.add(field)
 const chalk='#ece4cf',frame='#233c4b',steel='#748691',glass='#344951'
 const block=(w,h,d,x,y,z,c)=>{
  const m=box(p,w,h,d,x,y,z,mat(c,.93))
  m.castShadow=false
  return m
 }
 // The two banks of the training ground overlap the neighbouring tiles
 // slightly. No new walking surface or interaction bounds are registered.
 block(107,.38,120,5,-.225,-.25,'#698451')
 block(20.18,.12,118.8,48,-.076,-.25,'#978f82')
 block(12.15,3.76,19,46,1.87,-10.5,glass)
 block(13.28,.36,20.46,46,3.93,-10.5,chalk)
 block(12.83,.18,20,46,4.18,-10.5,steel)
 block(6,.52,3.1,46,3.02,.53,frame)
 for(let i=0;i<=9;i++)block(12.5,3.97,.26,46,1.96,-20+i*2.09,chalk)
 for(const z of [-46,-31,16,28]){
  block(20.1,.04,4,48,.002,z,'#b39a82')
 }
 for(let j=0;j<5;j++)block(4.66-j*.823,.43,37,-41.71-j*.407,.214+j*.423,0,j%2?'#16727b':frame)
 block(6.5,.34,38.2,-41.56,6.05,0,chalk).rotation.z=.074
 block(.29,.52,38.3,-38.37,6.16,0,'#16727b')
 for(const z of [-18,-9,0,9,18])block(.36,5.91,.36,-44,2.95,z,frame)
 for(const s of [-1,1]){
  block(.46,1.11,118,38*s,.56,0,'#546770')
  block(76,1.15,.28,0,.58,56.8*s,steel)
  block(1.62,1.91,6.21,36.4,.954,12*s,'#295a63')
  block(1.94,.2,6.34,36.4,1.98,12*s,'#dfdace')
  for(const side of [-1,1]){
   block(.17,2.47,.17,3.72*side,1.23,52.5*s,chalk)
   block(.33,lightHeight,.33,mastX*side,lightHeight/2,mastZ*s,steel)
   const angle=Math.atan2(-side*26,-s*19)
   block(3.2,1.87,.54,mastX*side,lightHeight,mastZ*s,frame).rotation.y=angle
  }
  block(7.55,.17,.17,0,2.45,s*52.5,chalk)
 }
 batch(p)
 const lens=new T.MeshBasicMaterial({color:0xffffff})
 const panels=new T.InstancedMesh(new T.BoxGeometry(2.9,1.44,.13),lens,4)
 p.add(panels)
 const placement=new T.Matrix4()
 let i=0
 for(const x of [-mastX,mastX])for(const z of [-mastZ,mastZ]){
  const a=Math.atan2(-x/mastX*26,-z/mastZ*19)
  panels.setMatrixAt(i++,placement.makeRotationY(a).setPosition(x+.27*Math.sin(a),lightHeight,z+.27*Math.cos(a)))
 }
 return (visible,level)=>{
  p.visible=visible
  if(visible)lens.color.setScalar(.44+level*7.34)
 }
}
