import {RiderView,forkRig} from './cycle-cockpit.js'
import {T,cam,PI,group,mesh,box,ell,cyl,beam,finish,flat,batch,blob,sin,cos,hypot,canvasMat,quality,random} from './engine.js'

import {onBeach} from './waves.js'

// A bike can be left anywhere outdoors. The parked transform survives a
// scene change or a saved game. Wheel spin and cadence follow actual travel.
export const cycleStand=[7.55,-94.47]
const bicycle=c=>c.bicycle||{x:cycleStand[0],z:cycleStand[1],yaw:Math.PI/2}
export function bikeDestination(c){
 const {x,z}=c.riding?c:bicycle(c)
 return ['cycle','Bisikletim',x,z]
}
// Cylindrical UV wraps for the enamel tubes and both tyre sidewalls.
// The shoulder blocks also drive the rubber relief in the lit presets.
function bicyclePaint(){
 const tyre=canvasMat(2048,192,(g,w,h)=>{
  g.fillStyle='#20242a';g.fillRect(0,0,w,h)
  for(const s of [-1,1]){
   g.save()
   if(s<0){g.translate(w,h);g.rotate(PI)}
   for(const [y,t,color] of [[28,41,'#181f25'],[34,22,'#a36c42'],[37,17,'#d5ab71'],[51,2,'#fff3c6'],[57,3,'#5d666c']]){
    g.fillStyle=color;g.fillRect(0,y,w,t)
   }
   g.lineWidth=8;g.strokeStyle='#393e42'
   for(let i=0;i<w;i+=32){
    g.beginPath();g.moveTo(i-3,0);g.lineTo(i+12,13);g.lineTo(i+12,24);g.stroke()
    g.fillStyle='#505153';g.fillRect(i+15,15,5,13)
   }
   g.fillStyle='#352b26';g.font='bold 15px Arial'
   for(let i=0;i<4;i++)g.fillText('ASTER    •    700 × 38 C',i*512+56,49)
   g.restore()
  }
 },false)
 tyre.map.wrapS=tyre.map.wrapT=T.RepeatWrapping
 tyre.roughness=.84
 if(quality){tyre.bumpMap=tyre.map;tyre.bumpScale=.0018}
 const enamel=canvasMat(256,768,(g,w,h)=>{
  g.fillStyle='#138983';g.fillRect(0,0,w,h)
  for(let j=0;j<9000;j++){
   g.fillStyle=j%2?'#b9fff43b':'#14424835'
   g.fillRect(random(j+21)*w,random(7*j)*h,1.15,1.15)
  }
  for(const end of [0,h-114]){
   for(const [y,t,color] of [[0,114,'#163f4b'],[7,4,'#d6aa4a'],[22,71,'#ffefbf'],[102,5,'#d6aa4a']]){
    g.fillStyle=color;g.fillRect(0,end+y,w,t)
   }
  }
  for(const s of [-1,1]){
   g.save()
   g.translate(w*(s===1?.75:.25),h*.5);g.rotate(-s*PI/2)
   g.textAlign='center';g.fillStyle='#fff2ca';g.font='italic 900 52px Arial'
   g.fillText('A S T E R   27',0,18)
   g.fillStyle='#ffd475';g.fillRect(-121,27,242,4)
   g.restore()
  }
 },false)
 enamel.metalness=.39;enamel.roughness=.255;enamel.envMapIntensity=1.42
 return {tyre,enamel}
}
function model(){
 const q=group(),frame=group(q),wheels=[]
 const {tyre,enamel}=bicyclePaint()
 const blue=finish('enamel','#0b8782'),metal=finish('polished','#d3dbde'),black=finish('rubber','#282327')
 const brass=finish('bronze','#e9ae5f'),leather=finish('leather','#633a24',2,1)
 const fender=new T.TorusGeometry(.366,.013,6,29,PI*.78).rotateZ(.106*PI).rotateY(PI/2).scale(2.7,1,1)
 const rubber=new T.TorusGeometry(.313,.032,14,64),rim=new T.TorusGeometry(.278,.013,8,48)
 const fork=forkRig(q,blue,metal,black,brass)
 for(const z of [-.49,.63]){
  const mount=z>0?fork.front:frame
  const wheel=group(z>0?fork.front:q,0,.345,z)
  mesh(mount,fender,blue,0,.345,z)
  for(const side of [-1,1]){
   const a=z>0?-.204:.193
   beam(mount,[side*.042,.345,z],[side*.032,.655,z+a],.006,metal,4)
  }
  for(const [geo,color] of [[rubber,tyre],[rim,metal]])mesh(wheel,geo,color,0,0,0).rotation.y=PI/2
  for(let i=0;i<14;i++){
   const y=.279*cos(i*PI/14),d=.279*sin(i*PI/14)
   beam(wheel,[.019,y,d],[-.019,-y,-d],.0036,metal,3)
  }
  cyl(wheel,.046,.046,.14,0,0,0,metal).rotation.z=PI/2
  box(wheel,.019,.076,.032,0,.207,0,'#ee9d39')
  cyl(wheel,.003,.004,.042,0,-.254,0,brass,5)
  for(const s of [-1,1])cyl(wheel,.019,.019,.017,.08*s,0,0,brass,6).rotation.z=PI/2
  batch(wheel);wheels.push(wheel)
 }
 const crank=[0,.329,.088],seat=[0,.831,-.081],stem=[0,.835,.505]
 for(const [a,b] of [[seat,crank],[stem,[0,.68,.557]]])beam(frame,a,b,.029,blue)
 beam(frame,seat,stem,.027,enamel,14)
 beam(frame,crank,[0,.698,.552],.036,enamel,16)
 for(const y of [.762,.809])cyl(frame,.031,.031,.009,0,y,.522,brass).rotation.x=-.28
 for(const s of [-1,1]){
  const rear=[s*.061,.345,-.49]
  beam(frame,rear,seat,.017,blue);beam(frame,rear,crank,.016,blue)
  beam(fork.front,[s*.058,.345,.63],[0,.705,.549],.021,blue)
  beam(frame,[.079,.34+.065*s,-.49],[.079,.329+.085*s,.088],.008,black,4)
 }
 beam(frame,[0,.94,-.109],seat,.022,metal)
 ell(frame,.126,.047,.172,0,.958,-.111,leather,18)
 ell(frame,.107,.028,.154,0,.932,-.113,black)
 for(let k=-3;k<=3;k++)ell(frame,.008,.008,.008,.116*sin(k*.39),.956,-.111-.17*cos(k*.39),brass,6)
 cyl(fork.front,.058,.04,.092,0,.923,.544,metal,18).rotation.x=PI/2
 ell(fork.front,.046,.046,.02,0,.923,.589,flat('#fff4b4',1.3))
 box(frame,.088,.04,.029,0,.823,-.159,flat('#ef4228',1.5))
 cyl(frame,.037,.037,.13,...crank,metal,22).rotation.z=PI/2
 mesh(frame,new T.TorusGeometry(.081,.009,6,27),metal,.08,.329,.088).rotation.y=PI/2
 for(let j=0;j<5;j++)beam(frame,[.08,.329,.088],[.08,.329+.08*cos(j*PI*.4),.088+.08*sin(j*PI*.4)],.009,brass,6)
 cyl(frame,.055,.055,.013,.08,.345,-.49,metal,16).rotation.z=PI/2
 const pedals=group(q,...crank)
 for(const s of [-1,1]){
  beam(pedals,[.102*s,0,0],[.102*s,.17*s,0],.015,metal)
  box(pedals,.105,.026,.079,.135*s,.17*s,0,black)
 }
 batch(pedals);batch(frame);batch(fork.front)
 blob(q,0,.023,0,.79,2.12,.57)
 return {q,wheels,pedals,view:new RiderView(fork)}
}
export class Bicycle{
 constructor(world){
  Object.assign(this,model())
  this.world=world
  this.phase=0;this.q.userData.ownerId='player'
  const {x,z}=bicycle(world.c)
  world.hotSpot(x,z,'cycle','Bisiklete bin',1.48)
  this.spot=world.hot.at(-1)
 }
 toggle(){
  const w=this.world,c=w.c
  if(c.riding){
   w.travelAngle=null
   c.bicycle={x:c.x,z:c.z,yaw:w.player.root.rotation.y}
   this.spot.x=c.x;this.spot.z=c.z
   c.riding=false
   w.player.root.rotation.set(0,c.bicycle.yaw,0,'YXZ')
   this.view.release(cam)
   for(const s of [-1,1]){
    const x=c.x+s*.73*cos(c.bicycle.yaw),z=c.z-s*.73*sin(c.bicycle.yaw)
    if(w.can(x,z)){c.x=x;c.z=z;break}
   }
   w.pace=0;this.update(0)
   return 'Bisikleti park ettin. M ile yerini bulabilirsin.'
  }
  if(w.companion)return 'Önce arkadaşınla yürüyüşünü tamamla.'
  if(c.hand!=null)return 'Bisiklete binmek için önce elini boşalt.'
  const {x,z}=bicycle(c)
  c.riding=true
  if(!w.can(x,z)){c.riding=false;return 'Bisikletin önü kapalı.'}
  c.x=x;c.z=z;w.jump=w.pace=0;w.pose='';w.travelAngle=null
  w.player.root.rotation.y=PI-w.yaw
  this.update(0)
  return 'WASD ile sür · V bakış · Boşluk fren · E in'
 }
 clear(x,z,yaw){
  // The frame, both wheels and the rider must fit. Test the swept front
  // end before accepting a steering change next to a planter or a wall.
  const w=this.world,s=sin(yaw),c=cos(yaw)
  for(const d of [-.64,.45,.815]){
   if(w.paths.hits(x+s*d,z+c*d,d===.45?.278:.167))return false
  }
  return true
 }
 room(x,z,yaw){
  const w=this.world,c=w.c
  const s=sin(yaw),f=cos(yaw)
  for(const o of w.walkers){
   const dx=o.x-x,dz=o.z-z
   if(o.closed||o.aboard||Math.abs(dx)>1.5||Math.abs(dz)>1.5)continue
   if(dx*s+dz*f<0||Math.abs(dx*f-dz*s)>.49)continue
   if(dx*dx+dz*dz<1.33&&(x-c.x)*dx+(z-c.z)*dz>0)return false
  }
  return !w.auto?.inTraffic(x+s*.52,z+f*.52,.39)
 }
 update(distance,pedalling=false,braking=false,dt=0){
  const w=this.world,c=w.c,{x,z,yaw}=c.riding?c:bicycle(c)
  if(!c.riding||!w.pov)this.view.release(cam)
  if(!c.riding&&this.view.yaw!=null){
   this.view.yaw=null
   this.view.bank=this.view.swing=this.view.pull=this.view.effort=this.view.speed=0
   this.view.rig.steer.rotation.y=0
   this.view.rig.needle.rotation.z=-2.3
   for(const lever of this.view.rig.brakes)lever.rotation.y=0
  }
  this.q.visible=hypot(c.x-x,c.z-z)<35
  if(!this.q.visible)return
  const depth=w.snow.depth(x,z)
  this.q.position.set(x,.019+depth*.34+(onBeach(x,z)?w.sand.height(x,z):0),z)
  if(c.riding)this.view.update(w,dt?distance/dt:0,pedalling,braking,dt)
  this.q.rotation.set(0,c.riding?w.player.root.rotation.y:yaw,c.riding?-this.view.bank:.105,'YXZ')
  if(c.riding){
   if(pedalling)this.phase=(this.phase+distance/.88)%(2*PI)
   this.pedals.rotation.x=this.phase
   const slip=braking?Math.min(.65,depth*3):0
   for(const wheel of this.wheels)wheel.rotation.x+=distance*(1-slip)/.345
  }
 }
}
