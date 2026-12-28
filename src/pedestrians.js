import {clamp} from './data.js'

const {hypot,min,max,abs,sqrt,exp}=Math
// While playing, x/z stay on the last public path for the return trip.
// Interaction, collision and map pins use the actor's visible position.
export const personPosition=o=>o?.ballPlaying?o.q.root.position:o

// A grounded step can brake faster than it accelerates. In the air the
// direction at take-off persists. A pressed key only trims the landing.
export function groundStep(state,dx,dz,speed,dt,loose=0,air=false,takeoff=false){
 const v=hypot(state.vx,state.vz)
 const len=hypot(dx,dz),scale=len?speed/len:0
 const ax=dx*scale-state.vx,az=dz*scale-state.vz
 const forward=v>.05?(state.vx*ax+state.vz*az)/v:hypot(ax,az)
 const lateral=v>.05?(state.vz*ax-state.vx*az)/v:0
 const push=takeoff?46:speed>2.1?12.6:9.8
 const brake=19+min(3,v)
 const corner=16.5-min(4,v*.64)
 const demand=hypot(forward/(forward<0?brake:push),lateral/corner)
 const amount=min(1,dt*(air?.093:1-.45*loose)/max(.00001,demand))
 state.vx+=ax*amount;state.vz+=az*amount
 const response=1-exp(-dt*14),rate=amount/max(.0001,dt)
 state.effort+=response*(clamp(forward*rate/push,0,1)-state.effort)
 state.brake+=response*(clamp(-forward*rate/brake,0,1)*min(1,v/3)-state.brake)
 state.bank+=response*(clamp(lateral*rate/corner,-1,1)*min(1,v/3.8)-state.bank)
 return hypot(state.vx,state.vz)
}
export function walkerMotion(){
 return {vx:0,vz:0,effort:0,brake:0,bank:0}
}

// Slow before a bend, proportional to how far the walker will turn.
// An occupied way-point can be passed at shoulder distance. Otherwise
// two people can circle the same exact spot in front of a shop forever.
export function followPath(world,v,dt,speed){
 const {o,path}=v
 const [x,z,rest=0]=path[v.j],dx=x-o.x,dz=z-o.z,d=hypot(dx,dz)
 if(v.rest>0){
  v.rest-=dt;o.pace=0
  return false
 }
 let arrived=d<.097
 if(!arrived&&d<.76){
  const at=q=>Math.abs(q.x-x)<.4&&hypot(q.x-x,q.z-z)<.4
  arrived=(!world.c.driving&&at(world.c))||world.walkers.some(q=>q!==o&&!q.closed&&at(q))
 }
 if(arrived){
  v.j=(v.j+1)%path.length;v.rest=rest
  if(rest){o.pace=0;o.motion=null}
  return true
 }
 const nx=dx/d,nz=dz/d
 if(!rest&&d<1.5){
  const [u,w]=path[(v.j+1)%path.length]
  const dot=(nx*(u-x)+nz*(w-z))/max(.001,hypot(u-x,w-z))
  const exit=speed*(.26+.74*max(0,dot))
  speed=min(speed,sqrt(exit*exit+18*max(0,d-.13)))
 }
 pedestrian(world,o,nx,nz,speed,dt,rest?d:Infinity)
 return false
}

// Sweep past a pedestrian's shoulder. Only remove movement into the
// contact normal, so an obstructed walker can always sidestep or back out.
export function passPeople(world,x,z,stepX,stepZ){
 for(const o of world.walkers){
  if(o.closed||o.aboard||o.serving||o===world.companion||o.staff&&!o.commuting)continue
  const pos=personPosition(o)
  const dx=x-pos.x,dz=z-pos.z
  if(abs(dx)>.98||abs(dz)>.98)continue
  const dist=hypot(dx,dz)
  if(dist<.001||dist>.59+hypot(stepX,stepZ))continue
  const blocked=(stepX*dx+stepZ*dz)/dist
  const overlap=max(0,.57-dist-blocked)
  if(blocked>=0||overlap<=0)continue
  const correction=min(-blocked,overlap)/dist
  stepX+=dx*correction;stepZ+=dz*correction
  o.flinch=clamp(o.flinch||0,-1,1)
  const side=dx*Math.cos(o.q.root.rotation.y)-dz*Math.sin(o.q.root.rotation.y)
  o.flinch=(side<0?-1:1)*min(1,max(abs(o.flinch),-blocked*9))
 }
 return {x:x+stepX,z:z+stepZ}
}

// Steer early around approaching bodies. The side is relative to the
// walker, so opposing walkers both give way to their own right.
export function pedestrian(world,o,nx,nz,speed,dt,stopAt=Infinity){
 const s=o.motion??=walkerMotion()
 let avoid=0,braking=1
 const horizon=.79+min(1.32,speed*.48)
 function predict(q){
  const pos=personPosition(q)
  const dx=pos.x-o.x,dz=pos.z-o.z
  if(abs(dx)>horizon||abs(dz)>horizon)return
  // Two members of a household may step through the same gate in the
  // same frame. Break the tie before steering them towards the same wall.
  if(o.commuting&&q.commuting&&dx*dx+dz*dz<.133&&q.id>o.id)return
  const gap=dx*nx+dz*nz,side=nx*dz-nz*dx
  if(gap<-.05||gap>horizon||abs(side)>.79)return
  const threat=clamp((horizon-gap)/(.72*horizon),0,1)
  const clearance=clamp((.79-abs(side))/.55,0,1)
  const steer=side<-.064?1:-1
  avoid+=steer*clearance*threat
  braking=min(braking,1-.88*clamp((.93-gap)/.5,0,1)*clearance)
 }
 if(!world.c.driving)predict(world.c)
 for(const q of world.walkers)if(q!==o&&!q.closed&&!q.aboard&&!q.serving)predict(q)
 avoid=clamp(avoid,-1,1)
 const tx=nx-nz*avoid,tz=nz+nx*avoid
 const wanted=min(speed*braking,sqrt(2*11*max(0,stopAt-.048)))
 const v=groundStep(s,tx,tz,wanted,dt)
 const dx=s.vx*dt,dz=s.vz*dt
 let x=o.x+dx,z=o.z+dz
 // The original routes have already been checked against doorways.
 // If the detour leaves a pavement, resume the authored centre line.
 if(abs(avoid)>.001&&world.paths?.hits(x,z)){
  x=o.x+nx*v*dt;z=o.z+nz*v*dt
  s.vx=nx*v;s.vz=nz*v
 }
 const angle=Math.atan2(s.vx,s.vz),a=o.q.root.rotation.y
 if(v>.02)o.q.root.rotation.y+=Math.atan2(Math.sin(angle-a),Math.cos(angle-a))*(1-exp(-dt*(v>2?11:8)))
 o.x=o.q.root.position.x=x;o.z=o.q.root.position.z=z
 o.pace=v
}
