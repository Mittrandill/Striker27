import {T,group,mesh,flat,poster,canvasMat,cam,PI} from './engine.js'
import {course} from './cycle-trial.js'

export function cycleMarkers(){
 const root=group(),lime=flat('#bcfb3d',1.2),amber=flat('#ffb046')
 const ring=new T.RingGeometry(.93,1,48)
 const signs=course.map((p,i)=>canvasMat(384,176,q=>{
  const finish=i===course.length-1
  q.fillStyle='#102135'
  q.beginPath();q.roundRect(4,4,376,132,28);q.fill()
  q.strokeStyle=q.fillStyle='#bcfb3d';q.lineWidth=8;q.stroke()
  q.beginPath();q.moveTo(160,132);q.lineTo(224,132);q.lineTo(192,174);q.fill()
  if(!i||finish){
   for(let row=0;row<4;row++)for(let col=0;col<4;col++)if((row+col)%2===0)q.fillRect(32+col*17,36+row*17,17,17)
  }
  q.textAlign='center';q.fillStyle='#fff';q.font='900 72px Arial'
  q.fillText(!i?'START':finish?'FİNİŞ':i+' / '+(course.length-1),!i||finish?230:192,95,238)
 },true,true))
 const active=mesh(root,ring,lime,0,0,0,false)
 const preview=mesh(root,ring,amber,0,0,0,false)
 active.rotation.x=preview.rotation.x=-PI/2
 const flag=group(root)
 for(const m of signs)poster(flag,2.05,.94,0,0,0,m)
 function mark(o,p,snow){
  o.position.set(p.x,.082+snow.depth(p.x,p.z),p.z)
  o.scale.setScalar(p.r)
 }
 return (trial,snow,clock)=>{
  root.visible=!!trial?.active
  if(!root.visible)return
  const p=trial.target,next=course[trial.next+1]
  mark(active,p,snow)
  preview.visible=!!next
  if(next)mark(preview,next,snow)
  for(const [i,o] of flag.children.entries())o.visible=i===trial.next
  flag.position.set(p.x,2.9+.075*Math.sin(clock*3),p.z)
  flag.quaternion.copy(cam.quaternion)
 }
}
