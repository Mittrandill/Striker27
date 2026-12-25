import {T,scene,group,cam,blob,flat,human,box,cyl,batch,PI} from './engine.js'
import {ball} from './props.js'
import {Finishing,Slalom,gates,goal,radius} from './drill.js'
import {blocks} from './training.js'
import {finishingMotion} from './training-motion.js'
import {PassingArea} from './rondo-view.js'
import {trainingGround,centre,spot} from './club-pitch.js'
import {clubhouse,approach,inClub,clubRoom} from './clubhouse.js'

const course=blocks.slalom
const hand=new T.Vector3()
function cones(parent){
 const root=group(parent,course.x,0,course.z)
 for(const g of gates)for(const s of [1,-1]){
  const x=g.x+s*g.width/2,z=-g.distance
  box(root,.296,.035,.296,x,.025,z,'#de4816')
  cyl(root,.029,.128,.336,x,.202,z,'#ff6416',14)
  cyl(root,.063,.081,.059,x,.288,z,'#fffaeb',14)
 }
 batch(root)
 const target=group(root)
 box(target,2,.018,.164,0,.029,0,flat('#baff43'))
 for(const s of [-1,1])box(target,.076,.018,.51,s*.97,.029,.205,flat('#baff43'))
 return target
}

function prepareKeeper(o,g){
 if(!o.bones)return
 const b=o.bones
 const arrival=Math.min(1,Math.max(0,(g.x-2.5)/8))*(g.cooldown?Math.min(1,g.cooldown/.78):1)
 const side=Math.max(-1,Math.min(1,g.z-g.keeper))*arrival
 const low=arrival*Math.max(0,1-g.y)
 o.actor.position.y-=.098+low*.235
 o.tilt(b.Spine1,.23+low*.18,0,-side*.45)
 o.tilt(b.Head,-.18,0,side*.19)
 for(const k of [1,-1]){
  const p=k===1?'L':'R'
  o.plantFoot(k,k*.256,.105,-.035,0,1)
  hand.set(k*(.436-.316*arrival)+side*.71,.84+arrival*(Math.min(1.85,g.y)-.84),.39+.1*arrival)
  o.reach(b[p+'UpperArm'],b[p+'Forearm'],b[p+'Hand'],k,o.root.localToWorld(hand),1,.072,.04,.85)
 }
}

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
  world.hotSpot(course.x,course.z,'slalom','Topla slalom · 6 kapı',2.28)
  this.passing=new PassingArea(this.root)
  world.hotSpot(blocks.rondo.x,blocks.rondo.z,'rondo','Üçe bir pas · 5 başarılı pas',2.07)
  this.target=cones(this.root)
  this.target.visible=false
  this.practiceBall=ball(this.root,course.x,radius+.01,course.z,radius)
  this.contact=blob(this.root,course.x,.018,course.z,.45,.27,.81)
  this.ball=ball(p,0,radius+.008,0,radius)
  this.shade=blob(p,0,.017,0,.55,.37,.87)
  this.keeper=human(p,{skin:2,hair:2,shirt:'#f57130',trim:'#212734',num:1,gloves:true,club:'BSK'})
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
  if(!this.game)this.passing.prepare(c,this.world.clock)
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
 start(kind='drill'){
  this.kind=kind
  this.game=kind==='slalom'?new Slalom():kind==='rondo'?this.passing.start(this.world):new Finishing(this.world.c.stats[1])
  this.root.visible=this.training.visible=true
  this.world.grasp.view(false)
  this.target.visible=kind==='slalom'
 }
 end(){
  if(this.kind==='rondo')this.passing.reset(this.world.c)
  this.game=null;this.focus.visible=this.target.visible=false
  this.practiceBall.position.set(course.x,radius+.01,course.z)
  this.contact.position.set(course.x,.018,course.z)
  this.ball.position.set(0,radius+.008,0);this.keeper.root.position.z=0
  this.keeper.animate(.01,0)
  this.shade.position.set(0,.017,0)
  this.field.flex(null)
 }
 slalom(dt,dir,advance){
  const g=this.game,p=this.world.player
  const gate=g.step(dt,dir,advance)
  const x=course.x+g.x,z=course.z-g.distance,touch=Math.max(0,g.touch/.375)
  if(g.target){
   this.target.position.set(g.target.x,0,-g.target.distance)
   this.target.scale.x=g.target.width*.49
  }
  this.practiceBall.position.set(x,radius+.012+.032*Math.sin(PI*touch),z)
  this.practiceBall.rotation.set(-g.distance/radius,0,-g.x/radius)
  this.contact.position.set(x,.018,z)
  p.root.visible=true
  p.root.position.set(x+.134*g.side*Math.sin(PI*touch)-.087*g.lateral,.021,z+.433+.172*Math.sin(PI*touch))
  p.root.rotation.y=PI-Math.atan2(g.lateral,2+g.speed)
  p.animate(dt,Math.hypot(g.lateral,g.speed),0,'',g.elapsed)
  if(p.bones){
   p.tilt(p.head,.17,0,0)
   p.tilt(p.bones.Spine1,.026,0,.029*g.lateral)
   if(touch>.68){
    const s=g.side
    p.plantFoot(s,.13*s,.131,.211,.103,(touch-.68)*2.7)
   }
  }
  // A high shoulder view keeps the ball clear even when the next
  // touch is directly in front of the player's planted foot.
  const height=Math.max(5.86,3.35/cam.aspect)
  cam.position.set(x-1.51,height,z+2.06)
  cam.lookAt(course.x+g.x*.65,.4,z-1.46)
  if(gate)return 'Kapı'
 }
 update(dt,dir,advance){
  if(this.kind==='slalom')return this.slalom(dt,dir,advance)
  if(this.kind==='rondo')return this.passing.update(this.world,this.game,dt)
  const g=this.game,p=this.world.player
  const windup=g.windup
  const event=g.step(dt,dir)
  if(windup&&!g.windup)this.kick=true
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
  this.keeper.animate(dt,0,0,'',g.t)
  prepareKeeper(this.keeper,g)
  p.root.visible=true
  finishingMotion(p,g,spot,dt)
  return event
 }
}
