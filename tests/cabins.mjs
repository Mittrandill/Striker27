import {createCareer} from '../src/career.js'

export async function cabins(page,pic){
 const c=Object.assign(createCareer(),{x:15,z:3.46,place:'street',climate:{season:1,sky:0,time:1}})
 await page.evaluate(c=>{
  localStorage.setItem('s27.epic.options',JSON.stringify({quality:1,sound:false,adaptive:false}))
  localStorage.setItem('s27.epic.career',JSON.stringify(c))
 },c)
 await page.reload()
 await page.locator('[data-act="resume"]').click()
 await page.waitForSelector('#where')
 await page.waitForLoadState('networkidle')
 await page.evaluate(async()=>{
  window.requestAnimationFrame=()=>0
  const {world:w,c}=window.inspectTown()
  await w.auto.model.userData.ready
  let t=w.clock
  window.frame=(n=1,k={})=>{for(let i=0;i<n;i++)w.update(1/30,k,t+=1/30)}
  window.check=(ok,message)=>{if(!ok)throw Error(message)}
  c.car.cargo.push({id:7,sips:1})
  frame()
 })
 for(const id of ['mini','fiat','w212','m4']){
  await page.evaluate(async id=>{
   const {world:w,c,action,draw,interaction,setHUD}=window.inspectTown()
   const a=w.auto,p=c.car,initial=p.fuel
   Object.assign(c,{x:15,z:3.46})
   frame()
   action('vehicleMenu')
   check(document.querySelector('[data-act="garage"]'),'vehicle menu')
   action('garage')
   check(document.querySelector('[data-act="choose:'+id+'"]'),'missing '+id)
   action('choose:'+id)
   check(p.model===id&&a.model.name===id,'vehicle selection '+id)
   await a.model.userData.ready
   const saved=JSON.parse(localStorage.getItem('s27.epic.career'))
   check(saved.car.model===id&&p.fuel===initial&&p.cargo[0].sips===1,'saved vehicle and luggage')
   frame()
   check(w.spot()?.id==='driver','door '+id)
   interaction();frame(61)
   check(c.driving&&!a.boarding&&!a.canChoose,'boarding')
   const {local,steering,radius}=a.model.userData
   check(steering&&local.getObjectByName('speedometer'),'instruments '+id)
   check(!local.getObjectByName('sealDust').visible,'clean windshield '+id)
   if(id==='m4'){
    const rim=steering.getObjectByName('steeringRim').geometry.parameters
    check(rim.radius===radius&&rim.tubularSegments>=128,'round coupe rim aligned to grip')
   }
   const old={x:p.x,z:p.z,yaw:p.yaw}
   Object.assign(p,{x:47,z:9,yaw:0})
   Object.assign(c,{x:p.x,z:p.z})
   w.yaw=Math.PI/2;w.pov=true
   frame(3)
   const needle=local.getObjectByName('speedometer'),start=needle.rotation.z
   frame(24,{KeyW:true})
   check(needle.rotation.z<start&&w.player.root.visible,'speed and arms '+id)
   setHUD();draw()
   window.returnCar=()=>{
    frame(9,{KeyA:true})
    check(steering.rotation.x<-.3,'turn '+id)
    const {bones,root}=w.player
    const rest=root.quaternion.clone().identity()
    const gap=v=>Math.hypot(Math.hypot(v.y,v.z)-radius,v.x)
    for(const angle of [-.62,-.32,0,.32,.62]){
     a.drive.steer=angle
     a.update(0,{},0,0)
     w.player.animate(0)
     w.grasp.steer(a.model,p.yaw)
     for(const s of ['R','L']){
      const palm=bones[s+'Hand'],thumb=bones[s+'Finger02']
      const v=root.position.clone().set(.072,.038,s==='R'?-.006:.006)
      const tip=root.position.clone().set(.018,0,0)
      steering.worldToLocal(palm.localToWorld(v))
      steering.worldToLocal(thumb.localToWorld(tip))
      const label=id+' '+s+' '+angle
      check(gap(v)<.009,'rim grip '+label+' '+gap(v))
      check(gap(tip)<.034,'thumb off rim '+label+' '+gap(tip))
      check(palm.quaternion.angleTo(rest)<1.06,'wrist bend '+label+' '+palm.quaternion.angleTo(rest))
     }
    }
    a.drive.steer=0
    frame(40,{Space:true})
    Object.assign(p,old);Object.assign(c,{x:p.x,z:p.z})
    w.pov=false;frame()
    interaction();frame(61)
    check(!c.driving&&!a.boarding&&!w.grasp.inside,'exit')
   }
  },id)
  await pic('interior-'+id,250)
  await page.evaluate(()=>window.returnCar())
 }
 console.log('Four vehicle selections, saved cargo, entry, wheel contact, speedometers and exit passed')
 await page.evaluate(()=>{
  const {world:w,c,consume}=window.inspectTown(),{root,bones}=w.player
  Object.assign(c,{x:10,z:3})
  for(let id=0;id<=10;id++){
   w.pose='';c.hand=id;c.sips=2;w.yaw=Math.PI;root.rotation.y=0
   w.pov=id%2===0
   frame(18)
   const item=w.grasp.current
   check(item.o.visible&&item.o.name==='held-'+id,'grasp '+id)
   const cup=item.spoon||item.o
   const wrist=bones.RHand.getWorldPosition(root.position.clone())
   check(cup.getWorldPosition(root.position.clone()).distanceTo(wrist)<.115,'wrist '+id)
   consume();frame(id===7?21:25)
   const tip=root.position.clone().fromArray(item.tip||[.134,.008,-.067])
   tip.applyQuaternion(cup.quaternion).add(cup.position)
   const lip=root.worldToLocal(bones.MBottomLip.getWorldPosition(root.position.clone()))
   check(tip.distanceTo(lip)<.015,'lower lip '+id)
   window.inspectTown().updateLife(id===7?1.28:1.52)
   w.pose='';c.hand=null;frame()
   check(!item.o.visible&&!w.grasp.inside,'release '+id)
  }
 })
 console.log('All eleven food and drink grips, lip positions and releases passed')
}
