import {PI,V,sin,cos,cam,draw,box,poster,group,finish,canvasMat,batch} from './engine.js'
import {snapshot} from './table-view.js'
import {photoData} from './postcards.js'
import {printTitle} from './story.js'
import {clubs} from './data.js'

// Take a still after the whistle from a camera beside the player. A wide
// commission includes the stand. Avoid nearby bodies, poles and the goal.
export function photograph(field,canvas,wide){
 const m=field?.m,hero=m&&field.humans[m.players.indexOf(m.me)]?.root
 if(!hero?.visible)return
 const pos=hero.getWorldPosition(V()),lens=V(),look=pos.clone()
 const observers=field.humans.concat(field.officials).map(o=>o.root).filter(r=>r!==hero&&r?.visible)
 const range=wide?7.65:3.87
 let best=-Infinity
 for(const da of [.77,-.77,1.145,-1.145,.31,-.31,1.835,-1.835,2.63,-2.63]){
  const angle=hero.rotation.y+(wide?PI:0)+da,x=sin(angle),z=cos(angle)
  const u=pos.x+range*x,v=pos.z+range*z
  let score=-.125*Math.abs(da-.48)
  if(Math.abs(u)>35||Math.abs(v)>52.1)score-=6
  for(const q of observers){
   const dx=q.position.x-pos.x,dz=q.position.z-pos.z
   const along=x*dx+z*dz
   if(along<-.7||along>range+.4)continue
   const d=Math.abs(z*dx-x*dz)
   score-=Math.max(0,(along<0?.58:1.24)-d)*(along<0?1:7)
  }
  if(score<=best)continue
  best=score
  lens.set(u,wide?2.15:1.239,v)
 }
 look.y+=wide?1.26:.995
 const tags=[field.marker,field.receiver,field.power]
 const visible=tags.map(q=>q.visible)
 const {fov}=cam,here=cam.position.clone(),pose=cam.quaternion.clone()
 try{
  for(const q of tags)q.visible=false
  cam.position.copy(lens)
  cam.fov=360/PI*Math.atan((wide?.331:.287)*Math.max(1,1.6/cam.aspect))
  cam.lookAt(look);cam.updateProjectionMatrix()
  draw()
  const src=snapshot(canvas,720,450,'contrast(1.026) saturate(.94)')
  if(photoData(src))return src
 }catch(error){
  // A lost canvas must never prevent settlement of the fixture.
  console.warn('Maç fotoğrafı alınamadı.',error)
 }finally{
  tags.forEach((q,i)=>q.visible=visible[i])
  cam.position.copy(here);cam.quaternion.copy(pose)
  cam.fov=fov;cam.updateProjectionMatrix();cam.updateMatrixWorld()
 }
}

// No image bytes are duplicated in the diary, photo roll or conversations.
// A simulated fixture and a pre-photo save get a printed programme.
export function matchPrint(c){
 const club=clubs[c.storyMatch?.team]||clubs[c.club]
 const m=canvasMat(864,540,g=>{
  g.fillStyle=club[2];g.fillRect(0,0,864,540)
  g.lineWidth=3;g.strokeStyle=club[3];g.strokeRect(28,28,808,484)
  g.textAlign='center';g.fillStyle=club[3];g.font='bold 42px Arial'
  g.fillText('S I D E    N E T',432,149)
  g.fillStyle='#fff2d4';g.font='bold 56px Georgia'
  g.fillText(c.name,432,260,746)
  g.font='bold 33px Arial';g.fillText(printTitle(c),432,351,740)
  g.font='italic 27px Georgia';g.fillText('Sofia Laurent',432,443)
 })
 m.name='Sofia Laurent · Side Net'
 if(photoData(c.storyFrame)){
  const image=new Image()
  image.onload=()=>{
   const g=m.map.image.getContext('2d')
   g.drawImage(image,0,0,864,540);m.map.needsUpdate=true
  }
  image.src=c.storyFrame
 }
 return m
}
export const printCredit=c=>(c.storySponsor?'SIDE NET    /    27':'SIDE NET    /    PORT AZURE')+'     •     SOFIA LAURENT'
export function studioPrint(hall,c){
 const frame=group(hall,-1.975,1.778,.038)
 const walnut=finish('walnut','#b3784a')
 box(frame,1.552,1.122,.059,0,0,0,walnut,.012)
 box(frame,1.482,1.051,.037,0,0,.025,'#f0e3c8')
 poster(frame,1.34,.838,0,.038,.048,matchPrint(c))
 const tag=canvasMat(1024,76,g=>{
  g.fillStyle='#f0e3c8';g.fillRect(0,0,1024,76)
  g.textAlign='center';g.fillStyle='#273731';g.font='bold 29px Arial'
  g.fillText(printCredit(c),512,49)
 })
 poster(frame,1.34,.099,0,-.453,.048,tag)
 batch(frame)
}
