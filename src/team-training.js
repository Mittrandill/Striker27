import {cam,group,human,PI,scene} from './engine.js'
import {footballer} from './squad.js'
import {goal} from './drill.js'
import {roleSlot} from './formations.js'
import {teammate} from './rondo-view.js'
import {trainingMotion,passingMotion} from './training-motion.js'
import {Rondo} from './rondo.js'
import {ball} from './props.js'
import {blocks,meeting} from './training.js'

const {sin,cos,atan2,min,max}=Math
const place=(o,x,z,yaw,dt,t,speed=0,pose='')=>{
 o.root.visible=true
 o.root.position.set(x,.023,z)
 o.root.rotation.y=yaw
 o.animate(dt,speed,0,pose,t)
}

// A private practice never creates a second roster. Re-use the players
// from the passing triangle and leave the coach and attendance alone.
export function partnerSession(court,kind){
 const {passing,world:{c}}=court
 passing.prepare(c)
 const {actors,team}=passing
 team.visible=true
 const race=kind==='slalom'
 for(const [i,o] of actors.entries())o.root.visible=race?i===2:i!==2
 if(race)actors[2].changeBib?.(false)
 let lead=0,speed=0,pace=0,previous=0
 return {
  update(g,dt){
   if(race){
    // Keep a clear lane on the right. Let the partner react to slow
    // touches instead of copying each small change of ball velocity.
    pace+=dt
    const gap=g.distance-lead
    speed+=(min(5.93,max(0,g.speed+gap*1.86))-speed)*(1-Math.exp(-dt*6.35))
    lead+=dt*speed
    const o=actors[2],x=3.506+.067*sin(pace*2.156)
    place(o,blocks.slalom.x+x,blocks.slalom.z-lead-.949,PI-.027,dt,pace,speed)
    if(o.bones){
     o.tilt(o.head,.034,.516*(.552+.448*cos(2.22*pace)),0)
     if(g.tries>previous)o.motion.encourage=1
     else o.motion.encourage=(o.motion.encourage||0)*Math.exp(-dt*4)
    }
    previous=g.tries
   }else{
    for(let j=0;j<2;j++){
     const side=j?1:-1,o=actors[j]
     const u=side*4.502,z=2.845
     const goal=g.message==='Gol!'&&g.cooldown>.318
     const track=min(1,g.elapsed*2)*(g.cooldown?min(1,g.cooldown*1.6):1)
     place(o,blocks.drill.x+u,blocks.drill.z+z,atan2(-u,-z)+side*.14*track,dt,g.t+j,0,goal?'cheer':'')
     if(!o.bones)continue
     o.tilt(o.head,.118-g.elapsed*.035,-side*.713*track,0)
     if(g.feed&&g.side===side){
      const t=min(1,(.83-g.feed)/.474)
      const swing=sin(PI*t),k=-side
      o.plantFoot(k,.091*k,.106+.075*swing,.084+.391*swing,.162*k,swing)
      o.tilt(o.bones.Spine1,.094*swing,-.142*k*swing,.108*k*swing)
     }
    }
   }
  },
  end(){
   actors[2].changeBib?.(true)
   for(const o of actors){o.root.visible=true;if(o.motion)delete o.motion.encourage}
   team.visible=false
  }
 }
}

// The same ten squad members move between the huddle, the running
// lanes, the passing triangle and the goal. No second set of shirt numbers.
export class TrainingGroup{
 constructor(court){
  this.court=court
  this.root=group(court.root)
 }
 prepare(){
  if(this.players)return
  const {passing,world:{c}}=this.court
  passing.prepare(c)
  this.coach=human(scene,{look:'track',street:true,coach:true,identity:427,hair:2,skin:1})
  this.root.add(this.coach.root)
  this.players=[...passing.actors]
  for(let j=1;j<=10;j++){
   if([6,9,3,roleSlot(c.role)].includes(j))continue
   const o=teammate(c,footballer(c.club,j,c))
   this.root.add(o.root)
   this.players.push(o)
  }
  this.players.push(this.court.keeper)
  this.secondBall=ball(this.root,0,.13,0)
  this.secondSpot={x:blocks.rondo.x+1,z:blocks.rondo.z-13}
 }
 show(active,keeperInGoal=false){
  const {passing,keeper,training}=this.court
  if(active)this.prepare()
  if(this.secondBall)this.secondBall.visible=false
  this.other=null
  this.root.visible=passing.team.visible=active
  const field=active&&!keeperInGoal
  const parent=field?this.root:training
  if(keeper.root.parent!==parent){
   parent.add(keeper.root)
   if(!field){
    keeper.root.position.set(goal.line-.22,.026,0)
    keeper.root.rotation.y=-PI/2
    keeper.animate(.03)
   }
  }
  keeper.root.visible=field||keeperInGoal
 }
 lead(x,z,angle,dt,t){
  const o=this.coach
  place(o,x,z,angle,dt,t,0,'talk')
  if(!o.bones)return
  const b=o.bones,lift=.5+.5*sin(t*3)
  o.aim(b.RUpperArm,b.RForearm,-.4,-.81,.31+.36*lift,.87)
  o.aim(b.RForearm,b.RHand,.31,.15+.61*lift,1,.88)
 }
 gather(c,clock){
  const {x,z}=meeting
  if(this.last!=null&&clock-this.last<(c.x>-92?1/15:1/30)&&this.root.visible)return
  const dt=min(.1,max(.001,clock-(this.last??clock-.03)))
  this.last=clock
  const near=Math.hypot(c.x-x,c.z-z)<5
  this.lead(x-1,z+1.48,near?atan2(c.x-x+1,c.z-z-1.48):-PI/2,dt,clock)
  this.players.forEach((o,i)=>{
   const a=(i-4.5)*.349,r=3.6+(i%2)*1.35
   const dx=-r*cos(a),dz=r*sin(a)
   place(o,x-1+dx,z+dz,atan2(-dx,-dz),dt,clock+i)
   if(i%3===1){
    const time=clock+i*1.67
    trainingMotion(o,{kind:'stretch',effort:.5-.5*cos(time*1.37),reps:Math.floor(time/4.59)%4})
   }
  })
 }
 stretch(g,dt){
  const {x,z}=meeting
  const player=this.court.world.player
  place(player,x,z,0,dt,g.age)
  trainingMotion(player,g)
  this.players.forEach((o,i)=>{
   const side=i%2?1:-1,row=Math.floor(i/2)
   place(o,x+side*(row<2?2.17+row*2.14:(row-2)*2.18+1.11),z-(row<2?.6:3.1),0,dt,g.age+i)
   trainingMotion(o,g)
  })
  this.lead(x-3.24,z+1.69,2.44,dt,g.age)
  const distance=max(4.55,3.75/cam.aspect)
  cam.position.set(x+.52,2.04+distance*.13,z+distance)
  cam.lookAt(x-(cam.aspect>1.25?1.07:0),cam.aspect>1.25?.93:.25,z-.4)
 }
 run(g,dt){
  const x=-119,z=-33-g.distance,t=g.elapsed
  place(this.court.world.player,x,z,PI,dt,t,g.speed)
  this.players.forEach((o,i)=>{
   const s=i%2?1:-1,k=Math.floor(i/2)
   const dx=s*(k<3?1.91+k*1.88:.94+(k-3)*1.85)
   const dz=k<3?-1.06-k*.45:-4.11
   place(o,x+dx,-33-g.pack+dz+.22*sin(t*2+i),PI,dt,t+i,t?g.target:0)
  })
  this.lead(x+7.65,-57.5,atan2(-7.65,z+57.5),dt,t)
  const distance=max(6,4.85/cam.aspect)
  cam.position.set(x+1.09,3.6,z+distance)
  cam.lookAt(x,.87,z-2)
 }
 rondo(g,dt){
  const {x,z}=blocks.rondo
  this.lead(x-6.92,z-4,1.24,dt,g.age)
  // The second group plays independently, outside the scored triangle.
  const spot=this.secondSpot,b=this.secondBall
  const r=this.other??=new Rondo(70,g.ball.pitch)
  if(r.phase==='ready'&&!r.hold){
   r.select(r.marker.x>0?-1:1);r.input(true)
  }else if(r.hold&&r.power>.5)r.input(false)
  r.step(dt);r.sounds.length=0
  if(r.done)this.other=null
  const snap=!b.visible
  b.visible=true
  b.position.set(spot.x+r.x,r.ball.y+.009,spot.z+r.z)
  b.rotation.set(r.spinX,0,r.spinZ)
  for(let i=0;i<4;i++)passingMotion(this.players[i+3],r,i===3?r.marker:r.runners[i],spot,dt,snap)
  for(let i=7;i<this.players.length;i++){
   const phase=g.age*.73+i*.39,pace=3.88*cos(phase)
   place(this.players[i],x+10+1.8*(i-7),z-14+5.31*sin(phase),atan2(.29,pace),dt,g.age+i,Math.abs(pace))
  }
 }
 shots(g,dt){
  const {x,z}=blocks.drill
  const side=g.side,t=g.t
  this.lead(x-5.9,z+4.68,2.27,dt,t)
  for(let i=0;i<9;i++){
   const o=this.players[i],s=i%2?-1:1,k=Math.floor(i/2)
   const dx=s*(4.5+k*1.33+.16*k*sin(t*1.3+i)),dz=2.84+.57*k+.23*k*cos(.8*t+i)
   place(o,x+dx,z+dz,atan2(-dx,-dz),dt,t+i,0,g.message==='Gol!'&&g.cooldown>.46?'cheer':'')
   if(i<2&&s===side&&o.bones&&g.feed){
    const strike=sin(PI*min(1,(.83-g.feed)/.44))
    o.plantFoot(-1,-.12,.105+.19*strike,.05+.32*strike,.14,1)
   }
  }
 }
}
