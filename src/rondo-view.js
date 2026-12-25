import {T,group,cam,blob,flat,human,cyl,batch,scene} from './engine.js'
import {blocks} from './training.js'
import {clubs} from './data.js'
import {footballer} from './squad.js'
import {ball} from './props.js'
import {passingMotion} from './training-motion.js'
import {Rondo} from './rondo.js'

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
  this.ball=ball(area,0,.12,0,.11)
  this.shadow=blob(area,0,.023,0,.45,.28,.76)
  this.target=new T.Mesh(new T.RingGeometry(.59,.65,48),flat('#bcff28'))
  this.target.rotation.x=-Math.PI*.5
  area.add(this.target)
  this.target.visible=false
  this.team=group(root)
 }
 prepare(c,clock){
  const distance=(c.x-spot.x)**2+(c.z-spot.z+4)**2
  this.team.visible=distance<29*29
  if(!this.team.visible)return
  if(!this.actors){
   const club=clubs[c.club]
   // Use stable shirt slots outside all three user positions.
   this.squad=[6,9,3].map(j=>footballer(c.club,j,c))
   this.actors=this.squad.map((q,i)=>{
    const marker=i===2
    const o=human(scene,{identity:q.id,serial:q.id,pattern:c.club,num:q.number,club:club[1],
     name:q.name.split(' ').at(-1),skin:q.skin,hair:q.hair,height:q.height,mass:q.mass,
     shirt:marker?'#f55722':club[2],trim:marker?'#1a2437':club[3],boots:marker?'#292322':'#edf1ec'})
    this.team.add(o.root)
    return o
   })
   this.idle=new Rondo(c.stats[2])
  }
  // On arrival the two receivers and the defender are already warming up.
  // No invisible wall or new clock in the rest of the town.
  const dt=Math.min(.1,Math.max(0,clock-(this.last??clock-.04)))
  if(dt<1/30)return
  this.last=clock
  this.idle.step(dt)
  this.pose(this.idle,dt,!this.warm)
  this.warm=true
 }
 pose(g,dt,snap){
  for(let i=0;i<3;i++)passingMotion(this.actors[i],g,g.runners[i]||g.marker,spot,dt,snap)
 }
 start(world){
  this.prepare(world.c,world.clock)
  this.target.visible=true
  const game=this.idle
  game.skill=world.c.stats[2]
  this.snap=true
  this.idle=null
  return game
 }
 reset(c){
  this.idle=new Rondo(c.stats[2])
  this.warm=this.target.visible=false
  this.ball.position.set(0,.12,0);this.shadow.position.set(0,.023,0)
 }
 update(world,g,dt){
  g.step(dt)
  this.pose(g,dt,false)
  passingMotion(world.player,g,null,spot,dt,this.snap)
  this.snap=false
  this.target.visible=g.phase==='ready'||g.phase==='plant'
  this.target.position.set(g.target.x,.03,g.target.z)
  this.ball.position.set(g.x,.119,g.z)
  this.ball.rotation.set(g.spinX,0,g.spinZ)
  this.shadow.position.set(g.x,.023,g.z)
  // The far touchlines determine horizontal framing in portrait mode.
  const extra=Math.max(0,6.58/(Math.tan(cam.fov*Math.PI/360)*cam.aspect)-12)
  const wide=cam.aspect>1.87
  cam.position.set(spot.x,4.82+.69*extra,spot.z+(wide?6.74:5.64)+.72*extra)
  cam.lookAt(spot.x,wide?.57:.79,spot.z-4.63)
 }
}
