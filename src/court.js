import {T,scene,group,cam,blob,flat,human,box,cyl,batch,PI,aimSun} from './engine.js'
import {pitchConditions} from './ball-physics.js'
import {savePose} from './football-motion.js'
import {clubParking} from './team-bus.js'
import {clubs} from './data.js'
import {footballer} from './squad.js'
import {ball} from './props.js'
import {Finishing,Slalom,PaceRun,gates,goal,radius,barrier,freeDistance} from './drill.js'
import {GymSet} from './gym-set.js'
import {TrainingGroup,partnerSession} from './team-training.js'
import {pending} from './sun-crew.js'
import {blocks,meeting,gathering,onPitch,strain} from './training.js'
import {finishingMotion} from './training-motion.js'
import {PassingArea} from './rondo-view.js'
import {trainingGround,centre,spot} from './club-pitch.js'
import {clubhouse,approach,inClub,clubRoom} from './clubhouse.js'

const course=blocks.slalom
const hand=new T.Vector3()
const lightTarget=new T.Vector3()
const floodColor=new T.Color(0xe4efff),floodDirection=new T.Vector3(23,27,-19)
function resetPivot(o){
 if(!o.pivot)return
 o.pivot.position.set(0,0,0)
 o.pivot.rotation.set(0,0,0)
}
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

function wallDummies(root){
 const wall=group(root,blocks.freeKick.x,0,blocks.freeKick.z+barrier.distance)
 const orange='#ff6526',navy='#16304a'
 for(let i=0;i<4;i++){
  const x=(i-1.5)*barrier.half*.5
  box(wall,.57,.06,.41,x,.045,0,navy)
  for(const side of [-1,1]){
   cyl(wall,.031,.038,1.5,x+side*.167,.79,0,orange,8)
   box(wall,.057,.63,.086,x+side*.255,1.25,0,orange)
  }
  box(wall,.49,.82,.067,x,1.17,0,orange)
  for(let j=0;j<4;j++)box(wall,.035,.6,.075,x+(j-1.5)*.096,1.18,0,navy)
  cyl(wall,.132,.111,.344,x,barrier.height-.172,0,orange,12)
  box(wall,.55,.062,.105,x,1.54,0,'#fff4c7')
 }
 batch(wall)
 wall.visible=false
 return wall
}

function prepareKeeper(o,g){
 if(!o.bones)return
 if(g.goalie.save)return savePose(o,g.goalie,false)
 const b=o.bones
 const arrival=g.caught?1:Math.min(1,Math.max(0,(g.x-g.line+7)/6))*(g.cooldown?Math.min(1,g.cooldown/.78):1)
 const side=Math.max(-1,Math.min(1,g.z-g.keeper))*arrival
 const low=arrival*Math.max(0,1-g.y)
 o.actor.position.y-=.098+low*.235
 o.tilt(b.Spine1,.23+low*.18,0,-side*.45)
 o.tilt(b.Head,-.18,0,side*.19)
 for(const k of [1,-1]){
  const p=k===1?'L':'R'
  o.plantFoot(k,k*.256,.105,-.035,0,1)
  hand.set(k*(.436-.316*arrival)+side,.84+arrival*(Math.min(1.85,g.y)-.84),.39)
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
  this.depart=clubParking(world,this.root)
  // Turn the local shooting axis towards the south goal. The keeper, ball,
  // and reticle now share the same coordinate system as the ball flight.
  const p=this.training=group(this.root,spot.x,0,spot.z)
  p.rotation.y=-PI/2
  world.hotSpot(spot.x,spot.z,'drill','Şut çalış · 5 vuruş',2.11)
  world.hotSpot(course.x,course.z,'slalom','Topla slalom · 6 kapı',2.28)
  this.passing=new PassingArea(this.root)
  world.hotSpot(blocks.rondo.x,blocks.rondo.z,'rondo','Üçe bir pas · 5 başarılı pas',2.07)
  this.wall=wallDummies(this.root)
  this.freeBall=ball(this.root,blocks.freeKick.x,radius+.008,blocks.freeKick.z,radius)
  world.hotSpot(blocks.freeKick.x,blocks.freeKick.z,'freeKick','Frikik çalış · 5 vuruş',2.25)
  this.target=cones(this.root)
  this.target.visible=false
  this.practiceBall=ball(this.root,course.x,radius+.01,course.z,radius)
  this.contact=blob(this.root,course.x,.018,course.z,.45,.27,.81)
  this.ball=ball(p,0,radius+.008,0,radius)
  this.shade=blob(p,0,.017,0,.55,.37,.87)
  const keeper=footballer(world.c.club,0,world.c)
  this.keeper=human(p,{identity:keeper.id,name:keeper.name.split(' ').at(-1),num:keeper.number,skin:keeper.skin,hair:keeper.hair,
   shirt:'#faae1c',trim:'#212734',gloves:true,club:clubs[world.c.club][1]})
  this.keeper.root.position.set(goal.line-.22,.026,0)
  this.keeper.root.rotation.y=-PI/2
  this.squad=new TrainingGroup(this)
  this.focus=new T.Mesh(new T.RingGeometry(.174,.207,28),flat('#bcff28').clone())
  this.focus.material.depthTest=false;this.focus.renderOrder=4
  p.add(this.focus);this.focus.rotation.y=-PI*.5;this.focus.visible=false
 }
 pitchSpot(c){
  if(!onPitch(c.x,c.z))return
  const here=Math.hypot(c.x-meeting.x,c.z-meeting.z)<=5
  return {id:'pitch',name:here&&gathering(c)?'Fuat Hoca · Takım idmanına katıl':'Saha · Antrenman seç'}
 }
 inside(x,z){return inClub(x,z)}
 location(x,z){
  if(inClub(x,z))return clubRoom(x,z)
  if(x> -81.5&&z> -48&&z< -23)return 'Kulüp otoparkı'
  if(x<centre.x-38)return 'Bebek SK · Batı tribünü'
  if(x<centre.x+38)return 'Kulüp sahası'
  return 'Bebek SK · Spor tesisleri'
 }
 view(c,light){
  this.root.visible=c.x< -33
  if(!this.root.visible)return
  this.field.track(c)
  if(this.world.pastime?.type!=='break'){
   const active=!!gathering(c)&&Math.hypot(c.x-meeting.x,c.z-meeting.z)<58
   this.squad.show(active)
   if(active)this.squad.gather(c,this.world.clock)
  }
  this.training.visible=Math.hypot(c.x-spot.x,c.z-spot.z)<48
  this.interior.visible=Math.hypot(c.x+74,c.z+68.5)<26
  if(onPitch(c.x,c.z))this.illuminate(light,c)
  else this.field.lights(light<.48)
  // Reuse existing point lights where the shops and promenade are out of
  // range. The renderer keeps the same number of lights in every district.
  if(inClub(c.x,c.z)){
   const lamp=this.world.shopLight
   lamp.position.set(-74,2.94,c.z)
   lamp.intensity=10
  }
  if(c.x< -82&&light<.48&&!onPitch(c.x,c.z)){
   const lamp=this.world.streetLight
   lamp.position.set(c.x,6,c.z)
   lamp.intensity=62*(.48-light)
  }
 }
 start(kind,team=false){
  const {c,grasp,umbrella}=this.world
  this.kind=kind;this.team=team
  const free=kind==='freeKick'
  this.squad.show(team,kind==='drill'||free)
  this.partner=pending(c,kind)
  if(this.partner&&!team&&(kind==='drill'||kind==='slalom'))this.pair=partnerSession(this,kind)
  this.game=kind==='stretch'?new GymSet(kind):kind==='run'?new PaceRun():
   kind==='slalom'?new Slalom():kind==='rondo'?this.passing.start(this.world):
   new Finishing(c.stats[1]-(strain(c).reduced?22:0),free,team||!!this.pair,pitchConditions(c))
  this.kick=false
  this.root.visible=this.training.visible=true
  grasp.view(false);grasp.dress('kit',0,c)
  if(umbrella?.current)umbrella.current.shaft.visible=false
  this.target.visible=kind==='slalom'
  this.freeBall.visible=!free
  this.wall.visible=free
 }
 end(){
  this.pair?.end()
  this.pair=this.partner=null
  if(this.kind==='rondo')this.passing.reset()
  this.squad.show(false);this.squad.last=null
  this.team=false;this.game=null;this.focus.visible=this.target.visible=this.wall.visible=false
  this.freeBall.visible=true
  this.practiceBall.position.set(course.x,radius+.01,course.z)
  this.contact.position.set(course.x,.018,course.z)
  this.ball.position.set(0,radius+.008,0);this.keeper.root.position.set(goal.line-.22,.026,0)
  resetPivot(this.keeper)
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
  const event=this.play(dt,dir,advance)
  this.pair?.update(this.game,dt)
  const w=this.world,v=w.weather.update(w.c,dt,w.sun)
  this.field.track(w.player.root.position)
  lightTarget.copy(w.player.root.position)
  if(this.kind==='freeKick'||this.kind==='drill')lightTarget.z+=this.game.line*.5
  if(this.kind==='rondo')lightTarget.z-=4
  this.illuminate(v.daylight*(1-.58*v.cloud),lightTarget)
  aimSun(w.sun,lightTarget)
  return event
 }
 illuminate(light,point){
  this.field.lights(light<.48)
  const amount=Math.max(0,1-light/.48)
  if(!amount)return
  const {sun,hemi,offset}=this.world.sun
  // Use the same shadow pass for the strongest bank of floodlights.
  sun.intensity+=amount*2.54;hemi.intensity+=amount*.74
  sun.color.lerp(floodColor,amount)
  offset.lerp(floodDirection,amount)
  const lamp=this.world.streetLight
  lamp.position.set(point.x,7,point.z)
  lamp.intensity=amount*14
 }
 play(dt,dir,advance){
  if(this.kind==='slalom')return this.slalom(dt,dir,advance)
  if(this.kind==='stretch'){
   this.game.step(dt)
   return this.squad.stretch(this.game,dt)
  }
  if(this.kind==='run'){
   this.game.step(dt,advance)
   return this.squad.run(this.game,dt)
  }
  if(this.kind==='rondo'){
   this.passing.update(this.world,this.game,dt)
   if(this.team)this.squad.rondo(this.game,dt)
   return
  }
  const g=this.game,p=this.world.player
  const speed=g.speed
  const event=g.step(dt,dir)
  if(!speed&&g.speed)this.kick=true
  const origin=g.freeKick?blocks.freeKick:spot
  const follow=Math.min(1,g.elapsed/.73),fade=Math.min(1,Math.max(0,g.cooldown/.69))
  const push=follow*follow*(3-2*follow)*(g.cooldown?fade*fade*(3-2*fade):1)
  const distance=Math.max(g.freeKick?6.45:4.88,8.4/cam.aspect-g.line)
  cam.position.set(origin.x-(g.freeKick?1.6:1.32)-.17*g.aim*push,(g.freeKick?2.9:2.12)+.55*push,origin.z-distance+push*1.52)
  cam.lookAt(spot.x-.07-.36*push*g.aim,1.05+.13*push,spot.z+goal.line)
  this.focus.visible=!g.flying
  this.focus.scale.setScalar(g.freeKick?1.42:1)
  this.focus.position.set(goal.line-.62,g.targetHeight,g.aim)
  const x=g.x-(g.freeKick?freeDistance-goal.line:0),z=g.z
  this.shade.position.set(x,.017,z)
  this.ball.position.set(x,g.y+.008,z)
  this.ball.rotation.set(g.spin,0,g.roll)
  if(this.team)this.squad.shots(g,dt)
  this.field.flex(g.net)
  this.keeper.root.position.set(goal.line+g.goalie.z-52.5,.026,g.keeper)
  resetPivot(this.keeper)
  this.keeper.animate(dt,0,0,'',g.t)
  prepareKeeper(this.keeper,g)
  p.root.visible=true
  finishingMotion(p,g,origin,dt)
  return event
 }
}
