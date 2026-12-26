import {T,group,cam,blob,flat,human,cyl,batch,scene} from './engine.js'
import {blocks,strain} from './training.js'
import {pitchConditions} from './ball-physics.js'
import {clubs} from './data.js'
import {footballer} from './squad.js'
import {ball} from './props.js'
import {passingMotion} from './training-motion.js'
import {Rondo} from './rondo.js'

export function teammate(c,q,marker=false){
 const club=clubs[c.club]
 return human(scene,{identity:q.id,serial:q.id,pattern:c.club,num:q.number,club:club[1],
  name:q.name.split(' ').at(-1),skin:q.skin,hair:q.hair,height:q.height,mass:q.mass,
  underBib:marker?{shirt:club[2],trim:club[3],boots:'#edf1ec'}:null,
  shirt:marker?'#f55722':club[2],trim:marker?'#1a2437':club[3],boots:marker?'#292322':'#edf1ec'})
}

const spot=blocks.rondo
export class PassingArea{
 constructor(root){
  const area=this.area=group(root,spot.x,0,spot.z)
  const corners=group(area)
  for(const s of [-1,1])for(const [x,z] of [[1.35,.92],[6.43,-9.36],[6.43,-6.33]]){
   cyl(corners,.073,.215,.097,s*x,.068,z,'#26aff2',20)
   cyl(corners,.043,.09,.016,s*x,.122,z,'#faf9e7',20)
  }
  batch(corners)
  this.ball=ball(area,0,.129,0,.12)
  this.shadow=blob(area,0,.023,0,.45,.28,.76)
  this.target=new T.Mesh(new T.RingGeometry(.59,.65,48),flat('#bcff28'))
  this.target.rotation.x=-Math.PI*.5
  area.add(this.target)
  this.target.visible=false
  this.team=group(root)
 }
 prepare(c){
  if(this.actors)return
  this.squad=[6,9,3].map(j=>footballer(c.club,j,c))
  this.actors=this.squad.map((q,i)=>{
   const o=teammate(c,q,i===2)
   this.team.add(o.root)
   return o
  })
 }
 pose(g,dt,snap){
  for(let i=0;i<3;i++)passingMotion(this.actors[i],g,g.runners[i]||g.marker,spot,dt,snap)
 }
 start(world){
  this.prepare(world.c)
  this.team.visible=this.target.visible=true
  const game=new Rondo(world.c.stats[2]-(strain(world.c).reduced?22:0),pitchConditions(world.c))
  this.pan=this.push=0
  this.pose(game,.01,true)
  this.snap=true
  return game
 }
 reset(){
  this.target.visible=false
  this.ball.position.set(0,.12,0);this.shadow.position.set(0,.023,0)
 }
 update(world,g,dt){
  g.step(dt)
  this.pose(g,dt,false)
  passingMotion(world.player,g,null,spot,dt,this.snap)
  this.snap=false
  this.target.visible=g.canPass||g.queued||g.phase==='plant'
  this.target.position.set(g.target.x,.03,g.target.z)
  this.ball.position.set(g.x,g.ball.y+.009,g.z)
  this.ball.rotation.set(g.spinX,0,g.spinZ)
  this.shadow.position.set(g.x,.023,g.z)
  // The far touchlines determine horizontal framing in portrait mode.
  const extra=Math.max(0,6.58/(Math.tan(cam.fov*Math.PI/360)*cam.aspect)-12)
  const wide=cam.aspect>1.87
  const blend=1-Math.exp(-dt*4.1)
  this.pan+=(g.x*.15-this.pan)*blend
  this.push+=(-g.z*.097-this.push)*blend
  cam.position.set(spot.x+this.pan*.46,4.42+.69*extra+.26*this.push,spot.z+(wide?6.84:5.94)+.72*extra-this.push*.47)
  cam.lookAt(spot.x+this.pan,wide?.57:.79,spot.z-4.63-this.push)
 }
}
