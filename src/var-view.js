import {cam,scene,renderer,group,box,beam,poster,canvasMat,flat,label,PI,V,blob,batch} from './engine.js'
import {clamp} from './data.js'
import {moveOfficial} from './football-motion.js'
import {checks,verdicts} from './video-referee.js'

const deskX=-36.65,deskZ=-4.09,stand=deskX+1.11
const hand=V()
const smooth=t=>{t=clamp(t,0,1);return t*t*(3-2*t)}
function monitor(){
 const s=group(scene,deskX,0,deskZ),ink='#121a22',trim='#2c3848'
 s.name='VAR · Saha kenarı'
 s.rotation.y=PI/2
 const body=group(s)
 box(body,.77,.051,.54,0,.044,0,ink,.021)
 box(body,.311,1.332,.154,0,.711,-.049,trim,.019)
 box(body,.274,1.22,.025,0,.684,.032,ink)
 box(body,.752,.493,.146,0,1.434,0,ink,.026)
 box(body,.611,.34,.085,0,1.46,-.085,trim,.038)
 box(body,.775,.032,.32,0,1.688,.056,trim,.013)
 for(const k of [-1,1]){
  box(body,.024,.501,.251,.379*k,1.434,.068,ink,.01)
  box(body,.048,.062,.493,.294*k,.05,-.011,trim,.009)
  beam(body,[k*.31,.078,.156],[k*.127,.42,0],.024,trim)
  box(body,.01,.99,.012,k*.133,.638,.053,flat('#42c8a0'))
 }
 for(let i=0;i<12;i++)box(body,.011,.076,.012,-.21+.038*i,1.515,-.13,ink)
 box(body,.031,.008,.003,.325,1.219,.075,flat('#99ff7c'))
 beam(body,[.16,1.28,-.116],[.164,.573,-.188],.012,'#070e1f')
 beam(body,[.164,.573,-.188],[.164,.051,-.19],.012,'#070e1f')
 label(body,'VAR',.285,.154,0,1.03,.049,'#0d1922','#ffffff')
 label(body,'VAR',.31,.138,0,1.401,-.135,'#142132','#ffffff',PI)
 batch(body)
 blob(s,0,.016,0,1.11,.79,.78)
 const panel=canvasMat(640,360,()=>{})
 poster(s,.701,.395,0,1.445,.076,panel)
 const ctx=panel.map.image.getContext('2d')
 function show(frame){
  ctx.fillStyle='#07172a';ctx.fillRect(0,0,640,360)
  if(frame){
   const w=Math.min(frame.width,frame.height*16/9),h=Math.min(frame.height,frame.width*9/16)
   ctx.drawImage(frame,(frame.width-w)*.5,(frame.height-h)*.5,w,h,0,0,640,360)
   ctx.fillStyle='#07172ae9';ctx.fillRect(0,0,151,45)
   ctx.font='bold 27px monospace';ctx.fillStyle='#ffffff';ctx.fillText('VAR   01',18,33)
   ctx.fillStyle='#ff493e';ctx.fillRect(81,15,12,12)
   ctx.fillStyle='#c4ff59';ctx.fillRect(0,353,640,7)
  }else{
   ctx.fillStyle='#92f9d8';ctx.font='italic 900 118px Arial';ctx.fillText('VAR',195,213)
  }
  panel.map.needsUpdate=true
 }
 show()
 return show
}

function reach(a,k,x,y,z,w=1){
 const b=a.bones
 if(!b)return
 const s=k>0?'L':'R'
 const palm=a.root.localToWorld(hand.set(x,y,z))
 a.reach(b[s+'UpperArm'],b[s+'Forearm'],b[s+'Hand'],k,palm,w,.069,.12,.86,-.9)
 a.wrist(k,0,.3,.95,w,.28,.5)
}

function centerRef(field,x,z,face,speed,t,dt){
 const ref=field.officials[0]
 moveOfficial(ref,{x,z,face,vx:speed*Math.sin(face),vz:speed*Math.cos(face)}, {clock:field.m.clock+t},dt)
 return ref
}

function lens(x,y,z,u,v,w,fov=38){
 const wide=cam.aspect<1?Math.min(1.89,1/cam.aspect):1
 const angle=2*Math.atan(Math.tan(fov*PI/360)*wide)*180/PI
 if(cam.fov!==angle){cam.fov=angle;cam.updateProjectionMatrix()}
 cam.position.set(x,y,z)
 cam.lookAt(u,v,w)
}
function lines(){
 const g=group()
 g.name='VAR · Ölçüm'
 const base=box(g,1,.004,.06,0,.041,0,flat('#38e6ff'))
 const runner=box(g,1,.004,.044,0,.043,0,flat('#ffb54a'))
 base.castShadow=runner.castShadow=false
 g.visible=false
 return (x=0,z=0,length=0,z2=null,axis=false)=>{
  g.visible=length>0
  if(!g.visible)return
  g.rotation.y=axis?PI/2:0
  g.position.set(x,0,z)
  base.scale.x=length
  runner.visible=z2!=null
  if(runner.visible){runner.position.z=z2-z;runner.scale.x=length}
 }
}

// All shots use the same players and skeletons as the match. Only the
// central referee is animated independently during the two cutaways.
export class VideoReview{
 constructor(field){
  this.field=field
  this.screen=monitor()
  this.line=lines()
 }
 begin(panel){
  const f=this.field,m=f.m
  this.panel=panel
  panel.hidden=false
  this.title=panel.querySelector('small')
  this.detail=panel.querySelector('b')
  this.meter=panel.querySelector('i')
  this.check=m.review;this.t=0
  f.pov.leave()
  this.fov=cam.fov
  f.marker.visible=f.receiver.visible=f.power.visible=false
  if(f.arena.turf)f.arena.turf.visible=false
  f.fourth.board.visible=false
  this.film=f.replay.inspection(m.clock)
  this.image=true
  this.advance(0)
 }
 capture(){
  if(this.image){
   this.screen(renderer.domElement)
   this.image=false
  }
 }
 label(line,detail,decision=false){
  if(this.title.textContent!==line)this.title.textContent=line
  if(this.detail.textContent!==detail)this.detail.textContent=detail
  this.panel.classList.toggle('verdict',decision)
 }
 walk(t,dt){
  const moving=Math.min(1,t/1.43)
  const tail=1-moving,x=stand+5.51*tail*(1+.531*moving),z=deskZ+tail*.54
  const speed=tail>0?3.88+2.02*(1-2*moving):0
  const a=centerRef(this.field,x,z,-PI/2-.09*tail,speed,t,dt)
  const watch=smooth((t-1.11)/.52)
  if(a.bones){
   a.tilt(a.bones.Spine1,.14*watch,0,0)
   a.tilt(a.head,.061+.19*watch,0,.057*(1-watch))
   reach(a,-1,-.112,1.666,.056,.94*(1-watch))
  }
  if(t<1.48){
   const focus=x*.74+deskX*.26
   lens(focus+.88,1.21,deskZ-3.78,focus,1.09,deskZ+.2,41)
  }else{
   // Look over the referee's right shoulder at the actual frozen play.
   lens(stand+.55,1.73,deskZ+.856,deskX+.44,1.431,deskZ,37)
  }
 }
 replay(time){
  const f=this.field,q=this.check,d=q.side?1:-1,p=q.spot
  this.film.seek(time)
  const b=f.ball.position
  if(q.type==='penalty'){
   const s=p.x<0?-1:1
   lens(p.x+s*4.4,2.42,p.z-2.82*d,p.x,.74,p.z-.34*d,39)
  }else{
   const s=p.x<0?-1:1
   const z=d*Math.max(28,b.z*d)
   lens(b.x*.72+s*9.79,5.96,z-d*4.56,b.x*.77,Math.max(.9,b.y*.78),z*.79+d*10.87,39)
  }
 }
 measure(){
  const q=this.check,p=q.spot,f=this.field,d=q.side?1:-1
  if(q.type==='offside'){
   const a=q.runner,pass=a.frame
   this.film.freeze(pass)
   // The release can fall between rendered frames. Restore exact simulation
   // coordinates under the recorded pose for both lines and the ball.
   f.humans.forEach((actor,i)=>{
    const [x,z]=pass.positions[i]
    actor.root.position.x=x;actor.root.position.z=z
   })
   const {x,y,z}=pass.ball
   f.ball.position.set(x,y+.023,z)
   f.shadow.position.set(x,.032,z)
   this.line(0,pass.line,68,a.z)
   let edge=x
   for(let i=0;i<pass.positions.length;i++){
    const [px,pz]=pass.positions[i]
    if(f.m.players[i].side!==q.side&&Math.abs(pz-pass.line)<.001&&
      (Math.abs(z-pass.line)>.001||Math.abs(px-a.x)<Math.abs(edge-a.x)))edge=px
   }
   // Look down from above the adjacent pair. A touchline camera can
   // hide the attacker completely behind the second-last defender.
   const span=Math.min(18,Math.abs(a.x-edge)),cx=a.x+Math.sign(edge-a.x)*span*.5
   const height=5.5+.78*span
   lens(cx,height,pass.line-height*.34*d,cx,.28,pass.line,33)
   const cm=Math.round(Math.abs(q.margin)*100)
   return !cm?'Pas anı · Aynı hiza':'Pas anı · '+cm+' cm '+(q.margin>0?'ileride':'geride')
  }
  if(q.type==='penalty'){
   const edge=Math.abs(p.x)-20.16>36-d*p.z
   const s=p.x<0?-1:1
   this.line(edge?s*20.16:p.x,edge?p.z:d*36,7,null,edge)
   lens(p.x+.86*s,3.93,p.z-d*.82,p.x,.07,p.z,37)
   const cm=Math.round(Math.abs(q.margin)*100)
   return cm>=100?'Temas ceza sahası içinde':!cm?'Temas çizgide':'Temas · '+cm+' cm '+(q.margin>0?'içeride':'dışarıda')
  }
  this.line(0,d*52.5,7.32)
  const side=p.x>.1?-1:1
  // Keep this lens between the posts and clear of the net supports.
  const range=Math.min(3.81,Math.abs(p.x)+3)
  lens(p.x+side*range,Math.max(1.74,p.y+.37),d*52.5,p.x,Math.max(.44,p.y),d*52.5,26)
  return 'Topun tamamı çizgiyi geçti'
 }
 decide(t,dt){
  const turn=smooth(t/.55)
  const a=centerRef(this.field,stand+.24*turn,deskZ,-PI/2+PI*turn,0,t,dt)
  const draw=clamp((t-.29)/.8,0,1)
  const signal=smooth((t-1.12)/.27)
  const w=smooth((t-.22)/.22)*(1-signal)
  // Trace the top, sides and bottom of the TV rectangle with both hands.
  const gap=.027+.269*(smooth(draw*3)-smooth(draw*3-2))
  for(const k of [-1,1])reach(a,k,gap*k,1.69-.392*smooth(draw*3-1),.422,w)
  const end=this.check.decision
  const dir=end==='goal'?0:(this.check.side?1:-1)*(end==='offside'?-1:1)
  reach(a,-1,-.27,1.49-(end==='penalty'?.24:0),.54,signal)
  reach(a,1,.071,1.578,.147,.93*signal)
  a.root.rotation.y+=signal*(end==='goal'?-.128:dir*-.74)
  lens(stand+2.321,1.401,deskZ-.824,stand-.043,1.263,deskZ,36)
 }
 advance(dt){
  const f=this.field,q=this.check,t=this.t+=dt
  const film=this.film
  const hit=f.replay.contact
  const event=clamp(q.type==='penalty'&&hit?.time===q.at?hit.frame:q.at,film.first,film.last)
  const start=Math.max(film.first,event-(q.type==='penalty'?.97:1.53))
  const post=Math.min(film.last,event+(q.type==='penalty'?.28:0))
  const length=Math.min(3.33,Math.max(1.42,(post-start)*2.06))
  const play=2.42,freeze=play+length,decision=freeze+1.58,end=decision+2.13
  if(t>=end)return false
  this.line()
  this.meter.style.transform='scaleX('+t/end+')'
  if(t<.12){
   this.replay(event)
   this.label('İnceleme başladı',checks[q.type])
  }else if(t<play){
   if(this.t-dt<.12)film.restore()
   this.walk(t-.12,dt)
   this.label(checks[q.type],t<1.6?'Hakem monitöre gidiyor':'Saha kenarı incelemesi')
  }else if(t<freeze){
   const position=(t-play)/length
   this.replay(start+position*(post-start))
   this.label('Kamera 1  /  Ağır çekim',checks[q.type])
  }else if(t<decision){
   film.seek(event)
   this.label('Kamera 2  /  Duran kare',this.measure())
  }else{
   if(this.t-dt<decision)film.restore()
   const delta=t-decision
   this.decide(delta,dt)
   this.label(q.initial===q.decision?'Karar onaylandı':'Karar değişti',verdicts[q.decision],true)
  }
  f.shadow.material.opacity=.83/(1+.62*f.ball.position.y)
  f.arena.fans.forEach((u,j)=>u.clock.value=f.m.clock+j+t*.58)
  return true
 }
 finish(){
  if(!this.film)return
  this.film.restore()
  this.film=null
  this.panel.hidden=true
  this.check=null
  this.line()
  this.screen()
  this.image=false
  cam.fov=this.fov;cam.updateProjectionMatrix()
 }
}
