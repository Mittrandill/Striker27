import {T,cam,PI,group,box,mesh,beam,ell,finish,mat,batch,ease,sin,cos} from './engine.js'
import {wearing,sports,clothes} from './wardrobe.js'

// A jacket on the spare peg next to the club scarf. The old flat doesn't
// have the starter home's wooden rail so it gets its own by the front door.
export function coatRack(w){
 const small=w.c.starter,x=small?-2.26:-2.32,z=small?3.412:4.904
 const p=group(w.static,x,0,z)
 p.rotation.y=PI
 const brass=finish('bronze','#b18846'),oak=finish('walnut','#d09052')
 if(!small){
  box(p,1.36,.128,.062,0,1.786,.037,oak,.011)
  for(const u of [-.5,-.25,0,.25,.5])beam(p,[u,1.76,.037],[u,1.796,.147],.016,brass)
 }
 const jacket=group(p,small?.044:0,1.77,.114)
 const cuff=mat('#203443',.73)
 const denim=finish('canvas','#3e6377',2,2)
 const stripe=finish('canvas','#d4ad76',2,2)
 ell(jacket,.03,.027,.023,0,.027,.008,brass)
 const cloth=new T.PlaneGeometry(1,1,28,18)
 const a=cloth.attributes.position
 for(let i=0;i<a.count;i++){
  const u=a.getX(i)*2,t=.5-a.getY(i)
  const width=.086+.151*(1-Math.exp(-t*21))-.06*t
  const waves=.014*cos(u*14-3*t)+.007*sin(28*u+t)
  a.setXYZ(i,u*width,-t*.795-.091*u*u*(1-t)+.016*sin(7*u)*t,.074-.052*u*u+waves)
 }
 cloth.computeVertexNormals()
 mesh(jacket,cloth,denim,0,0,0)
 for(const s of [-1,1]){
  beam(jacket,[0,0,.023],[s*.22,-.114,.031],.019,oak)
  const sleeve=group(jacket,s*.181,-.131,.021)
  sleeve.rotation.z=.121*s
  box(sleeve,.129,.635,.093,0,-.273,0,denim,.042)
  box(sleeve,.113,.047,.093,0,-.589,0,cuff,.019)
  box(sleeve,.125,.018,.096,0,-.503,0,stripe,.015)
  beam(jacket,[s*.077,-.019,.095],[0,-.164,.098],.012,cuff)
  box(jacket,.078,.061,.015,s*.101,-.294,.087,denim,.005).rotation.z=-s*.107
 }
 beam(jacket,[0,-.155,.098],[0,-.779,.091],.005,brass)
 for(let j=0;j<6;j++)ell(jacket,.011,.011,.005,.022,-.206-.092*j,.096,brass)
 batch(p,true)
 w.hotSpot(x,z-.293,'wardrobe','Askılık · Kıyafet değiştir',1.437)
}

export function fitting(w,store){
 const previous={fov:cam.fov,yaw:w.player.root.rotation.y}
 const x=store?sports.x:0,z=store?sports.z-2.02:w.c.starter?.202:1.31
 const start=store?'breeze':wearing(w.c)
 let zoom=0,yaw=.218,age=0,lastWidth=0,lastHeight=0
 const s={
  store,id:start,stencil:w.c.mavi?.stencil||0,index:clothes.findIndex(o=>o.id===start),turn:yaw,close:false,
  step(dt){
   age+=dt
   zoom=ease(zoom,+this.close,8,dt)
   yaw=ease(yaw,this.turn,8,dt)
  },
  refresh(){lastWidth=0},
  view(world){
   const {root,motion}=world.player
   root.position.set(x,.026,z)
   root.rotation.y=yaw+.014*sin(age*1.2)
   root.visible=true
   if(motion)motion.glance=.074*sin(age*.92)
   const narrow=innerWidth<=670&&innerHeight>510
   if(innerWidth!==lastWidth||lastHeight!==innerHeight){
    lastWidth=innerWidth;lastHeight=innerHeight
    const menu=document.getElementById('fitting')
    const h=narrow?menu.offsetHeight+19:0
    const side=narrow?0:menu.offsetWidth+innerWidth*.066
    const fit=Math.min((innerHeight-h)/innerHeight,(innerWidth-side)/innerHeight*2.12)
    cam.fov=Math.atan(.548/Math.max(.37,fit))*360/PI
    cam.setViewOffset(innerWidth,innerHeight,side*.5,h*.5,innerWidth,innerHeight)
   }
   cam.position.set(x,1.28+.22*zoom,z+2.04-.968*zoom)
   cam.lookAt(x,.965+.408*zoom,z)
  },
  end(){
   cam.fov=previous.fov
   cam.clearViewOffset()
   cam.updateProjectionMatrix()
   w.player.root.rotation.y=previous.yaw
   if(w.player.motion)w.player.motion.glance=null
   w.fitting=null
  }
 }
 w.fitting=s
 return s
}
