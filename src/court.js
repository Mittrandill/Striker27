import {T,scene,group,cam,blob,flat,human,PI} from './engine.js'
import {ball} from './props.js'
import {Finishing,goal,radius} from './drill.js'
import {trainingGround,centre,spot} from './club-pitch.js'
import {clubhouse,approach,inClub,clubRoom} from './clubhouse.js'

export class Court {
 constructor(world){
  this.world=world
  this.root=group(scene)
  this.field=trainingGround(world,this.root)
  this.interior=clubhouse(world,this.root)
  approach(world,group(this.root))
  // Turn the local shooting axis towards the south goal. The keeper, ball,
  // and reticle now share the same coordinate system as the ball flight.
  const p=this.training=group(this.root,spot.x,0,spot.z)
  p.rotation.y=-PI/2
  world.hotSpot(spot.x,spot.z,'drill','Şut çalış · 5 vuruş',2.11)
  this.ball=ball(p,0,radius+.008,0,radius)
  this.shade=blob(p,0,.017,0,.55,.37,.87)
  this.keeper=human(p,{skin:2,hair:2,shirt:'#f57130',trim:'#212734',num:1})
  this.keeper.root.position.set(goal.line-.22,.026,0)
  this.keeper.root.rotation.y=-PI/2
  this.focus=new T.Mesh(new T.RingGeometry(.174,.207,28),flat('#bcff28'))
  p.add(this.focus);this.focus.rotation.y=-PI*.5;this.focus.visible=false
 }
 inside(x,z){return inClub(x,z)}
 location(x,z){
  if(inClub(x,z))return clubRoom(x,z)
  if(x<centre.x-38)return 'Bebek SK · Batı tribünü'
  if(x<centre.x+38)return 'Kulüp sahası'
  return 'Bebek SK · Spor tesisleri'
 }
 view(c,light){
  this.root.visible=c.x< -33
  if(!this.root.visible)return
  this.training.visible=Math.hypot(c.x-spot.x,c.z-spot.z)<48
  this.interior.visible=Math.hypot(c.x+74,c.z+68.5)<26
  this.field.lights(light<.48)
  // Reuse existing point lights where the shops and promenade are out of
  // range. The renderer keeps the same number of lights in every district.
  if(inClub(c.x,c.z)){
   const lamp=this.world.shopLight
   lamp.position.set(-74,2.94,c.z)
   lamp.intensity=10
  }
  if(c.x< -82&&light<.48){
   const lamp=this.world.streetLight
   lamp.position.set(c.x,6,c.z)
   lamp.intensity=62*(.48-light)
  }
 }
 start(){
  this.game=new Finishing(this.world.c.stats[1])
  this.root.visible=this.training.visible=true
 }
 end(){
  this.game=null;this.focus.visible=false
  this.ball.position.set(0,radius+.008,0);this.keeper.root.position.z=0
  this.shade.position.set(0,.017,0)
  this.field.flex(null)
 }
 update(dt,dir){
  const g=this.game,p=this.world.player
  const event=g.step(dt,dir)
  const distance=Math.max(4.68,8.4/cam.aspect-goal.line)
  cam.position.set(spot.x-.99,1.92,spot.z-distance)
  cam.lookAt(spot.x-.07,1.05,spot.z+goal.line)
  this.focus.visible=!g.flying
  this.focus.position.set(goal.line-.62,g.targetHeight,g.aim)
  this.shade.position.set(g.x,.017,g.z)
  this.ball.position.set(g.x,g.y+.008,g.z)
  this.ball.rotation.z=-g.x*3.55
  this.field.flex(g.net)
  this.keeper.root.position.z=g.keeper
  this.keeper.animate(dt,g.cooldown?0:2.08,0,g.message==='Kurtarış!'?'cheer':'',g.t)
  p.root.visible=true;p.root.position.set(spot.x+.217,.025,spot.z-.51)
  p.root.rotation.y=-Math.atan2(g.aim,goal.line)
  p.animate(dt,0,g.flying?Math.max(0,.81-g.elapsed*2.7):0,'',g.t)
  return event
 }
}
