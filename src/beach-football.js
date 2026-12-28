import {beachField as f,gameSeconds,goalLimit,sandStyle} from './beach-plans.js'

const {min,max,hypot,abs,sin,cos,atan2}=Math
const dt=1/120,limit=(x,a,b)=>max(a,min(b,x))
const distance=(a,b)=>hypot(a.x-b.x,a.z-b.z)
const inside=(x,side=f.half)=>limit(x,.3-side,side-.3)
const wing=z=>inside(z,f.width)

function runner(id,i,ability){
 const side=i>>1,dir=side?-1:1
 // Familiar players have a quicker first step. Other locals vary their
 // passing, finishing and preference for keeping the ball.
 const footballer=id>=320&&id<=325||id===215
 const skill=id===0?limit(ability/100,.36,.97):.34+(id*37%19)/80+(footballer?.2:0)
 const style=sandStyle(id)
 return {id,i,side,dir,skill,style,speed:id===0?3.18+skill*.47:2.14+skill*.88+(style==='wing'?.26:0),
  x:0,z:0,vx:0,vz:0,fx:dir,fz:0,move:0,kick:0,reach:0,rest:0,stamina:1,foot:i%2?1:-1,
  goals:0,assists:0,passes:0,won:0,shots:0,touches:0,wait:0,lane:i%2?1:-1}
}
function face(p,x,z){
 const r=hypot(x,z)
 if(r>.0001){p.fx=x/r;p.fz=z/r}
}
function move(p,x,z,speed){
 const r=hypot(x,z),k=r>.001?speed/r:0
 let du=x*k-p.vx,dv=z*k-p.vz
 const accel=min(1,dt*(speed?14:20)/(hypot(du,dv)||1))
 p.vx+=du*accel;p.vz+=dv*accel
 if(r>.03)face(p,x,z)
 p.x=limit(p.x+p.vx*dt,.155-f.half,f.half-.155)
 p.z=limit(p.z+p.vz*dt,.145-f.width,f.width-.145)
 p.move=hypot(p.vx,p.vz)
}
function passingLane(a,b,defenders){
 const time=distance(a,b)/(5.2+distance(a,b)*.64)
 let space=Infinity
 for(const p of defenders){
  // Compare both paths over the same time span. A runner who is clear
  // now can be right in the path of the pass by the time it gets there.
  const dx=a.x-p.x,dz=a.z-p.z
  const u=b.x-a.x+(b.vx-p.vx)*time*.77,v=b.z-a.z+(b.vz-p.vz)*time*.77
  const t=limit(-(dx*u+dz*v)/(u*u+v*v||1),.12,1)
  space=min(space,hypot(dx+u*t,dz+v*t)-t*time*.67)
 }
 return space
}
function obstruct(a,b,defenders){
 let nearest=Infinity
 const u=b.x-a.x,v=b.z-a.z
 for(const p of defenders){
  const t=limit(((p.x-a.x)*u+(p.z-a.z)*v)/(u*u+v*v||1),0,1)
  nearest=min(nearest,hypot(p.x-a.x-u*t,p.z-a.z-v*t))
 }
 return nearest
}
const controls=()=>({x:0,z:0,run:false,held:false,power:0,shot:null,pass:null,ask:0})

// Local coordinates are in pitch metres. Rendering, camera, saved career
// time and keyboard repeat never advance this clock.
export class SandFootball{
 constructor(ids,{human=false,seed=1,ability=65,emit=()=>{}}={}){
  this.players=ids.map((id,i)=>runner(human&&i===1?0:id,i,ability))
  this.hero=human?this.players[1]:null
  this.teams=[this.players.slice(0,2),this.players.slice(2)]
  this.ball={x:0,z:0,y:0,vx:0,vz:0,vy:0,rollX:0,rollZ:0}
  this.seed=seed>>>0;this.emit=emit;this.clock=this.elapsed=this.leftover=0
  this.score=[0,0];this.goals=[];this.control=controls()
  this.preference=[0,0]
  this.nextKick=this.teams.map(([a,b])=>b.style==='pivot'?b.i:a.i)
  this.place(human?1:this.random()>.5?0:2)
 }
 random(){
  this.seed=(Math.imul(this.seed,1664525)+1013904223)>>>0
  return this.seed/4294967296
 }
 place(k){
  // Each pair alternates its own restarts, even if both sides keep
  // equalising. A pivot takes the first one for their pair if available.
  const team=k>>1,again=this.goals.length>0
  this.nextKick[team]=k^1
  const [a,b]=this.teams[1-team],read=this.preference[team]
  const cover=b!==this.hero&&b.style==='cover'&&a.style!=='cover'?b:a
  const lane=again?(this.random()<.5?-1:1):1
  const width=again?1.22+.86*this.random():1.62
  const front=again?1.68+.48*this.random():1.81,back=again?4.24+.73*abs(read):3.54
  for(const p of this.players){
   const kicking=p.i===k,attack=p.side===team
   const deep=again?p===cover:!(p.i%2)
   const depth=deep?back:front
   const offset=again?(deep?read*.51-.24*lane:lane*1.06):p.lane*1.16
   Object.assign(p,{x:-p.dir*(kicking?.343:attack?2.4:depth),
    z:kicking?0:attack?(again?lane*width:-p.lane*width):offset,vx:0,vz:0,move:0,fx:p.dir,fz:0,
    reach:0,kick:0,rest:0,wait:0,shootAt:0,stamina:min(1,p.stamina+.4)})
  }
  this.receive(this.players[k],true)
  this.phase='ready';this.delay=this.goals.length?.78:1.32
  this.wrap=0;this.grace=0;this.out=null
 }
 get remaining(){return max(0,gameSeconds-this.elapsed)}
 release(){this.control=controls()}
 action(key,down){
  const p=this.hero,a=this.control
  if(!p||this.done||this.phase==='goal')return
  if(key==='run'){a.run=down;return}
  if(key==='shoot'){
   if(down&&!a.held){
    if(this.owner===p||(!this.owner&&this.passer?.side===p.side)){
     a.held=true;a.power=0
    }else if(!p.rest&&this.phase==='play'){
     p.reach=.215;p.rest=.71
     if(!a.x&&!a.z)face(p,this.ball.x-p.x,this.ball.z-p.z)
     this.emit('press',p)
    }
   }else if(!down&&a.held){
    a.shot={power:a.power,ttl:.2}
    a.held=false;a.power=0
   }
  }
  if((key==='pass'||key==='through')&&down){
   if(this.owner===p||!this.owner)a.pass={forward:key==='through',ttl:.19}
   else if(this.owner.side===p.side){a.ask=1.16;this.emit('ask',p)}
  }
 }
 receive(p,start=false){
  const b=this.ball,previous=this.owner
  if(!start&&previous&&previous.side!==p.side)p.won++
  this.assist=!start&&this.passer&&this.passer.side===p.side&&this.passer!==p?this.passer:null
  if(this.assist)this.assist.passes++
  this.owner=this.last=p;this.passer=this.shooter=this.strike=null
  this.age=0;this.lock=p===this.hero?.76:.69+.26*this.random();this.target=null;p.touches++;p.reach=0
  p.nextRead=this.clock;p.wait=.394+.272*this.random()
  p.shootAt=.46+this.random()*.55
  p.lane=p.z>.36?1:p.z<-.36?-1:this.random()>.5?1:-1
  if(p!==this.hero){
   this.control.shot=null;this.control.pass=null;this.control.power=0;this.control.held=false
  }
  Object.assign(b,{vy:0,y:0,vx:0,vz:0})
  if(start){this.carry(p);return}
  this.emit(previous?'steal':'receive',p)
 }
 carry(p){
  const b=this.ball,d=.343+min(.087,p.move*.024)*(.5+.5*sin(this.age*15))
  const toe=sin(this.age*7.8)*.053
  b.x=limit(p.x+p.fx*d-p.fz*toe,-f.half+.055,f.half-.055)
  b.z=limit(p.z+p.fz*d+p.fx*toe,-f.width+.055,f.width-.055)
  b.y=abs(toe)*.33*min(1,p.move)
 }
 kick(p,x,z,speed,lift,pass=false){
  const b=this.ball
  face(p,x-b.x,z-b.z)
  Object.assign(b,{vx:p.fx*speed,vz:p.fz*speed,vy:lift})
  this.owner=null;this.last=p;this.age=0;this.lock=.138
  this.shooter=pass?null:p;this.passer=pass?p:null
  this.strike={range:Math.round(10*hypot(p.dir*f.half-b.x,b.z))/10,wide:abs(b.z)>2}
  p.kick=.32;p.rest=.27;p.foot*=-1;p.vx*=.54;p.vz*=.54
  this.control.pass=this.control.shot=null;this.control.ask=0
  if(!pass){
   p.shots++
   // Remember only shots that have actually left the foot. Covering the
   // favourite corner on the next attack exposes the other side.
   const corner=limit(z/.71,-1,1)
   this.preference[p.side]=this.preference[p.side]*.47+.53*corner
  }
  this.emit(pass?'pass':'kick',p)
 }
 pass(p,lead=false){
  const q=this.players[p.i^1]
  const d=distance(this.ball,q),u=min(.4,d*.069)
  const x=inside(q.x+q.vx*u+(lead?p.dir*1.13:0)),z=wing(q.z+q.vz*u)
  this.target=q
  this.kick(p,x,z,5.2+d*.64,lead?1.62:.62,true)
 }
 shoot(p,power,aim){
  const b=this.ball,meters=max(.17,f.half-p.dir*b.x)
  // A light tap rolls across the sand. A charged shot is driven and can
  // climb over the bar from a tight angle. Up and down choose the post.
  // A sprinting first touch takes a moment to settle. Carrying the
  // ball for another step or letting go of sprint steadies a long shot.
  const rush=limit((p.move-1.8)*.44,0,1)*limit((.64-this.age)*2.45,0,1)
  const cross=limit(p.vz*.38,-1,1)*min(1,p.move*.31)
  const loose=(.37+meters*((p===this.hero?.21:.39)+.28*rush))
  const noise=(this.random()-.5)*(1-p.skill)*loose
  const goalZ=limit(aim,-1,1)*.71+noise+cross*meters*.063*(1-.62*p.skill)
  this.kick(p,p.dir*(f.half+f.radius),goalZ,7.95+power*5.46,.58+power*3.56)
 }
 direct(p){
  const a=this.control,pace=min(1,hypot(a.x,a.z)),dribble=p===this.owner
  const burst=a.run&&p.stamina>.05&&pace>.2
  p.stamina=limit(p.stamina+dt*(burst?-.23:.179),0,1)
  if(!dribble&&!pace&&!p.reach)face(p,this.ball.x-p.x,this.ball.z-p.z)
  const rush=p.reach>0
  const recovery=!dribble?1-limit((p.rest-.21)*2.3,0,.62):1
  move(p,rush?p.fx:a.x,rush?p.fz:a.z,rush?4.3:pace*p.speed*recovery*(burst?1.315:1)*(dribble?.895:1)*(a.held?.79:1))
  if(dribble){
   if(a.shot)this.shoot(p,a.shot.power,a.z)
   else if(a.pass)this.pass(p,a.pass.forward)
  }
 }
 think(p){
  const q=this.players[p.i^1],rivals=this.teams[1-p.side]
  const a=this.owner,b=this.ball,s=p.dir,carry=a===p
  let x,z,speed=p.speed
  if(!a){
   // Chase the landing point rather than the place where a pass began.
   const t=limit(distance(p,b)/8,.025,.41)
   x=inside(b.x+b.vx*t);z=wing(b.z+b.vz*t)
   // The last defender has time for a side-step on a long shot.
   // Once it leaves the foot, close the line of flight at their own
   // depth. Running up to the striker here opens both corners.
   const behind=(p.x-b.x)*s
   if(this.shooter?.side===1-p.side&&-b.vx*s>1.8&&behind<0&&
      (p.x-q.x)*s<0&&s*p.x< -2.72){
    x=p.x
    const look=this.age>(p.style==='cover'?.091:.154)?1:0
    z=wing(b.z+(p.x-b.x)/b.vx*b.vz*look)
   }else if(this.target!==p&&this.target!==q&&distance(q,b)+.45<distance(p,b)){
    x=inside((b.x-s*f.half)*.55)
    z=wing(.36*b.z-p.lane*.47)
   }
  }else if(carry){
   const d=f.half-s*p.x
   const near=distance(rivals[0],p)<distance(rivals[1],p)?rivals[0]:rivals[1]
   const gap=distance(near,p)
   const closing=hypot(near.x-p.x+(near.vx-p.vx)*.21,near.z-p.z+(near.vz-p.vz)*.21)
   const pressure=closing<0.94&&gap<1.92
   const side=p.lane
   const lane=passingLane(b,q,rivals)
   const u={x:f.half*s,z:-.69},v={x:f.half*s,z:.69}
   const left=obstruct(p,u,rivals),right=obstruct(p,v,rivals)
   const clear=max(left,right)
   const shoot=d<3.21+p.skill*2.02+(p.style==='finish'?.78:0)&&abs(p.z)<1.92&&clear>.33
   const react=.46-p.skill*.22-(p.style==='pivot'?.068:0)
   if((!p.wait&&this.age>.17)||(pressure&&this.age>react&&p.nextRead<=this.clock)){
    const wants=q===this.hero&&this.control.ask>0
    const canPass=lane>.53&&distance(p,q)>1.28&&(this.assist!==q||this.age>.82)
    const better=(q.x-p.x)*s>.38&&this.age>(p.style==='pivot'?.52:.87)||gap<1.18||this.age>1.98
    if(wants&&distance(p,q)>.64)return this.pass(p)
    p.nextRead=this.clock+.36
    if(pressure&&canPass&&this.age>.53&&d>3.1&&q.rest<.38&&(!shoot||p.style!=='finish')){
     return this.pass(p,q!==this.hero&&q.style==='wing'&&lane>.75)
    }
    if(d<.92||d<3.14&&gap<1.19||pressure&&d<4.1&&clear>.38&&this.age>.55||shoot&&this.age>p.shootAt*(p.style==='finish'?.73:1)||this.age>2.76){
     const aim=abs(left-right)<.15?this.random()*2-1:left>right?-.94:.94
     return this.shoot(p,.36+this.random()*.52,aim)
    }
    if(canPass&&better&&this.random()<.66+.17*p.skill)return this.pass(p)
    if(gap<1.5&&abs(p.z)<1.56)p.lane*=-1
    p.wait=.29+.11*this.random()
   }
   x=inside(p.x+s*1.43)
   z=wing(d<2.6?p.z*.4:gap<1.26?abs(p.z)>1.6?p.z*.21:p.z+side*1.4:side*(.48+.61*sin(p.i+this.age*1.8)))
   if(pressure&&d>1.7&&gap>.72&&this.age<0.75){
    const escape=abs(p.z)>1.94?-Math.sign(p.z):near.z>=p.z?-1:1
    x=inside(p.x+.62*s)
    z=wing(p.z+1.42*escape)
   }
   speed*=.96
  }else if(a.side===p.side){
   // Offer a diagonal option, staying on the opposite wing.
   const lane=abs(a.z)>.35?-Math.sign(a.z):p.lane
   // On the way out of their own half, a covering player stays
   // behind the ball until the carrier gets away from the press.
   const safe=p.style==='cover'||p.style==='pivot'&&a.style!=='cover'
   const trail=safe&&a!==this.hero&&a.x*s<.98
   x=inside(a.x+s*(trail?-1.86:s*a.x>3?-1.54:2.22))
   z=wing(lane*((trail?.91:p.style==='wing'?2.01:1.48)+.44*cos(this.clock*1.78+p.i)))
   if(x*s>4.6)z*=.58
  }else{
   const press=distance(p,b)+p.rest*1.74<distance(q,b)+q.rest*1.74
   if(press){
    x=b.x+a.vx*.127-s*.058;z=b.z+a.vz*.127
    if(!p.rest&&distance(p,b)<.58&&this.lock<=.05){
     p.reach=.128;p.rest=.99-.32*p.skill
    }
   }else{
    const marked=this.players[a.i^1]
    x=inside(-s*f.half+s*limit((f.half+s*b.x)*.223,.33,1.53))
    const read=this.preference[a.side]*(p.style==='cover'?.61:.44)
    z=wing(.113*marked.z+.18*b.z+read)
    if(abs(z)>.7)z*=.64
   }
  }
  if(p.kick>.12||p.rest>.39&&!p.reach)speed*=.43
  const dx=x-p.x,dz=z-p.z,d=hypot(dx,dz)
  move(p,dx,dz,min(speed,d*5))
  if(d<.18&&!carry)face(p,b.x-p.x,b.z-p.z)
 }
 separate(){
  for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
   const a=this.players[i],b=this.players[j],dx=b.x-a.x,dz=b.z-a.z,d=hypot(dx,dz)
   if(d>=.559)continue
   const u=d?dx/d:1,v=d?dz/d:0,h=(.559-d)*.5
   for(const [p,sign] of [[a,-1],[b,1]]){
    p.x=limit(p.x+sign*u*h,.146-f.half,f.half-.146)
    p.z=limit(p.z+sign*v*h,.146-f.width,f.width-.146)
   }
  }
 }
 contest(){
  if(this.lock>0)return
  const a=this.owner,b=this.ball
  // A ball above the knees cannot be trapped with a foot. A shot
  // striking the defender's thigh or torso falls loose on the sand.
  if(b.y>.46){
   if(!this.shooter||b.y>1.52)return
   for(const p of this.teams[1-this.shooter.side]){
    const dx=b.x-p.x,dz=b.z-p.z,r=hypot(dx,dz)
    if(r>.253||r<.001)continue
    const nx=dx/r,nz=dz/r
    const incoming=nx*(b.vx-p.vx)+nz*(b.vz-p.vz)
    if(incoming>=0)continue
    b.vx=(b.vx-nx*incoming*1.64)*.46
    b.vz=(b.vz-nz*incoming*1.64)*.46
    b.vy=min(.37,b.vy*.43)
    p.rest=max(.29,p.rest)
    this.last=p;this.target=this.shooter=this.assist=this.strike=null
    this.lock=.08
    this.emit('block',p)
    return
   }
   return
  }
  let closest,cost=Infinity
  for(const p of this.players){
   if(a?.side===p.side||p===this.last&&(a||this.age<.27)||p.rest>0&&!p.reach)continue
   let d=distance(p,b)
   const shot=this.shooter&&hypot(b.vx,b.vz)>4.7
   if(shot&&this.shooter.side===p.side)continue
   const range=p.reach>0?p===this.hero?.708:.57:a?p===this.hero?0.35:.275:shot?.449:p===this.target?.671:.506
   if(d>range||d>=cost)continue
   closest=p;cost=d
  }
  if(!closest)return
  if(a){a.rest=1.26;a.move*=.52;a.reach=0}
  this.receive(closest)
 }
 scoreGoal(side){
  const p=this.last,own=p.side!==side,assist=!own&&this.assist?.side===side?this.assist:null
  if(!own)p.goals++
  if(assist)assist.assists++
  this.score[side]++
  this.goals.push({side,at:this.elapsed,id:p.id,own,assist:assist?.id,...this.strike})
  this.phase='goal';this.delay=1.78;this.scored=side
  this.emit('goal',p)
 }
 outside(line){
  const b=this.ball,s=b.x<0?-1:1,team=1-this.last.side
  const z=b.z<0?-1:1
  const corner=line&&(s>0?team===0:team===1)
  const x=line?(corner?f.half-.29:f.half-1.24)*s:inside(b.x)
  const side=line&&!corner?0:z*(f.width-.24)
  this.out={team,x,z:side,label:line?corner?'Korner':'Kale vuruşu':'Taç'}
  this.phase='out';this.delay=.72
  this.emit('out',this.last)
 }
 restart(){
  const {team,x,z}=this.out
  const [p,q]=this.teams[team],k=distance(p,this.out)<distance(q,this.out)?p:q
  k.x=x;k.z=z;face(k,k.dir,-z*.44)
  k.vx=k.vz=k.move=0
  this.receive(k,true)
  this.phase='play';this.out=null;this.lock=.59
 }
 ballStep(){
  const b=this.ball
  // Loose sand absorbs the bounce. In flight the ball loses very little speed.
  b.vy-=9.81*dt;b.y+=b.vy*dt
  if(b.y<=0){
   b.y=0
   b.vy=b.vy<-.69?-b.vy*.284:0
  }
  const speed=hypot(b.vx,b.vz)
  const drag=max(0,1-(b.y>0?.077:.36+1.84/(speed||.001))*dt)
  b.vx*=drag;b.vz*=drag;b.x+=b.vx*dt;b.z+=b.vz*dt
  if(this.phase==='goal'||this.phase==='out'){
   if(abs(b.x)>f.half+.415){
    b.vx*=-.12;b.x=Math.sign(b.x)*(f.half+.413)
   }
   const edge=this.phase==='goal'?f.goal-.121:f.width+.156
   if(abs(b.z)>edge){b.vz*=-.25;b.z=Math.sign(b.z)*edge}
   return
  }
  if(abs(b.z)>f.width+f.radius)return this.outside(false)
  if(abs(b.x)<f.half-.18)return
  const s=Math.sign(b.x),post=abs(abs(b.z)-f.goal)<f.radius+.034&&b.y<f.bar+.035
  const bar=abs(b.y+f.radius-f.bar)<f.radius+.034&&abs(b.z)<f.goal+.03
  if(s*b.vx>0&&(post||bar)&&abs(b.x)>=f.half-.126){
   b.vx*=-.64;b.vz+=Math.sign(b.z)*(abs(b.z)>f.goal?1.36:-1.36)
   if(bar)b.vy=-abs(b.vy)-.94
   this.target=null;this.shooter=null;this.assist=null;this.lock=.068
   this.emit('post',this.last)
  }
  if(abs(b.x)>f.half+f.radius){
   if(abs(b.z)<f.goal&&b.y+f.radius<f.bar)return this.scoreGoal(s>0?0:1)
   this.outside(true)
  }
 }
 finish(){
  this.done=true;this.phase='final';this.release();this.emit('end')
 }
 step(seconds){
  this.leftover+=max(0,seconds)
  while(this.leftover>=dt-1e-11&&!this.done){
   this.leftover-=dt
   const b=this.ball,x=b.x,z=b.z
   this.tick()
   // Suppress the visual spin from repositioning a stationary ball.
   if(abs(z-b.z)+abs(x-b.x)<.24){
    b.rollX-=(b.z-z)/f.radius
    b.rollZ+=(b.x-x)/f.radius
   }
  }
 }
 tick(){
  this.clock+=dt
  for(const p of this.players){
   p.kick=max(0,p.kick-dt);p.reach=max(0,p.reach-dt)
   p.rest=max(0,p.rest-dt);p.wait=max(0,p.wait-dt)
  }
  if(this.phase!=='play'){
   this.delay-=dt
   if(this.phase!=='ready')this.ballStep()
   if(this.delay>0)return
   if(this.phase==='goal'){
    if(this.score[this.scored]>=goalLimit||!this.remaining)return this.finish()
    this.release()
    return this.place(this.nextKick[1-this.scored])
   }
   if(this.phase==='out'){
    if(!this.remaining)return this.finish()
    return this.restart()
   }
   this.phase='play'
  }
  this.elapsed=min(gameSeconds,this.elapsed+dt)
  this.age+=dt;this.lock=max(0,this.lock-dt)
  const a=this.control
  if(a.held)a.power=min(1,a.power+dt*1.86)
  for(const p of this.players){
   if(p===this.hero)this.direct(p)
   else this.think(p)
  }
  if(a.pass&&(a.pass.ttl-=dt)<=0)a.pass=null
  if(a.shot&&(a.shot.ttl-=dt)<=0)a.shot=null
  a.ask=max(0,a.ask-dt)
  this.separate()
  if(this.owner)this.carry(this.owner)
  else this.ballStep()
  if(this.phase!=='play')return
  this.contest()
  // A shot that has already left the boot must be allowed to reach the line.
  if(!this.remaining){
   this.grace+=dt
   if(!this.shooter||this.grace>=1.94||this.ball.vx*this.shooter.dir<=.2)this.finish()
  }
 }
}
