import {Quaternion,Vector3} from 'three'

// One rolling set of local transforms. No scene clones, match ticks or
// random decisions during playback. The final live pose is restored on exit.
const frames=104,hz=32
export class GoalReplay{
 constructor(nodes){
  this.nodes=nodes
  this.size=nodes.length*7
  this.data=new Float32Array(this.size*(frames+1))
  this.times=new Float64Array(frames)
  this.q=new Quaternion()
  this.clear()
 }
 clear(){
  this.count=0;this.next=0;this.playing=false;this.goal=null
 }
 write(frame){
  let i=frame*this.size
  for(const node of this.nodes){
   node.position.toArray(this.data,i)
   node.quaternion.toArray(this.data,i+3)
   i+=7
  }
 }
 record(m){
  if(m.awaiting||this.playing)return
  // Set pieces reposition everyone instantly. Never interpolate through that cut.
  if(m.dead&&this.restart!==m.dead)this.clear()
  this.restart=m.dead
  if(m.celebrate>0&&!this.goal)this.goal={time:m.goalTime,dir:m.goalSide?1:-1,flank:m.goalFlank}
  if(this.goal){
   if(m.netImpact)this.goal.impact=m.netImpact
   if(m.clock>this.goal.time+.64)return
  }
  if(this.count&&m.clock-this.times[(this.next+frames-1)%frames]<1/hz-.0001)return
  this.write(this.next)
  this.times[this.next]=m.clock
  this.next=(this.next+1)%frames
  this.count=Math.min(frames,this.count+1)
 }
 begin(){
  if(!this.goal||this.count<3){this.clear();return false}
  this.write(frames)
  this.cursor=(this.next+frames-this.count)%frames
  this.start=Math.max(this.times[this.cursor],this.goal.time-2.12)
  this.end=this.times[(this.next+frames-1)%frames]
  this.clock=this.start;this.playing=true
  return true
 }
 pose(a,b,u){
  let i=a*this.size,j=b*this.size
  const d=this.data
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
export function replayView(field,cam){
 const {replay,arena,ball}=field,{clock,goal}=replay
 const b=ball.position,dir=goal.dir,side=goal.flank
 const left=goal.time-clock,wide=cam.aspect<1?1.5:1
 for(const react of arena.nets)react({clock,netImpact:clock>=goal.impact?.time?goal.impact:null})
 for(const u of arena.fans)u.clock.value=clock
 field.shadow.material.opacity=.83/(1+.62*b.y)
 field.marker.visible=field.receiver.visible=field.power.visible=false
 if(left>.49){
  // Track the approach from above the touchline, leading towards goal.
  cam.position.set(b.x*.64+side*13*wide,6.7*wide,b.z-dir*6*wide)
  focus.set(b.x*.84,Math.max(1,b.y*.75),b.z+dir*2.4)
 }else{
  // Cut outside the post, on the pitch side of the net.
  cam.position.set(side*(7.7+left)*wide,1.38+.56*left,dir*49.3)
  focus.set(b.x*.84,.5+b.y*.64,b.z*.85+dir*7.875)
 }
 cam.lookAt(focus)
}
