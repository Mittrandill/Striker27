// Turkish broadcast recording. Each interval is in seconds, including
// a small silent margin on either side of the spoken line.
export const lines={
 intro:[0,3.65],
 kick:[4.02,6.13],
 right:[6.4,7.94],
 left:[8.19,9.38],
 press:[9.62,12.04],
 through:[12.24,13.7],
 cross:[13.87,14.87],
 box:[15.05,16.42],
 break:[16.63,18.18],
 shot:[18.29,19.08],
 power:[19.22,20.33],
 goal:[20.45,22.9],
 lead:[22.99,25.43],
 equal:[25.58,27.54],
 away:[27.65,29.74],
 late:[29.89,32.66],
 own:[32.81,35.57],
 save:[35.74,36.92],
 catch:[37.11,38.64],
 parry:[38.79,40.1],
 post:[40.25,41.46],
 miss:[41.59,42.95],
 block:[43.08,44.42],
 corner:[44.53,46],
 penalty:[46.16,48.11],
 freeKick:[48.23,50.17],
 offside:[50.3,51.97],
 minute:[52.15,53.61],
 replay:[53.77,55.1],
 end:[55.32,58.05]
}

export function goalCall(m){
 const g=m.result.scoring.at(-1)
 const diff=g.score[g.side]-g.score[1-g.side]
 if(g.own)return 'own'
 if(diff===0)return 'equal'
 if(diff===1&&m.minute>=82)return 'late'
 if(g.side)return 'away'
 return diff===1?'lead':'goal'
}

export class Commentator{
 constructor(m,play){
  this.m=m;this.play=play;this.history=new Map()
  this.started=false;this.next=0;this.post=-1
 }
 say(id,priority=1,gap=12){
  const t=this.m.clock
  if(t-(this.history.get(id)??-100)<gap||priority===1&&t<this.next)return
  if(!this.play(...lines[id],priority))return
  this.history.set(id,t)
  this.next=t+(priority===1?6.5:3.6)
 }
 event(type,data){
  const m=this.m
  if(type==='goal')this.say(goalCall(m),5,0)
  else if(type==='end')this.say('end',5)
  else if(type==='save'){
   const caught=m.owner&&!m.owner.j
   this.say(caught?'catch':m.second&&m.rebound?.save?'parry':'save',3,5)
  }else if(type==='post'){
   this.post=m.clock;this.say('post',3,3)
  }else if(type==='nearMiss'&&m.clock-this.post>.5){
   if(m.second)this.say('block',2,7)
   else if(Math.abs(m.ball.z)>52.5)this.say('miss',3,6)
  }else if(data?.kind==='shot'){
   const distance=Math.hypot(m.ball.x,52.5-Math.abs(m.ball.z))
   if(distance>9)this.say(data.force>.94&&distance>22?'power':'shot',2,5)
  }else if(data?.kind==='cross')this.say('cross',1)
 }
 update(){
  const m=this.m
  if(m.awaiting||m.over||m.celebrate>0)return
  if(!this.started){
   this.started=true
   if(!m.start)this.say('kick',3)
  }
  const d=m.dead
  if(this.restart!==d){
   this.restart=d
   if(d&&['corner','penalty','offside','freeKick'].includes(d.kind)&&(d.kind!=='freeKick'||d.range<32))
    this.say(d.kind,d.kind==='penalty'?4:2,6)
  }
  if(d||m.foul||m.hold>0||m.clock<this.next)return
  if(m.minute>=86&&!this.history.has('minute')&&!m.shot)this.say('minute')
  if(!m.owner){
   if(m.receiver&&m.target?.mode==='through'&&m.flightTime<.36)this.say('through')
   return
  }
  const p=m.owner,x=p.x,z=p.z*p.dir
  if(!p.j||z<20||p.age<.15)return
  if(z>33&&Math.abs(x)<13&&!m.players.some(q=>q.side!==p.side&&q.j&&q.z*p.dir>z&&Math.abs(q.x-x)<6))
   this.say('break')
  else if(z>36&&Math.abs(x)<20)this.say('box')
  else if(Math.abs(x)>21&&p.vz*p.dir>2)this.say(x*p.dir<0?'right':'left',1,19)
  else if(z>29&&m.players.filter(q=>q.side!==p.side&&q.vz*p.dir>1.6).length>=3)this.say('press',1,24)
 }
}
