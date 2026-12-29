import * as T from 'three'

// A single transparent pass after visibility has selected this frame's
// residents and cars. All measurements are in metres. No depth texture,
// jitter, screen-space sampling or secondary camera is needed.
const {max,min,hypot}=Math
const smooth=T.MathUtils.smoothstep
function patches(capacity){
 const geometry=new T.InstancedBufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3))
 geometry.setIndex([0,2,1,0,3,2])
 const buffer=name=>{
  const attr=new T.InstancedBufferAttribute(new Float32Array(capacity*4),4).setUsage(T.DynamicDrawUsage)
  geometry.setAttribute(name,attr)
  return attr
 }
 const frame=buffer('placement'),shape=buffer('shape'),fade=buffer('falloff')
 const material=new T.ShaderMaterial({
  transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
  vertexShader:`
   attribute vec4 placement,shape,falloff;
   varying vec2 point;
   varying vec4 size;
   varying vec3 opacity;
   void main(){
    size=shape;
    opacity=falloff.yzw;
    vec2 axis=vec2(placement.w,falloff.x);
    point=position.xy*(shape.xy+shape.w+max(falloff.w,0.)+.012);
    vec2 p=placement.xz+axis*point.x+vec2(-axis.y,axis.x)*point.y;
    gl_Position=projectionMatrix*viewMatrix*vec4(p.x,placement.y,p.y,1.);
   }`,
  fragmentShader:`
   varying vec2 point;
   varying vec4 size;
   varying vec3 opacity;
   void main(){
    float end=smoothstep(-size.x,size.x,point.x);
    vec2 q=abs(point)-size.xy+size.z;
    float d=length(max(q,vec2(0.)))+min(max(q.x,q.y),0.)-size.z;
    float blur=max(size.w+opacity.z*end,.6*fwidth(d));
    float shade=(1.-smoothstep(-blur,blur,d))*mix(opacity.x,opacity.y,end);
    gl_FragColor=vec4(.004,.007,.012,shade);
   }`
 })
 const mesh=new T.Mesh(geometry,material)
 mesh.name='Port Azure · ground contacts'
 mesh.renderOrder=-2
 mesh.frustumCulled=false
 let count=0
 function add(x,y,z,c,s,a,b,r,blur,strength,tip=strength,delta=0){
  if(count>=capacity)return
  frame.setXYZW(count,x,y,z,c)
  shape.setXYZW(count,a,b,r,blur)
  fade.setXYZW(count,s,strength,tip,delta)
  count++
 }
 function flush(){
  geometry.instanceCount=count
  mesh.visible=count>0
  if(count){
   for(const a of [frame,shape,fade]){
    a.clearUpdateRanges();a.addUpdateRange(0,4*count)
    a.needsUpdate=true
   }
  }
  count=0
 }
 return {mesh,add,flush}
}

export function streetContacts(scene){
 const cars=[],bases=[]
 const {mesh,add,flush}=patches(768)
 const sphere=new T.Sphere()
 function sphereAt(x,y,z,r){
  sphere.center.set(x,y,z)
  sphere.radius=r
  return sphere
 }
 scene.add(mesh)
 // The toe joint on the street rigs is at sole level. The ankle is
 // higher. A rolling foot loses heel and toe occlusion independently.
 function shoe(ankle,toe,y,scale,strength){
  if(!ankle||!toe)return
  const a=ankle.matrixWorld.elements,t=toe.matrixWorld.elements
  const rear=max(0,a[13]-y-.094*scale),front=max(0,t[13]-y)
  if(min(rear,front)>.235)return
  const dx=t[12]-a[12],dz=t[14]-a[14],span=hypot(dx,dz)
  const c=span>.001?dx/span:1,s=span>.001?dz/span:0
  const heel=min(1,rear/.235),tip=min(1,front/.235)
  const radius=.063*scale
  add((a[12]+t[12])*.5-.016*c,y,(a[14]+t[14])*.5-.016*s,c,s,
   span*.5+.077*scale,radius,radius,.049+.127*heel,
   strength*(1-heel)**2,strength*(1-tip)**2,.127*(tip-heel))
 }
 function person(q,cam){
  if(!q?.bones||!q.shade?.visible||!q.root.visible)return
  const {root,shade,bones}=q
  // Use the established contact on the sand, ferry and water's edge.
  const p=shade.matrixWorld.elements,x=p[12],y=p[13],z=p[14]
  if(z>15.5||root.parent!==scene){shade.layers.enable(0);return}
  shade.layers.disable(0)
  const distance=(cam.x-x)**2+(cam.z-z)**2
  const lift=max(0,root.matrixWorld.elements[13]-y-.06)
  const near=1-smooth(distance,81,289)
  const soft=.365+min(.32,lift*.47)
  add(x,y,z,root.matrixWorld.elements[0]/root.scale.x,root.matrixWorld.elements[2]/root.scale.x,
    .289,.203,.201,soft,(.461-.09*near)/(1+3.45*lift))
  if(near>.001){
   shoe(bones.LFoot,bones.LToe0,y,root.scale.y,.704*near)
   shoe(bones.RFoot,bones.RToe0,y,root.scale.y,.704*near)
  }
 }
 function vehicle(car,cam){
  if(!car.visible||car.parent!==scene)return
  const {length,width,local,wheels}=car.userData
  const p=car.matrixWorld.elements,x=p[12],z=p[14],y=p[13]+.003
  const distance=(cam.x-x)**2+(cam.z-z)**2
  const far=smooth(distance,1024,3136)
  add(x,y,z,p[0],p[2],length*.431,width*.408,width*.253,width*.244,.754-.325*far)
  if(local&&!local.visible)return
  for(const wheel of wheels){
   // Read the steering mount, never the spinning tyre.
   const hub=wheel.parent.matrixWorld.elements,r=wheel.userData.radius
   add(hub[12],y,hub[14],hub[0],hub[2],.354*r,.305*r,.19*r,.346*r,.801)
  }
 }
 return {
  cars,
  // Resolve the support height once, after the final paving has been laid.
  base(x,z,a,b=a,r=min(a,b),blur=.115,opacity=.638){
   bases.push({x,z,a,b,r,blur,opacity})
  },
  update(world,cam,frustum){
   const shows=(x,y,z,r)=>!frustum||frustum.intersectsSphere(sphereAt(x,y,z,r))
   person(world.player,cam)
   for(const o of world.walkers)person(o.q,cam)
   for(const car of cars)if(shows(car.position.x,car.position.y,car.position.z,4))vehicle(car,cam)
   for(const base of bases){
    const {x,z,a,b,r,blur,opacity}=base
    const distance=(cam.x-x)**2+(cam.z-z)**2
    if(distance>=900||!shows(x,0,z,a+b+blur))continue
    base.y??=world.floors.height(x,z)+.005
    add(x,base.y,z,1,0,a,b,r,blur,opacity*(1-smooth(distance,441,900)))
   }
   flush()
  }
 }
}
