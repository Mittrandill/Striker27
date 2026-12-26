import {T,group,scene,cam,V,mesh,ell,cyl,beam,finish,flat,mat,PI,sin,cos,max,min,batch} from './engine.js'
import {quay} from './shore.js'
import {seaSampler} from './water-material.js'
import {Cast} from './angling.js'
import {freshFish} from './fish.js'
import {sound} from './audio.js'
import {smooth} from './boarding.js'

const anchor=V(),focus=V(),tip=V(),goal=V(),start=V(),bend=V()

function tackle(){
 const q=group(scene),grip=group(q),spool=group(grip,.064,-.093,-.006)
 const black=finish('rubber','#121a22'),gilt=finish('bronze','#e9b653')
 const metal=finish('polished','#cbc7b2'),cork=finish('walnut','#dea65b')
 function shaft(p,r,d,z,m){
  cyl(p,r,r,d,0,0,z,m,15).rotation.x=PI/2
 }
 shaft(grip,.019,.58,-.103,cork)
 shaft(grip,.022,.094,-.362,black)
 shaft(grip,.022,.065,.134,black)
 for(const z of [-.312,-.169,.113,.166])shaft(grip,.022,.009,z,gilt)
 beam(grip,[0,-.014,0],[0,-.093,-.052],.013,metal)
 const body=group(grip,0,-.093,0)
 shaft(body,.046,.12,.016,black)
 shaft(body,.04,.068,.095,gilt)
 for(const z of [.068,.135])shaft(body,.05,.009,z,metal)
 beam(spool,[-.031,0,0],[.021,0,0],.008,metal)
 beam(spool,[.021,0,0],[.034,0,-.064],.008,gilt)
 beam(spool,[.029,0,-.064],[.089,0,-.064],.013,black)
 batch(grip,true)
 const upper=group(grip)
 const graphite=mat('#122836',.28,.66)
 const pieces=Array.from({length:18},(_,j)=>{
  const part=group(upper)
  const r=.012-.00049*j
  cyl(part,r-.00049,r,.127,0,0,.063,graphite,8).rotation.x=PI/2
  if(j%3===2||j===0){
   cyl(part,r+.001,r+.001,.021,0,0,.111,gilt,8).rotation.x=PI/2
   mesh(part,new T.TorusGeometry(.018-.00058*j,.0027,5,12),metal,0,-.019,.114)
  }
  batch(part)
  return part
 })
 const bob=group(q)
 ell(bob,.043,.063,.043,0,.014,0,mat('#dd3a1e',.28),20)
 cyl(bob,.043,.042,.019,0,.017,0,'#fff6cf',20)
 cyl(bob,.009,.012,.187,0,.083,0,flat('#ffb733',1.4))
 cyl(bob,.012,.011,.077,0,.177,0,flat('#ff411b',1.45))
 cyl(bob,.012,.01,.023,0,.121,0,flat('#fff3bf'))
 cyl(bob,.012,.009,.133,0,-.072,0,black)
 batch(bob)
 const line=new T.BufferGeometry()
 const path=new T.BufferAttribute(new Float32Array(29*3),3)
 path.setUsage(T.DynamicDrawUsage)
 line.setAttribute('position',path)
 const thread=new T.Line(line,new T.LineBasicMaterial({color:'#e9f4e5',transparent:true,opacity:.66,depthWrite:false}))
 thread.frustumCulled=false;q.add(thread)
 return {q,grip,pieces,bob,spool,path,thread,fish:[]}
}

function handle(w,kit,s,load,tension,lift){
 const {grip,pieces,spool}=kit,{player:o}=w
 const {root,bones:b}=o
 const y=w.clock
 root.visible=true
 root.position.set(quay.x,.04,quay.z);root.rotation.y=0
 const playing=s.phase==='reel'
 const pull=playing?.51*tension+.106*s.rush:0
 const turn=playing?.112*sin(s.time*2.6):0
 const angle=.271+.987*load+pull+.72*lift+.012*sin(y*2)
 const arc=-.139+.272*lift+turn
 grip.position.set(quay.x-.117-.15*load,1.212+.34*load+.21*pull+.14*lift,quay.z+.392-.289*load)
 grip.rotation.set(-angle,arc,0,'YXZ')
 let u=.167,v=0
 for(let i=0;i<pieces.length;i++){
  const r=i/17
  const a=(.112+tension*1.194+.257*lift)*r*r+kit.snap*sin(r*2.18)
  const piece=pieces[i]
  piece.rotation.x=a;piece.position.set(0,v,u)
  u+=.124*cos(a);v-=.124*sin(a)
 }
 grip.localToWorld(tip.set(0,v,u))
 spool.rotation.x=-s.reel*31.416
 if(!b)return
 o.tilt(b.Spine1,.079-.124*pull+.088*lift,.16*load-.049*turn,-.084*load)
 o.tilt(b.Head,.124+.12*pull,.08+turn,.026*sin(y))
 for(const j of [1,-1]){
  const k=j>0?'L':'R'
  if(j===1)spool.localToWorld(anchor.set(.068,0,-.064))
  else grip.localToWorld(anchor.set(-.006,0,.053))
  o.reach(b[k+'UpperArm'],b[k+'Forearm'],b[k+'Hand'],j,anchor,1,.068,.12+.28*load,.53)
  o.wrist(j,-.23*j,j===1?-.58:.28,.8,1,.9,j>0?.42:.12)
 }
}

export function fishing(w){
 const s=new Cast(w.c)
 const kit=w.rod??=tackle()
 const {q,path,bob,fish,thread}=kit
 const sample=seaSampler(w.harbour.water)
 q.visible=true;kit.snap=0
 w.wharf.idle.visible=false
 let last='',age=0,tap=0,dipped=false,windUp=0,zoom=0,spin=0
 s.view=(world,dt)=>{
  const {phase:p,time:t}=s
  const {age:clock,now}=w.weather.climate
  const wind=now.wind
  age+=dt;tap-=dt
  const launch=p==='throw',quiet=p==='float',reel=p==='reel',bite=p==='bite',landed=p==='landed'
  const flight=launch?smooth(t,.18,.96):0
  if(p!==last){
   if(launch)sound('cast')
   if(bite)sound('pluck')
   if(p==='lost')sound('line')
  }
  const wet=quiet||bite||reel
  const lift=p==='lift'?smooth(t,0,1.37):landed?1:0
  const tension=reel?s.tension:0
  windUp+=((p==='charge'?.84+.16*s.power:0)-windUp)*(1-Math.exp(-dt*(launch?21:5)))
  kit.snap=launch?.57*sin(t*21)*Math.exp(-t*4.73):0
  handle(w,kit,s,windUp,tension,lift)
  const reach=(s.distance-.92)*(1-s.reel)
  const x=quay.x-.46-.144*reach+.156*wind*sin(age*1.9)+(reel?.47*sin(t*3.7)*(1-s.reel):0)
  const z=quay.z+1.26+reach+.037*sin(age*4.16)
  const surface=sample(x,z,clock,wind)
  const high=surface+.021-(bite?.315:.111)*s.dip+(reel?.052*sin(age*19):0)
  goal.set(x,high,z)
  if(launch||p==='ready'||p==='charge'){
   bend.copy(tip);bend.y-=.591;bend.z+=.076*sin(age*4)
   goal.lerp(bend,1-flight);goal.y+=sin(flight*PI)*1.161
  }
  bob.position.copy(goal);bob.visible=p!=='lost'&&!landed
  bob.rotation.set(.063*sin(clock*4.8)+s.dip*.56,.73*age,.138*sin(clock*3.5)+(reel?-.206:0))
  if(lift){
   goal.lerp(start.set(tip.x,tip.y-.489,tip.z),lift)
   bob.position.copy(goal)
  }
  const slack=(wet?.026:launch?.263:.04)*(1-tension)
  thread.visible=bob.visible
  for(let j=0;j<29;j++){
   const r=j/28
   bend.lerpVectors(tip,goal,r);bend.y+=.064*r-4*r*(1-r)*slack
   path.setXYZ(j,bend.x,bend.y,bend.z)
  }
  path.needsUpdate=true
  const nibble=quiet&&s.dip>.19&&!dipped
  if(nibble){dipped=true;sound('nibble')}
  if(wet&&(p!==last||nibble||tap<=0)){
   const splash=(quiet&&last==='throw')||bite||reel&&s.rush>.52
   const scale=bite?.65:quiet&&s.dip<.1&&last!=='throw'?.09:nibble?.38:reel?.26+.48*s.rush:.67
   if(quiet&&last==='throw')sound('float')
   w.swimming.ripple(w.swimming.sea,x,z,scale,splash)
   tap=reel?.194:.73
  }
  if(reel&&Math.floor(s.reel*32)>spin){sound('windReel');spin=Math.floor(s.reel*32)}
  last=p
  const reveal=landed||p==='lift'
  if(reveal){
   const {kind,cm}=s.fish,display=fish[kind]??=freshFish(q,kind)
   display.visible=true;display.scale.setScalar(cm/100)
   const flick=landed?.16:.67
   display.userData.tail.rotation.y=flick*sin(age*22)
   if(landed){
    const {player:o}=w,{bones:b}=o
    const dy=.009*sin(t*2.8)
    kit.grip.visible=false
    display.position.set(quay.x,1.371+dy,quay.z+.476)
    display.rotation.set(.08*sin(t*4.17),PI+.066*sin(t*2.17),-.042)
    if(b)for(const j of [1,-1]){
     const k=j===1?'L':'R'
     const depth=(kind===1?.00167:.00103)*cm
     anchor.set(quay.x+j*(.027+cm*.00165),1.307+dy-depth*(j>0?1:.68),quay.z+.477)
     o.reach(b[k+'UpperArm'],b[k+'Forearm'],b[k+'Hand'],j,anchor,1,.078,.27,.86)
     o.wrist(j,-j*.14,.13,.98,1,.43,-5)
    }
    const shift=max(0,.71/cam.aspect-1)
    cam.position.set(quay.x,1.522+dy*.41+shift*.185,quay.z+.15-.28*shift)
    cam.lookAt(quay.x,1.318+dy*.47,quay.z+.474)
    return
   }
   display.position.copy(goal)
   display.position.y-=cm*.0045+.103
   display.rotation.set(.09,PI+.291*sin(age*6),-1.53+.24*sin(age*15))
  }
  // A low water-level view once the cast has settled. Pull back smoothly as
  // the line shortens so the player can see both the rod bend and the bite.
  zoom+=((quiet||bite?1:0)-zoom)*(1-Math.exp(-dt*3.24))
  const back=max(1,1/cam.aspect)
  const off=cam.aspect<1?.83:1.35
  start.set(quay.x+off,1.84+.13*windUp,quay.z-1.708*back)
  focus.set(quay.x-.33,.931+.411*windUp+.25*lift,quay.z+1.56+reach*.139)
  cam.position.copy(start).lerp(bend.set(x+.409,surface*.27+.19,z-1.346),zoom)
  focus.lerp(bend.set(x,surface*.44-.162,z),zoom)
  cam.lookAt(focus)
 }
 s.end=()=>{
  q.visible=false;kit.grip.visible=true;w.wharf.idle.visible=true
  for(const o of fish)if(o)o.visible=false
 }
 return s
}
