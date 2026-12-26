import {T,V,cam,scene,light,group,box,cyl,beam,floor,flat,human,canvasMat,poster,blob,batch,PI,sin,cos,hypot,min,max} from './engine.js'
import {scoreboards,tiers,pitchside,floodlights} from './arena.js'
import {atmosphere} from './atmosphere.js'
import {GoalReplay,replayNodes,replayView} from './replay.js'
import {clubs,clamp} from './data.js'
import {Weather} from './weather.js'
import {ball} from './props.js'
import {pitch,flashlights,terrace} from './pitch.js'
import {animateFootballer,moveOfficial} from './football-motion.js'
import {HeadView} from './head-view.js'
import {frontRow,homeEnd} from './home-end.js'
const white='#ffffff'
function markings(){
 return canvasMat(2048,3072,(q,w,h)=>{
  q.scale(w/68,h/105)
  q.strokeStyle='#fffff6';q.lineWidth=.145;q.fillStyle=white
  q.strokeRect(.08,.08,67.84,104.84)
  function arc(x,z,r,start=0,end=PI*2){
   q.beginPath();q.arc(x,z,r,start,end);q.stroke()
  }
  q.fillRect(0,52.4,68,.15);arc(34,52.5,9.15);arc(34,52.5,.12)
  for(let i=0;i<2;i++){
   q.strokeRect(13.84,0,40.32,16.5);q.strokeRect(24.84,0,18.32,5.5)
   arc(34,11,.12);arc(34,11,9.15,.65,2.49);arc(0,0,1);arc(68,0,1)
   q.translate(68,105);q.rotate(PI)
  }
 },true,true)
}
// Keep the cord legible under minification. Fade to its average coverage
// once the network of strands is too fine to resolve in the broadcast view.
function netting(x,y){
 const m=new T.MeshBasicMaterial({color:'#f1f6fa',transparent:true,depthWrite:false,side:T.DoubleSide})
 m.forceSinglePass=true
 m.onBeforeCompile=shader=>{
  shader.uniforms.knots={value:new T.Vector2(x,y)}
  shader.vertexShader='varying vec2 strand; uniform vec2 knots;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   strand=uv*knots;
  `)
  shader.fragmentShader='varying vec2 strand;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
   vec2 px=max(fwidth(strand),vec2(.001));
   vec2 edge=abs(fract(strand+.5)-.5);
   vec2 width=max(vec2(.039),px*.67);
   vec2 wire=(1.-smoothstep(vec2(.0),width,edge))*min(vec2(.84),.078/px);
   wire=mix(wire,vec2(.036),smoothstep(vec2(.26),vec2(.62),px));
   diffuseColor.a*=max(wire.x,wire.y);
  `)
 }
 return m
}
// Share each panel's rest geometry with its wave calculation. The frame
// stays pinned, and the ripple starts where the ball actually met the net.
function netPanel(p,z,kind,side=0){
 const s=Math.sign(z),wall=kind==='side',roof=kind==='roof'
 const geometry=new T.PlaneGeometry(1,1,wall?12:36,roof?10:14)
 const {position:grid,uv}=geometry.attributes
 const panel=new T.Mesh(geometry,netting(wall?12:43,roof?12:14))
 const weight=new Float32Array(grid.count)
 for(let i=0;i<grid.count;i++){
  const u=uv.getX(i),v=uv.getY(i)
  const depth=wall?u:roof?v:1
  const y=(2.44-.23*depth)*(roof?1:v)
  const x=wall?3.66*side:(u-.5)*7.32
  grid.setXYZ(i,x,y,z+s*depth*(2.04-.13*y/2.21))
  weight[i]=min(1,u*6,(1-u)*6,v*6,(1-v)*6)
 }
 p.add(panel)
 const rest=grid.array.slice()
 let impact=null
 return m=>{
  const hit=m.netImpact
  if(hit&&hit.side===s&&hit.panel===kind&&(!wall||Math.sign(hit.x)===side)&&m.clock-hit.time<1.32)impact=hit
  if(!impact)return
  const t=m.clock-impact.time
  if(t>1.32||!hit){
   grid.array.set(rest);impact=null
  }else for(let i=0;i<grid.count;i++){
   const j=3*i,d=hypot(rest[j]-impact.x,rest[j+1]-impact.y,rest[j+2]-impact.z)
   const travel=max(0,t-d*.055)
   const wave=weight[i]*impact.force*.85*sin(travel*21)*Math.exp(-travel*4.4-d*.67)
   grid.setXYZ(i,rest[j]+side*wave,rest[j+1]+(roof?wave:0),rest[j+2]+(!wall&&!roof?s*wave:0))
  }
  grid.needsUpdate=true
 }
}
function goal(p,z){
 const s=Math.sign(z),panels=[netPanel(p,z,'back'),netPanel(p,z,'roof')]
 for(let j of [-1,1]){
  cyl(p,.069,.069,2.5,j*3.66,1.25,z,white)
  beam(p,[j*3.66,2.43,z],[j*3.66,2.21,z+s*1.91],.041,white)
  beam(p,[j*3.66,0,z+s*2.04],[j*3.66,2.21,z+s*1.91],.041,white)
  panels.push(netPanel(p,z,'side',j))
 }
 beam(p,[-3.66,2.44,z],[3.66,2.44,z],.069,white)
 return m=>{for(const react of panels)react(m)}
}
// Match statistics stay player-first. The host fills three stands.
const supportsOpponent=(m,j)=>m.isAway?j!==0:j===0
function stadium(m){
 const p=group(),navy='#101a27'
 scene.fog=new T.FogExp2(0x65849d,.0056)
 scene.background=new T.Color('#051429')
 const rig=light(false,true)
 rig.sun.color.setHex(0xe6f1ff)
 rig.sun.intensity=3.31
 rig.hemi.intensity=1.17
 scene.environmentIntensity=.17;scene.userData.exposure=.93
 const rim=new T.DirectionalLight(0xfff2dc,1.29)
 rim.position.set(42,31,25);scene.add(rim)
 const turf=pitch(p),sparkles=[],fans=[],nets=[],score=scoreboards(m)
 const bay=m.invited?frontRow():null
 floor(p,68,105,0,.014,0,markings())
 for(const s of [-1,1]){
  nets.push(goal(p,s*52.5))
  for(const k of [-1,1]){
   cyl(p,.023,.023,1.46,s*34,.73,k*52.5,'#fff27c')
   box(p,.34,.23,.02,s*34+.17,1.34,k*52.5,'#ef3428')
  }
 }
 for(let j=0;j<4;j++){
  const side=group(p);side.rotation.y=j*PI*.5
  const d=j%2?39.5:59,w=j%2?152:114
  const club=clubs[supportsOpponent(m,j)?m.foe:m.c.club]
  fans.push(terrace(side,d,j,club,j===2?bay:null))
  sparkles.push(flashlights(side,j%2?120:80,d),tiers(side,d,j,club,score.screen,m.isAway))
  pitchside(side,d,j,m)
  floodlights(side,d,w)
  box(side,w+54,1.12,26,0,26,-d-13,navy)
  for(let i=-10;i<=10;i++){
   const x=i*w/20
   beam(side,[x,25.61,-d-1],[x,23.66,-d-16],.1,'#657378')
   box(side,5.28,.69,.66,x,24.88,-d-1,flat('#dff5ff',7.3))
   beam(side,[x,25.36,-d-.87],[x+2.62,23.63,-d-.87],.083,'#506175')
   beam(side,[x,25.36,-d-.87],[x-2.62,23.63,-d-.87],.083,'#506175')
   for(let k=0;k<7;k++)box(side,.036,.62,.681,x-2.49+k*.791,24.88,-d-1,navy)
  }
  const n=j%2?6:4
  for(let i=0;i<n;i++){
   if(j===1&&(i===2||i===3))continue
   poster(side,19.56,.993,(i-(n-1)*.5)*19.56,.539,-d,score.board)
  }
  batch(side)
  // The floodlights hang below the roof. The roof should never cast a hard
  // daytime-style shadow across the playing surface.
  side.traverse(o=>{o.castShadow=false})
 }
 batch(p)
 return {turf,sparkles,nets,fans,score,guests:bay?homeEnd(m.c,bay):null}
}
function fieldRing(color,inner,outer){
 const ring=new T.Mesh(new T.RingGeometry(inner,outer,72),flat(color))
 ring.rotation.x=-PI/2
 scene.add(ring)
 return ring
}
function makeOfficial(o,i){
 const actor=human(scene,{official:true,serial:i+22,skin:i%3,hair:1,shirt:'#48ecd5',trim:'#132327'})
 if(o.edge){
  const pole=actor.flag=group(actor.root)
  box(pole,.021,.66,.021,0,.28,0,'#1f2831')
  for(let x=0;x<2;x++)for(let y=0;y<2;y++)
   box(pole,.164,.141,.009,.085+x*.163,.385+y*.14,0,flat(x===y?'#ff520d':'#ffff28'))
 }
 return actor
}

export class Field{
 constructor(m){
  this.arena=stadium(m);this.weather=new Weather(m.c,false,true);this.m=m;this.marker=group()
  const mark=new T.Mesh(new T.ConeGeometry(.178,.32,4),flat('#bdfe39'))
  mark.rotation.x=PI;this.marker.add(mark)
  this.humans=m.players.map((p,i)=>{
   const c=m.c,a=clubs[p.side?m.foe:c.club],me=p===m.me
   const shirt=p.j?a[2]:p.side?'#ffb617':'#ed4094',trim=p.j?a[3]:navyColor()
   return human(scene,{onPitch:true,hero:me,gloves:!p.j,shirt,trim,serial:i,identity:p.id,club:a[1],pattern:p.side?m.foe:c.club,
    skin:p.skin,hair:p.hair,height:p.height,mass:p.mass,num:p.number,name:p.name.trim().split(' ').at(-1),
    boots:me?'#b3ff40':['#f96339','#dcded8','#373d46','#61c6ef','#edeae4'][p.id%5]})
  })
  this.officials=m.officials.map(makeOfficial)
  this.receiver=fieldRing('#86edff',.52,.567)
  this.power=fieldRing('#bdfb47',.64,.715)
  // The receiving player can be outside the close camera. Keep a small
  // chevron on the power ring pointing into the selected passing lane.
  const tip=new T.Shape()
  tip.moveTo(.78,-.185);tip.lineTo(1.16,0);tip.lineTo(.78,.185);tip.lineTo(.87,0);tip.closePath()
  this.passArrow=new T.Mesh(new T.ShapeGeometry(tip),flat('#86edff'))
  this.power.add(this.passArrow)
  this.ball=ball(scene,0,.135,0,.125)
  this.rollAxis=V();this.rotationStep=new T.Quaternion()
  this.shadow=blob(scene,0,.027,0,.72,.62,.83)
  for(const o of this.humans){
   if(o.bones){o.pivot=group(o.root);o.pivot.add(o.actor)}
  }
  this.pov=new HeadView(this,cam)
  this.aim=V();this.move(0,true)
  this.replay=new GoalReplay(replayNodes(this))
 }
 playback(dt){
  this.pov.leave()
  if(!this.replay.advance(dt))return false
  replayView(this,cam)
  return true
 }
 resume(){
  this.replay.restore()
  this.move(0,true)
 }
 move(dt,snap=false){
  const m=this.m,f=m.me,b=m.ball
  const eyes=m.cam===2&&!m.over&&m.celebrate<=0
  if(!eyes&&this.pov.leave())snap=true
  this.weather.update(m.c,dt)
  if(this.arena.turf){
   this.arena.turf.visible=m.cam!==1
   this.arena.turf.userData.center.set(f.x,f.z)
  }
  this.arena.sparkles.forEach((c,i)=>c.value=m.clock+i)
  this.arena.score.update()
  const crowd=this.crowd=atmosphere(m,this.reaction)
  this.arena.fans.forEach((u,j)=>{
   u.clock.value=m.clock+j
   const target=supportsOpponent(m,j)?crowd.away:crowd.home
   const speed=target>u.cheer.value?(j%2?5:9):3.8
   u.cheer.value+=(target-u.cheer.value)*(1-Math.exp(-dt*speed))
   u.tension.value+=(crowd.tension-u.tension.value)*(1-Math.exp(-dt*4.6))
  })
  for(const react of this.arena.nets)react(m)
  const guide=m.passGuide
  const target=this.highlight=m.receiver||guide?.q
  this.receiver.visible=!!target&&!target.side&&m.celebrate<=0
  if(this.receiver.visible)this.receiver.position.set(target.x,.045,target.z)
  const power=m.charge||m.passPower
  this.power.visible=!eyes&&power>0
  if(this.power.visible){
   this.power.position.set(f.x,.048,f.z)
   this.power.material=flat(m.passLoad?'#86edff':'#bdfb47')
   this.power.geometry.setDrawRange(0,6*Math.ceil(power*72))
   this.passArrow.visible=!!guide
   if(guide){
    this.passArrow.rotation.z=Math.atan2(-guide.z,guide.x)
    this.passArrow.material=flat(guide.q?'#86edff':'#ffffff')
   }
  }
  this.marker.visible=m.celebrate<=0&&(!m.awaiting||!!m.cam)
  this.ball.position.set(b.x,b.y+.023,b.z)
  m.officials.forEach((o,i)=>moveOfficial(this.officials[i],o,m,dt))
  m.players.forEach((p,i)=>animateFootballer(this.humans[i],p,m,this.ball,this.reaction,dt,snap))
  this.marker.position.set(f.x,2.21+.044*sin(m.clock*4),f.z)
  const speed=hypot(b.vx,b.vz)
  if(speed>.08){
   const roll=clamp((b.rollSpeed??speed)/speed,-1.5,1.5)/.12
   const axis=this.rollAxis.set(b.vz*roll,b.spin*21,-b.vx*roll)
   const angle=axis.length()*dt
   this.ball.quaternion.premultiply(this.rotationStep.setFromAxisAngle(axis.normalize(),angle))
  }
  this.shadow.position.set(this.ball.position.x,.032,this.ball.position.z)
  this.shadow.material.opacity=.83/(1+.62*this.ball.position.y)
  if(eyes){
   this.pov.update(this,dt,snap)
   this.arena.guests?.move(m.clock,dt,false,crowd.home)
   return
  }
  const y=cam.aspect<1?8:0,dist=hypot(b.x-f.x,b.z-f.z)
  let pos,aim
  if(m.celebrate>1.82){
   pos=V(clamp(b.x+5.2,-8,8),2.94,m.goalSide?44:-44)
   aim=V(b.x,1.23,b.z)
  }else if(m.celebrate>0){
   const p=m.celebrant,q=m.partners[0],near=hypot(p.x-q.x,p.z-q.z)<2.4
   const radius=(near?3.12:2.38)+y*.16
   const angle=m.goalFlank*(1.03+m.celebrate*.32)
   pos=V(p.x+radius*sin(angle),1.37+y*.05,p.z+p.dir*radius*cos(angle))
   aim=V(p.x+(near?.32*(q.x-p.x):0),1.29,p.z+(near?.32*(q.z-p.z):0))
  }else if(m.dead&&!m.cam){
   const d=m.dead,dir=d.taker.dir,s=Math.sign(d.x)||1
   if(d.kind==='throw'){
    pos=V(d.x+s*6,3.17+y*.4,d.z-dir*3.7)
    aim=V(d.x-s*3,1.16,d.z+dir*1.65)
   }else if(d.kind==='corner'){
    pos=V(d.x+s*6.8,4.93+y*.46,d.z+dir*3.72)
    aim=V(d.x-s*6,1.15,d.z-dir*2.31)
   }else{
    pos=V(d.x+dir*1.03,3.16+y*.38,d.z-dir*7.4)
    aim=V(d.x*.73,1.25,d.z+dir*5.1)
   }
  }else if(m.cam===1){
   const lead=clamp(b.vz*.26,-5,5)
   const focus=clamp(b.z+lead,-44,44)
   pos=V(clamp(b.x*.61,-14,12)+30+y,18+y+min(3,b.y*.6),focus*.9)
   aim=V(b.x*.8,.57+b.y*.37,focus)
  }else if(m.awaiting){
   pos=V(f.x+1.12+.22*cos(m.clock*.41),1.19+y*.27,f.z+3.93+y*.45)
   aim=V(f.x+.24,1.18,f.z-.76)
  }else{
   const k=clamp(dist/27,0,1)
   const x=f.x+(b.x-f.x)*(.32+.2*k),z=f.z+(b.z-f.z)*(.31+.22*k)
   const extra=min(24,dist*.52)
   const lead=clamp(b.vx*.18,-3,3)
   pos=V(x*.98,4.85+y+extra*.8,z+7.65+extra)
   aim=V(x*.96+lead,.78+b.y*.35,z-3.42+clamp(b.vz*.12,-2,2))
  }
  const a=snap?1:1-Math.exp(-dt*7)
  cam.position.lerp(pos,a);this.aim.lerp(aim,a)
  cam.lookAt(this.aim)
  this.arena.guests?.move(m.clock,dt,false,crowd.home)
 }
}
function navyColor(){return '#07162b'}
