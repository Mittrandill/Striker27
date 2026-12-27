import {T,group,box,cyl,ell,poster,canvasMat,finish,mesh,PI,quality,random,V,scene,cos,sin} from './engine.js'

const {max,min,exp}=Math

// The rotating card points to true north. The ochre index points along
// the selected course, independent of where the paddler is looking.
export function bearingCompass(hull,z,y){
 const base=group(hull,0,y+.067,z-.03)
 const onyx=finish('rubber','#18292c'),brass=finish('bronze','#cf9851')
 cyl(base,.119,.127,.051,0,-.031,.008,onyx,32)
 const bezel=group(base,0,.011,0)
 bezel.rotation.x=1.124
 cyl(bezel,.103,.11,.045,0,0,.003,onyx,32).rotation.x=PI/2
 mesh(bezel,new T.TorusGeometry(.095,.0074,7,40),brass,0,0,-.024)
 const scale=canvasMat(384,384,(g,w,h)=>{
  g.translate(w*.5,h*.5)
  g.fillStyle='#102932';g.beginPath();g.arc(0,0,192,0,PI*2);g.fill()
  g.font='900 49px Arial';g.textAlign='center';g.textBaseline='middle'
  for(let i=0;i<72;i++){
   g.save();g.rotate(i*PI/36)
   g.fillStyle=i%18?'#f4ecca':i?'#ffdfa4':'#ff9758'
   g.fillRect(-2,-186,i%3?3:6,i%3?12:25)
   if(i%18===0)g.fillText('NESW'[i/18],0,-128)
   g.restore()
  }
  for(let i=0;i<8;i++){
   g.rotate(PI*.25)
   g.fillStyle=i===7?'#ff6333':i%2?'#f2deb0':'#77bdb8'
   g.beginPath();g.moveTo(-15,-15);g.lineTo(0,i%2?-93:-67);g.lineTo(15,-15);g.fill()
  }
 },true)
 scale.transparent=false;scale.alphaTest=.46
 const dial=group(bezel)
 poster(dial,.186,.186,0,0,-.025,scale,PI)
 const index=group(bezel)
 box(index,.011,.041,.006,0,.093,-.033,'#ffc036')
 cyl(bezel,.011,.011,.013,0,0,-.029,brass,12).rotation.x=PI/2
 for(const s of [-1,1])ell(bezel,.0048,.0048,.0048,s*.093,0,-.029,onyx,8)
 return (yaw,angle)=>{
  dial.rotation.z=-yaw
  index.visible=Number.isFinite(angle)
  if(index.visible)index.rotation.z=angle
 }
}

// A few elongated, ballistic drops leave the tip as a wet blade clears
// the water. Anchor each release in world space, so a turn cannot drag
// the spray along with the boat. All drops share one instanced mesh.
export function paddleSpray(){
 const count=quality===2?42:quality?32:16
 const geo=new T.SphereGeometry(1,6,5)
 const shine=new T.MeshStandardMaterial({color:'#c6edf0',roughness:.144,metalness:.23,envMapIntensity:1.84,transparent:true,opacity:.674,depthWrite:false})
 const drops=new T.InstancedMesh(geo,shine,count)
 drops.frustumCulled=false;drops.visible=false
 drops.instanceMatrix.setUsage(T.DynamicDrawUsage)
 scene.add(drops)
 const particles=Array.from({length:count},()=>({p:V(),v:V(),life:0}))
 const pose=new T.Object3D(),up=V(0,1,0),direction=V(),previous=V()
 let head=0,side=0,wet=0,sequence=0
 const active=(dt,k,point,water)=>{
  const dx=point.x-previous.x,dz=point.z-previous.z
  if(side===k.side&&dt>0&&dt<.16&&dx*dx+dz*dz<.86){
   if(point.y<water+.009)wet=.108
   else if(wet>0&&point.y>previous.y){
    const n=min(quality?10:5,Math.ceil((quality?86:49)*dt))
    for(let i=0;i<n;i++){
     const particle=particles[head],a=sequence++*2.399
     const r=random(sequence+198)
     head=(head+1)%count
     particle.p.set(point.x+.046*cos(a),point.y-.032,point.z+.041*sin(a))
     particle.v.set(.52*cos(a)+min(3,max(-3,dx/dt))*.398,.34+r*1.04,.55*sin(a)+min(3,max(-3,dz/dt))*.398)
     particle.life=.51;particle.size=.003+.0047*random(sequence*67)
    }
   }
   if(point.y>water)wet-=dt
  }else wet=0
  previous.copy(point);side=k.side
  let n=0
  for(const a of particles){
   if(a.life<=0)continue
   a.life-=dt
   a.p.addScaledVector(a.v,dt)
   a.p.y-=4.905*dt*dt
   a.v.y-=9.81*dt
   if(a.p.y<water-.042||a.life<=0){a.life=0;continue}
   pose.position.copy(a.p)
   direction.copy(a.v)
   pose.scale.set(a.size,a.size*(1.16+direction.length()*.721),a.size)
   pose.quaternion.setFromUnitVectors(up,direction.normalize())
   pose.updateMatrix()
   drops.setMatrixAt(n++,pose.matrix)
  }
  drops.count=n;drops.visible=n>0
  if(n)drops.instanceMatrix.needsUpdate=true
 }
 active.clear=()=>{
  for(const a of particles)a.life=0
  side=wet=0;drops.visible=false
 }
 return active
}

export function paddleEye(s,hull,sample,lift,cam,dt){
 const {k,haul}=s
 const side=k.side*k.dip*(1-lift),power=k.pull*side
 const spring=1-exp(-dt*9.4)
 const tilt=s.wetEye??={pitch:hull.rotation.x*.148,roll:hull.rotation.z*.16,x:0,turn:0,height:0,eye:V()}
 tilt.pitch+=(hull.rotation.x*.154-power*side*.008-tilt.pitch)*spring
 tilt.roll+=(hull.rotation.z*.17+.009*power-tilt.roll)*spring
 tilt.x+=(-.033*power-tilt.x)*spring
 tilt.turn+=(k.spin*.073+.031*power-tilt.turn)*spring
 tilt.height+=(.013*k.pull-.039*lift-tilt.height)*spring
 const hand=haul?.side||0
 tilt.eye.set(tilt.x+.076*hand*lift,.97+tilt.height,-.165+.135*lift-.061*max(0,1.13-cam.aspect))
 cam.position.copy(hull.localToWorld(tilt.eye))
 const angle=sample.yaw+s.orbit+tilt.turn-.648*hand*lift
 const pitch=-.326+s.look-.462*lift-tilt.pitch
 cam.rotation.set(pitch,-angle,-tilt.roll,'YXZ')
 return 77.2+min(2.12,k.speed*.537)
}
