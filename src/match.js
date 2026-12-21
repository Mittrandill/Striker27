import {clamp,clubs} from './data.js'
import {ready,opponent,starter} from './career.js'
const {max,min,abs,hypot,sign,random}=Math
const formation=[[0,50],[-24,31],[-9,34],[9,34],[24,31],[-15,17],[14,17],[0,11],[-21,6],[21,6],[0,.4]]
const dist=(a,b)=>hypot(a.x-b.x,a.z-b.z)
function place(x,z){return {x,z}}
export class Match{
 constructor(c,notify,seconds=125,quick=false){
  this.c=c;this.notify=notify;this.foe=opponent(c);this.seconds=seconds
  this.fitness=quick?100:ready(c);this.start=quick||starter(c)?0:57
  this.stamina=this.fitness;this.time=0;this.clock=0;this.minute=this.start;this.cam=0
  this.players=[];this.keys={};this.result={score:[0,0],goals:0,assists:0,passes:0,note:6}
  this.ball={x:0,z:0,y:.125,vx:0,vz:0,vy:0}
  this.block=0;this.charge=0;this.skill=0;this.delay=0;this.last=null;this.celebrate=0;this.hold=.72
  for(let side=0;side<2;side++)for(let j=0;j<11;j++){
   const [x,z]=formation[j],dir=side?1:-1
   this.players.push({side,j,dir,x:-x*dir,z:-z*dir,vx:0,vz:0,face:side?0:Math.PI,ax:x,az:z,age:0,kick:0,stun:0,dive:0})
  }
  this.me=this.players[[10,8,7][c.role]]
  this.reset(0)
  this.awaiting=true
 }
 reset(team){
  for(const p of this.players){
   p.x=-p.ax*p.dir;p.z=-p.az*p.dir;p.face=p.side?0:Math.PI;p.vx=p.vz=p.kick=p.stun=p.dive=0
  }
  if(!team&&this.me.j!==10){
   const st=this.players[10]
   st.x=this.me.x;st.z=this.me.z;this.me.x=0;this.me.z=.4
  }
  const taker=team?this.players[21]:this.me
  for(const p of this.players){
   if(p!==taker&&hypot(p.x,p.z)<9.15)p.z=-p.dir*9.6
  }
  this.take(taker)
  this.ball.x=this.owner.x;this.ball.z=this.owner.z+.37*this.owner.dir
  this.last=null;this.passer=null;this.shot=false;this.hold=.76;this.block=.5;this.charge=0
 }
 key(code,down){
  if(this.over||this.celebrate>0){if(!down)this.keys[code]=false;return}
  if(down&&this.awaiting&&['KeyW','KeyA','KeyS','KeyD','KeyJ','KeyK','KeyX','Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(code)){
   this.awaiting=false;this.hold=0
  }
  if(down&&!this.keys[code]){
   if(code==='KeyJ'||code==='KeyX')this.passOrCall()
   if(code==='KeyK'||code==='Space'){
    if(this.owner===this.me)this.charge=.05
    else this.tackle()
   }
   if(code==='KeyL'&&this.skill<=0&&this.stamina>8){
    this.skill=1.44;this.stamina-=6;this.block=this.owner===this.me?.43:0
   }
   if(code==='KeyC')this.cam=1-this.cam
  }
  if(!down&&(code==='Space'||code==='KeyK')&&this.charge){
   if(this.owner===this.me)this.shoot(this.me,this.charge)
   this.charge=0
  }
  this.keys[code]=down
 }
 input(){
  const k=this.keys
  let x=+!!(k.KeyD||k.ArrowRight)-+!!(k.KeyA||k.ArrowLeft)
  let z=+!!(k.KeyS||k.ArrowDown)-+!!(k.KeyW||k.ArrowUp)
  const m=hypot(x,z)||1
  return this.cam?{x:z/m,z:-x/m}:{x:x/m,z:z/m}
 }
 take(p){
  if(p.side!==this.last?.side)this.passer=null
  if(p!==this.me)this.charge=0
  if(this.last===this.me&&p!==this.me&&!p.side&&!this.shot){this.result.passes++;this.result.note+=.16}
  if(this.last&&p.side===this.last.side&&!this.shot)this.passer=this.last
  this.owner=p;p.age=0;this.last=null;this.receiver=null;this.shot=false;this.block=.43
  Object.assign(this.ball,{vx:0,vz:0,vy:0,y:.124})
 }
 give(p,x,z,v,vy=0){
  const b=this.ball,dx=x-p.x,dz=z-p.z,d=hypot(dx,dz)||1
  p.face=Math.atan2(dx,dz);p.kick=.38
  Object.assign(b,{x:p.x+.56*dx/d,z:p.z+.56*dz/d,vx:v*dx/d,vz:v*dz/d,vy})
  this.owner=null;this.last=p;this.block=.14;this.notify('kick')
 }
 pass(p,q){
  const d=dist(p,q),lead=min(d/29,.86)
  const err=p===this.me?(99-this.c.stats[2])*.028:.74
  this.give(p,q.x+q.vx*lead+err*(random()-.5),q.z+q.vz*lead,clamp(d*1.17+8,13,31),d>24?2.6:.45)
  this.receiver=q
 }
 passOrCall(){
  const p=this.owner
  if(!p||p.side){this.tackle();return}
  if(p!==this.me){this.pass(p,this.me);this.notify('info','Pas istedin');return}
  let v=this.input()
  if(!v.x&&!v.z)v={x:0,z:-1}
  const score=q=>{
   const d=dist(q,p)
   return ((q.x-p.x)*v.x+(q.z-p.z)*v.z)/d*29-d*.6+(q.z<p.z?4:0)
  }
  const q=this.players.filter(q=>!q.side&&q!==p&&q.j!==0).sort((a,b)=>score(b)-score(a))[0]
  this.pass(p,q)
 }
 shoot(p,power){
  const range=abs(p.z-p.dir*52.5),hero=p===this.me
  const error=hero?(105-this.c.stats[1])*.021+(100-this.fitness)*.014:1.5
  const aim=hero?this.input().x:0
  const x=aim?aim*2.92:(random()>.5?2.47:-2.47)
  const spread=(random()-.5)*error*(1+range*.045)
  this.give(p,x+spread,p.dir*52.5,18+power*15,clamp(range*.157+.82+max(0,power-.77)*9,1.2,8.4))
  this.shot=true
 }
 tackle(){
  const p=this.owner
  if(!p||p.side===0||this.me.stun>0)return
  this.me.kick=.31
  if(dist(p,this.me)<2.55){p.stun=.78;this.take(this.me);this.result.note+=.29;this.notify('info','Topu kazandın')}
  else this.me.stun=.13
 }
 move(p,dx,dz,speed,dt){
  const d=hypot(dx,dz),v=d?speed/d:0,r=min(1,dt*10)
  p.vx+=(dx*v-p.vx)*r;p.vz+=(dz*v-p.vz)*r
  p.x=clamp(p.x+dt*p.vx,-33.74,33.74);p.z=clamp(p.z+dt*p.vz,-52.1,52.1)
  if(hypot(p.vx,p.vz)>.43&&!p.kick){
   const diff=Math.atan2(p.vx,p.vz)-p.face
   p.face+=Math.atan2(Math.sin(diff),Math.cos(diff))*min(1,dt*14)
  }
 }
 update(dt){
  if(this.over)return
  this.clock+=dt
  if(this.awaiting)return
  if(this.celebrate>0){this.celebrate-=dt;if(this.celebrate<=0)this.reset(1-this.scorer.side);return}
  if(this.hold>0){this.hold-=dt;return}
  this.time+=dt;this.minute=this.start+this.time/this.seconds*90
  if(this.minute>=90){
   this.over=true;this.minute=90;const r=this.result
   r.note=clamp(r.note+(r.score[0]>r.score[1]?.52:-.17),3,10);this.notify('end',r);return
  }
  const b=this.ball,m=this.me,poss=this.owner
  const side=(poss||this.last)?.side
  this.skill-=dt;this.block-=dt
  if(this.charge){
   this.charge+=dt*1.2
   if(this.charge>=1){if(poss===m)this.shoot(m,1);this.charge=0}
  }
  const v=this.input(),run=(this.keys.ShiftLeft||this.keys.ShiftRight)&&this.stamina>1
  const sprint=run&&(v.x||v.z)
  this.stamina=clamp(this.stamina+dt*(sprint?-(4.9+(100-this.fitness)*.049):2.3+this.c.stats[4]*.039),0,Math.max(24,this.fitness))
  const speed=(3.4+this.c.stats[0]*.028)*(sprint?1.45:1)*(.84+this.fitness*.0019)*(this.skill>1.16?1.79:1)
  const chase=[0,1].map(t=>this.players.filter(p=>p.j&&p.side===t&&p!==m).sort((a,c)=>dist(a,b)-dist(c,b)))
  for(const p of this.players){
    p.kick=max(0,p.kick-dt);p.dive=max(0,p.dive-dt);p.stun=max(0,p.stun-dt);p.age+=dt
    if(p.stun>0){this.move(p,0,0,0,dt);continue}
    if(p===m){this.move(m,v.x,v.z,speed,dt);continue}
    const attack=p.side===side,nearest=chase[p.side][0]===p
    let x,z,pace=5.48+(p.side?(clubs[this.foe][4]-70)*.035:this.c.bonds[2]*.006)
    if(!p.j){
     x=clamp(b.x*.43,-3.16,3.16);z=-p.dir*50.63
     if(this.shot&&b.vz*p.dir<0&&abs(b.z)>36){
      const projected=b.x+(z-b.z)*b.vx/b.vz
      x=clamp(projected,-3.38,3.38)
      pace=3.84
      if(abs(b.z-z)<5&&abs(x-p.x)>.5)p.dive=.44
     }
     if(poss===p&&p.age>.7)this.pass(p,this.players[p.side*11+2])
    }else if(p===poss){
     x=clamp(p.x*.48,-12,12);z=p.dir*52;pace=5.4
     const range=abs(p.z-z)
     if(range<19&&abs(p.x)<15&&p.age>.37)this.shoot(p,.48+random()*.28)
     else if(p.age>2.55||(p.age>.78&&dist(chase[1-p.side][0],p)<3.6)){
       const options=this.players.filter(q=>q.side===p.side&&q!==p&&q.j&&dist(q,p)<34&&dist(q,p)>4)
       const rank=q=>q.z*p.dir-abs(q.x)*.33+(q===m?7+this.c.bonds[0]*.14:0)-dist(p,q)*.28
       const ally=options.sort((a,b)=>rank(b)-rank(a))[0]
       if(ally&&rank(ally)>rank(p)-9)this.pass(p,ally)
     }
    }else if(this.receiver===p||(!poss&&nearest)||(!attack&&(nearest||chase[p.side][1]===p&&dist(p,b)<11))){
     x=b.x+b.vx*.16;z=b.z+b.vz*.16;pace+=.87
    }else{
     x=-p.ax*p.dir+b.x*(p.j<5?.18:.29)
     z=clamp(-p.az*p.dir+b.z*.8+p.dir*(attack?18:2),-47,47)
     if(p.j>=8&&attack)z=clamp(b.z+p.dir*(p.j===10?19:12),-46,46)
     if(!attack&&p.j<=4)z=clamp(z,-45,45)
     x=clamp(x,-30,30)
    }
    const d=hypot(x-p.x,z-p.z)
    this.move(p,x-p.x,z-p.z,min(pace,d*3),dt)
    if(d<.3&&!p.kick)p.face=Math.atan2(b.x-p.x,b.z-p.z)
  }
  for(let i=0;i<22;i++)for(let j=i+1;j<22;j++){
    const a=this.players[i],q=this.players[j],d=dist(a,q)
    if(d>.7||d<.001)continue
    const k=(.7-d)*.49/d,x=(a.x-q.x)*k,z=(a.z-q.z)*k
    a.x+=x;a.z+=z;q.x-=x;q.z-=z
  }
  if(this.owner){
   const p=this.owner,s=.573+.12*Math.sin(p.age*14)
   b.x=p.x+Math.sin(p.face)*s;b.z=p.z+Math.cos(p.face)*s
   const defender=chase[1-p.side][0]
   const safe=p===m?this.c.stats[3]*.003:0
   if(this.block<0&&p.j&&dist(defender,b)<1.12-safe&&!defender.stun){
    p.stun=.36;this.take(defender)
    if(p===m){this.result.note-=.11;this.notify('info','Top kaybı')}
   }
   return
  }
  b.x+=dt*b.vx;b.z+=dt*b.vz;b.y+=dt*b.vy;b.vy-=dt*9.81
  if(b.y<.12){b.y=.12;b.vy=abs(b.vy)*.47}
  b.vx*=1-dt*.28;b.vz*=1-dt*.28
  for(const p of this.players){
    if(p.stun||p===this.last&&this.block>-.3)continue
    if(dist(p,b)<(p.j?.88:p.dive?1.74:1.13)&&b.y<(p.j?1.14:2.26)){
     if(!p.j&&this.shot)this.notify('info','Kaleci kurtardı')
     this.take(p);return
    }
  }
  if(abs(b.z)>52.5||abs(b.x)>34){
   const attacking=b.z<0?0:1
   if(abs(b.z)>52.5&&abs(b.x)<3.66&&b.y<=2.44){
    this.result.score[attacking]++
    this.scorer=this.last;this.celebrate=2.38
    if(this.scorer===m&&attacking===0){this.result.goals++;this.result.note+=1.54}
    if(this.passer===m&&this.scorer!==m&&attacking===0){this.result.assists++;this.result.note+=1.14}
    this.notify('goal',attacking)
   }else{
    const team=1-this.last.side
    const p=abs(b.z)>52.5?this.players[(1-attacking)*11]:chase[team][0]
    this.take(p);this.notify('info',abs(b.z)>52.5?'Kale vuruşu':'Taç')
   }
  }
 }
}
