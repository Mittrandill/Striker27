import assert from 'node:assert/strict'
import {PerspectiveCamera,Vector3,Group} from 'three'
import {HeadView,headScreen,setCamera,faceBall,lookAround,trackPlay} from '../src/head-view.js'
import {updateHeadHUD} from '../src/head-hud.js'
function setup(aspect){
 const cam=new PerspectiveCamera(58,aspect,.06,370)
 const face=new Group(),hair=new Group(),head=new Group(),o={head,faceParts:[face,hair]}
 hair.visible=false
 head.position.set(0,1.58,.053)
 const p={x:0,z:0,height:178,vx:0,vz:0,face:0,bank:0,bump:0,brace:0}
 const pos=new Vector3(0,.11,.56)
 const m={me:p,players:[p],keys:{},clock:1,owner:p,ball:pos}
 const f={m,humans:[o],marker:{visible:true},ball:{position:pos},aim:new Vector3()}
 const pov=f.pov=new HeadView(f,cam)
 setCamera(m,2)
 const run=(dt=1/60,snap=false)=>{
  pov.update(f,dt,snap);cam.updateMatrixWorld()
  return headScreen(cam,pos,new Vector3())
 }
 return {cam,head,p,pos,m,f,pov,face,hair,run}
}
for(const aspect of [390/844,4/3,16/9,21/9]){
 const {cam,head,p,pos,m,f,pov,face,hair,run}=setup(aspect)
 const s=run()
 assert.ok(s.y>.8&&s.y<.935&&s.z>0)
 assert.ok(!face.visible&&!hair.visible&&!f.marker.visible)
 m.owner=null;pos.set(0,.11,18)
 const far=run(1/60,true)
 assert.ok(far.y>.38&&far.y<.58)
 pos.set(0,7,13)
 const high=run(1/60,true)
 assert.ok(high.y>.19&&high.y<.45)
 pos.set(.32,.115,.21)
 m.owner=p
 const cut=run(1/60,true)
 assert.ok(cut.x>.23&&cut.x<.5&&cut.y<.95)
 m.players.push({x:.13,z:.7,vx:0,vz:-3})
 const pressure=run(1/60,true)
 assert.ok(pressure.x>.21&&pressure.x<.5&&pressure.y<.95)
 // Align a projected HUD marker with the corresponding pixel sampled by
 // the lens shader. Include the transitional lens immediately after a pass.
 for(const range of [0,3,18]){
  pos.set(0,.11,range);m.owner=range?null:p;run(1/60,true)
  const half=cam.userData.headLens,g=cam.userData.headGate
  const focus=(half-Math.atan(.662))/(1.014-Math.atan(.662))
  for(const x of [-.86,-.1,0,.52,.9])for(const y of [-.8,-.1,.3,.96]){
   const low=Math.atan(.662*y),wide=1.014*(y+.38*(Math.sqrt(y*y+.16)-1.077033))
   const theta=low+(wide-low-.19)*focus
   const width=.662*Math.cos(low)*(1-focus)+(.716+.246*(y+.5)**2)*focus
   const scale=width*g.x/Math.cos(theta)
   const u=x*scale/Math.sqrt(1+Math.max(0,scale*scale-1)*x*x)
   const v=-Math.tan(theta)*g.y-g.z
   assert.ok(Math.abs(v)<=1.001&&Math.abs(u)<=1.001)
   const marker=new Vector3(u,v,.64).unproject(cam)
   const q=headScreen(cam,marker,marker)
   assert.ok(Math.abs(q.x-.5-x*.5)<.001&&Math.abs(q.y-.5-y*.5)<.001)
  }
 }
 const originalHeight=cam.position.y
 head.position.y+=.035;run()
 assert.ok(Math.abs(cam.position.y-originalHeight)<.01,'stride bob damped')
 p.x+=6;head.position.x+=6;pos.x+=6;run()
 assert.ok(Math.abs(cam.position.x-p.x)<.23,'no yaw-dependent lag')
 assert.ok(pov.leave());assert.ok(!pov.leave())
 assert.equal(cam.fov,58);assert.equal(cam.near,.06)
 assert.ok(!cam.userData.headGate&&!cam.userData.headLens)
 assert.equal(cam.projectionMatrix.elements[9],0)
 assert.ok(face.visible&&!hair.visible)

}
globalThis.innerWidth=1280
const element=()=>({style:{},hidden:false,textContent:''})
const button={...element(),firstElementChild:element(),lastElementChild:element()}
const receiver={...element(),classList:{toggle(key,on){this[key]=on}}}
const gauge={...element(),firstElementChild:element()}
const el={...element(),children:[button,element(),receiver,gauge]}
const {m,p,pos,f,run}=setup(16/9)
pos.set(2,.12,-15);m.owner=null;run()
updateHeadHUD(f,el)
assert.ok(!el.hidden&&!button.hidden)
faceBall(m)
for(let i=0;i<65;i++){
 m.clock+=1/60
 const prev=m.viewYaw
 trackPlay(m,1/60);run()
 assert.ok(Math.abs(m.viewYaw-prev)<.101)
}
updateHeadHUD(f,el)
assert.ok(button.hidden&&!el.children[1].hidden&&!m.recenter)
faceBall(m);lookAround(m,245,22)
const yaw=m.viewYaw
trackPlay(m,.5)
assert.ok(m.viewYaw===yaw&&!m.recenter)
m.owner=p;m.passLoad={};m.passPower=.65;m.viewYaw=0
pos.set(0,.11,.6)
f.highlight={x:12,z:1,number:9,height:178}
run(1/60,true);updateHeadHUD(f,el)
assert.ok(!gauge.hidden&&gauge.firstElementChild.style.width==='65.0%')
assert.equal(receiver.textContent,'← 9')
assert.ok(receiver.classList.edge)
f.highlight.z=16;f.highlight.x=.4
updateHeadHUD(f,el)
assert.equal(receiver.textContent,'9')
assert.ok(!receiver.classList.edge)
setCamera(m,0);f.pov.leave();updateHeadHUD(f,el)
assert.equal(el.hidden,true)
console.log('First-person projection, occlusion pressure, horizon, recenter, manual control and camera restoration passed')
