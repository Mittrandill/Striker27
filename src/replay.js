import {Quaternion,Vector3} from 'three'

// One rolling set of local transforms. No scene clones, match ticks or
// random decisions during playback. The final live pose is restored on exit.
const frames=104,hz=32
const maxClips=8,maxSamples=52
const priority={save:1,post:2,goal:3}
export class GoalReplay{
 constructor(nodes){
  this.nodes=nodes
  this.size=nodes.length*7
  this.data=new Float32Array(this.size*(frames+1))
  this.times=new Float64Array(frames)
  this.scenes=new Array(frames)
  this.clips=[]
  this.q=new Quaternion()
  this.clear()
 }
 clear(){
  this.count=0;this.next=0;this.playing=false;this.goal=null
  this.pending=this.strike=null;this.sounds=[]
 }
 event(m,kind,data){
  const time=m.clock
  if(kind==='kick'){
   const b=m.ball
   // Measure the launch, before air resistance, spin or a deflection.
   this.strike=data.kind==='shot'||data.kind==='header'?{
    time,speed:Math.round(Math.hypot(b.vx,b.vy,b.vz)*3.6),
    distance:Math.hypot(b.x,b.z-m.last.dir*52.5)
   }:null
  }
  if(data?.kind||kind==='goal'||kind==='save'||kind==='nearMiss'){
   // Only sound parameters belong in a clip. A reaction can reference a player.
   const contact=data?.kind?{kind:data.kind,force:data.force,range:data.range,pan:data.pan,side:data.side,weight:data.weight}:undefined
   this.sounds.push({time,kind,contact})
   while(this.sounds[0].time<time-4)this.sounds.shift()
  }
  if(!priority[kind])return
  // A parry onto the post or a goal from the rebound is a single move.
  if(this.pending&&priority[this.pending.kind]>priority[kind])return
  const dir=m.ball.z>0?1:-1
  const side=kind==='post'?+(dir>0):data.side
  const score=m.result.score.slice(),before=score.slice()
  if(kind==='goal')before[side]--
  this.pending={kind,time,dir,side,flank:kind==='goal'?m.goalFlank:Math.sign(m.ball.x)||1,
   score,before,minute:Math.max(1,Math.ceil(m.minute)),scorer:kind==='goal'?m.result.scoring.at(-1):null,
   strike:this.strike&&time-this.strike.time<3?this.strike:null,
   caught:kind==='save'&&m.owner?.side===side}
 }
 archive(){
  const event=this.pending
  this.pending=null
  if(!event||this.count<3)return
  const ids=[]
  for(let i=this.count;i>0;i--){
   const n=(this.next+frames-i)%frames
   if(this.times[n]>=event.time-2.45)ids.push(n)
  }
  if(ids.length<3||this.times[ids.at(-1)]-this.times[ids[0]]<.24)return
  if(this.clips.length===maxClips){
   const lowest=Math.min(...this.clips.map(c=>priority[c.kind]))
   if(lowest>priority[event.kind])return
   this.clips.splice(this.clips.findIndex(c=>priority[c.kind]===lowest),1)
  }
  const count=Math.min(maxSamples,ids.length)
  const times=new Float64Array(count),scenes=[]
  const data=new Float32Array(count*this.size)
  for(let i=0;i<count;i++){
   const n=ids[Math.round(i*(ids.length-1)/(count-1))]
   times[i]=this.times[n];scenes.push(this.scenes[n])
   data.set(this.data.subarray(n*this.size,(n+1)*this.size),i*this.size)
  }
  const start=times[0],end=times[count-1]
  const sounds=this.sounds.filter(s=>s.time>=start&&s.time<=end)
  this.clips.push({...event,impact:this.goal?.impact,start,end,data,times,scenes,sounds})
 }
 write(frame){
  let i=frame*this.size
  for(const node of this.nodes){
   node.position.toArray(this.data,i)
   node.quaternion.toArray(this.data,i+3)
   i+=7
  }
 }
 record(m,field){
  if(m.awaiting||this.playing)return
  // Set pieces reposition everyone instantly. Never interpolate through that cut.
  if(m.dead&&this.restart!==m.dead){this.archive();this.clear()}
  this.restart=m.dead
  if(m.celebrate>0&&!this.goal)this.goal={time:m.goalTime,dir:m.goalSide?1:-1,flank:m.goalFlank}
  if(this.goal){
   if(m.netImpact)this.goal.impact=m.netImpact
   if(m.clock>this.goal.time+.64){this.archive();return}
  }
  if(this.count&&m.clock-this.times[(this.next+frames-1)%frames]<1/hz-.0001)return
  this.write(this.next)
  this.times[this.next]=m.clock
  const scene={minute:m.minute}
  if(field){
   const {age,windOffset,lightning,now}=field.weather.climate
   Object.assign(scene,{age,windOffset,lightning,gust:now.gust,rain:now.rain,snow:now.snow,daylight:now.daylight})
   field.arena.fans.forEach((u,i)=>{
    scene['cheer'+i]=u.cheer.value
    scene['tension'+i]=u.tension.value
   })
  }
  this.scenes[this.next]=scene
  this.next=(this.next+1)%frames
  this.count=Math.min(frames,this.count+1)
  if(this.pending&&m.clock>=this.pending.time+.76)this.archive()
 }
 hold(){
  this.write(frames)
  this.playing=true
 }
 begin(){
  if(!this.goal||this.count<3){this.clear();return false}
  this.hold()
  this.cursor=(this.next+frames-this.count)%frames
  this.start=Math.max(this.times[this.cursor],this.goal.time-2.12)
  this.end=this.times[(this.next+frames-1)%frames]
  this.clock=this.start
  return true
 }
 pose(a,b,u,d=this.data){
  let i=a*this.size,j=b*this.size
  for(const node of this.nodes){
   node.position.set(d[i]+u*(d[j]-d[i]),d[i+1]+u*(d[j+1]-d[i+1]),d[i+2]+u*(d[j+2]-d[i+2]))
   node.quaternion.fromArray(d,i+3).slerp(this.q.fromArray(d,j+3),u)
   i+=7;j+=7
  }
 }
 advance(dt){
  this.clock+=dt*.55
  if(this.clock>=this.end)return false
  let b=(this.cursor+1)%frames
  while(b!==this.next&&this.times[b]<this.clock){
   this.cursor=b;b=(b+1)%frames
  }
  this.pose(this.cursor,b,(this.clock-this.times[this.cursor])/(this.times[b]-this.times[this.cursor]))
  return true
 }
 restore(){
  if(this.playing)this.pose(frames,frames,0)
  this.clear()
 }
}

// The review clock can run in either direction. Seeking samples only the
// archived transforms and never re-enters the match or dispatches its events.
export class Review{
 constructor(film,index){
  this.film=film
  this.scene={}
  this.angle=0;this.speed=.55
  this.select(index)
 }
 select(index){
  this.index=index
  this.clip=this.film.clips[index]
  this.clock=this.clip.start
  this.paused=false;this.dirty=true
 }
 seek(time){
  this.clock=Math.max(this.clip.start,Math.min(this.clip.end,time))
  this.dirty=true
 }
 sample(){
  const {times,scenes,data}=this.clip
  let b=1
  while(b<times.length-1&&this.clock>times[b])b++
  const a=b-1,u=(this.clock-times[a])/(times[b]-times[a])
  this.film.pose(a,b,u,data)
  const from=scenes[a],to=scenes[b]
  for(const key in from)this.scene[key]=from[key]+u*(to[key]-from[key])
  this.minute=this.scene.minute
  this.dirty=false
 }
 get score(){
  return this.clock<this.clip.time?this.clip.before:this.clip.score
 }
 advance(dt,play){
  if(this.paused)return
  const {clip,clock}=this
  this.seek(clock+dt*this.speed)
  for(const s of clip.sounds)if(s.time>clock&&s.time<=this.clock)play(s.kind,s.contact)
  if(this.clock===clip.end){
   if(this.all&&this.index+1<this.film.clips.length)this.select(this.index+1)
   else this.paused=true
  }
 }
}

export function replayNodes(field){
 const nodes=[field.ball,field.shadow]
 for(const o of [...field.humans,...field.officials]){
  if(!o.bones){o.root.traverse(n=>{if(n.isGroup)nodes.push(n)});continue}
  nodes.push(o.root,o.actor,...Object.values(o.bones))
  if(o.pivot)nodes.push(o.pivot)
  if(o.flag)nodes.push(o.flag)
 }
 return nodes
}

const focus=new Vector3()
export function replayView(field,cam,review){
 const {replay,arena,ball}=field,clock=review?.clock??replay.clock,goal=review?.clip??replay.goal
 const b=ball.position,dir=goal.dir,side=goal.flank
 const left=goal.time-clock,wide=cam.aspect<1?1.5:1
 for(const react of arena.nets)react({clock,netImpact:clock>=goal.impact?.time?goal.impact:null})
 arena.fans.forEach((u,i)=>{
  u.clock.value=clock+i
  if(review){
   u.tension.value=review.scene['tension'+i]
   u.cheer.value=review.scene['cheer'+i]
  }
 })
 if(review){
  // Sample visual uniforms directly. Advancing the weather simulation
  // here would change snow cover on the career save while scrubbing.
  const weather=field.weather
  weather.precipitation(review.scene,review.scene)
  weather.dome(weather.climate.now,review.scene)
  arena.sparkles.forEach((c,i)=>c.value=clock+i)
  arena.score.update(review)
 }
 field.shadow.material.opacity=.83/(1+.62*b.y)
 field.marker.visible=field.receiver.visible=field.power.visible=false
 if(review?.angle===1){
  // High over the crossbar, clear of the roof of the net.
  cam.position.set(b.x*.25,5.8*wide,dir*56.4)
  focus.set(b.x,Math.max(.55,b.y*.84),b.z-dir*.8)
 }else if(review?.angle===2){
  cam.position.set(17*wide+b.x*.58,8.5*wide,b.z*.68+dir*12)
  focus.set(b.x,Math.max(.6,b.y*.8),b.z+dir*1.3)
 }else if(left>.49){
  // Track the approach from above the touchline, leading towards goal.
  cam.position.set(b.x*.64+side*13*wide,6.7*wide,b.z-dir*6*wide)
  focus.set(b.x*.84,Math.max(1,b.y*.75),b.z+dir*2.4)
 }else if(review&&goal.kind==='save'){
  cam.position.set(b.x*.64+side*6.3*wide,1.52*wide,b.z-dir*3.6*wide)
  focus.set(b.x,.55+b.y*.68,b.z+dir*.72)
 }else{
  // Cut outside the post, on the pitch side of the net.
  cam.position.set(side*(7.7+left)*wide,1.38+.56*left,dir*49.3)
  focus.set(b.x*.84,.5+b.y*.64,b.z*.85+dir*7.875)
 }
 cam.lookAt(focus)
}
