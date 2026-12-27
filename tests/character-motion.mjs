import assert from 'node:assert/strict'
import {writeFileSync} from 'node:fs'

// Keep the normal town update, collisions and gestures. Move two existing
// walkers onto a clear stretch of the promenade and follow with the camera.
export async function walkBy(page){
 const sample=process.argv.includes('--sample')
 const trace=process.argv.includes('--trace')
 await page.evaluate(async()=>{
  const {world:w,c,cam,renderer,draw,T}=inspectTown()
  await Promise.all(w.streets.parked.map(o=>o.userData.ready))
  Object.assign(c,{date:615,climate:{season:0,sky:0,time:-1}})
  w.weather.climate.reset(c)
  const find=id=>w.walkers.find(o=>o.q.identity.seed===id)
  const man=find(232),woman=find(237),keeper=find(255)
  const place=(o,x,z)=>{
   Object.assign(o,{x,z,lane:z,dir:1,motion:null})
   o.q.root.position.set(x,0,z)
   o.q.root.rotation.y=Math.PI/2
  }
  const start=(x,z)=>{
   Object.assign(c,{x,z,yaw:Math.PI})
   Object.assign(w,{yaw:c.yaw,ready:false,pace:0,jump:0,pitch:0})
  }
  const target=new T.Vector3()
  let peak=0,bottom=Infinity,top=-Infinity
  const point=new T.Vector3()
  function measure(walker){
   const {q,x,z}=walker
   const paving=w.floors.height(x,z)
   if(Math.abs(paving+.028)>.0001)throw Error('Quay paving height '+paving)
   q.root.updateMatrixWorld(true)
   let y=Infinity
   q.actor.traverseVisible(m=>{
    if(!m.isSkinnedMesh||!m.material.name.endsWith('_body'))return
    const p=m.geometry.attributes.position
    for(let i=0;i<p.count;i++){
     m.applyBoneTransform(i,point.fromBufferAttribute(p,i)).applyMatrix4(m.matrixWorld)
     y=Math.min(y,point.y)
    }
   })
   bottom=Math.min(bottom,y-paving)
   top=Math.max(top,y-paving)
  }
  window.captureWalk=(frame,render)=>{
   if(frame===0){
    place(man,-19.2,24.48);place(woman,-18.8,23.5)
    start(-12.75,22.19)
   }
   if(frame===120)start(woman.x+2.36,woman.z-1.27)
   if(frame===210)start(man.x+2.36,man.z+.92)
   if(frame===300)start(keeper.x+.24,keeper.z-1.62)
   const dt=1/60
   for(let j=frame===0?-30:0;j<2;j++)w.update(dt,{},3+(frame*2+j)*dt)
   w.player.root.visible=false
   const actor=frame<210?woman:frame<300?man:keeper
   const {x,z,q}=actor
   peak=Math.max(peak,Math.abs(q.motion.notice||0))
   if(!render)return
   if(frame<120){
    const dx=3.26*(1-frame/119)+.125
    const middle=(man.x+woman.x)/2
    target.set(middle+.145,.928,23.99)
    cam.position.set(middle+dx,1.01,21.64)
    cam.fov=360/Math.PI*Math.atan(1.12/(cam.position.distanceTo(target)-.53))
   }else{
    const left=frame<210,cart=frame>=300,progress=(frame-(cart?300:left?120:210))/(cart?60:90)
    const face=q.head.localToWorld(new T.Vector3(.095,.05,0))
    target.set(x,face.y-.066,z)
    const radius=cart?1.14:1.77-.34*progress
    const a=cart?-.4+.43*progress:left?-.23-.51*progress:.20+.37*progress
    cam.position.set(x+radius*(cart?Math.sin(a):Math.cos(a)),face.y+.029,z+radius*(cart?-Math.cos(a):Math.sin(a)))
    cam.fov=cart?26:23
   }
   cam.lookAt(target);cam.updateProjectionMatrix()
   cam.userData.focusDistance=cam.position.distanceTo(target)+(frame<120?.75:.125)
   draw(frame*1000/30,false)
   if(frame<120&&(frame%10===0||frame===119)){measure(man);measure(woman)}
   return {data:renderer.domElement.toDataURL('image/jpeg',.963).split(',')[1],x,z,peak,bottom,top}
  }
 })
 let first,last
 for(let frame=0;frame<360;frame++){
  const render=!sample||[0,60,119,120,165,209,210,255,264,275,299,300,359].includes(frame)
  const out=await page.evaluate(([n,r])=>window.captureWalk(n,r),[frame,render])
  if(!render)continue
  const {data,...pose}=out
  if(!frame)first=pose.x
  if(frame===119)last=pose.x
  if(frame===359){
   assert.ok(pose.peak>.25,'passer-by notices the player')
   assert.ok(pose.bottom>-.006&&pose.top<.012,'shoe height over quay '+pose.bottom+'..'+pose.top)
  }
  if(trace&&(sample||frame%30===0))console.log(frame,pose)
  writeFileSync('tests/captures/walk-'+String(frame).padStart(3,'0')+'.jpg',Buffer.from(data,'base64'))
 }
 assert.ok(last-first>4.2&&last-first<4.7,'normal walking speed over four seconds')
}
