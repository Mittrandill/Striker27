import {Vector3,Vector4,Matrix4,MeshDepthMaterial,DoubleSide,RGBADepthPacking} from 'three'

// Free length, height of the first loose row relative to the eyes, and
// whether the binding holds the sides of the head rigid. Units are metres.
const falls={
 pony:[.204,.014,1],rope:[.198,-.026,1],plait:[.194,-.022,1],
 loose:[.198,.017,0],straight:[.181,.015,0],bangs:[.147,.016,0],
 mullet:[.123,-.012,0],highbun:[.135,.008,0],flow:[.093,.015,0],
 bob:[.108,.021,0],bobtail:[.119,.021,0],bobcut:[.094,.021,0],
 round:[.106,.021,0],page:[.073,.018,0],dreads:[.095,.062,0]
}
const {max,min}=Math
const sway=`
 uniform vec4 fallShape;
 uniform vec3 swing;
 vec3 bendHair(vec3 p,vec3 v){
  float t=clamp((fallShape.x-p.y)*fallShape.y,0.,1.);
  float radius=length(p.xz);
  float freeEnd=mix(smoothstep(.072,.098,radius),smoothstep(.089,.122,-p.z),fallShape.z);
  float amount=freeEnd*t*t*(1.76-.76*t);
  vec3 delta=amount*v;
  vec2 outward=p.xz/max(radius,.001);
  // The temporal bone and the back of the neck limit inward swing.
  float clearance=max(0.,radius-fallShape.w);
  float inward=min(0.,dot(outward,delta.xz)+clearance);
  delta.xz-=outward*inward;
  // A swinging end rises a little so the strand does not stretch.
  delta.y+=dot(delta.xz,delta.xz)*fallShape.y*.49;
  return delta;
 }
`

// Use the identical displacement on the opaque lock, the delicate cards
// and the shadow caster. Hair coordinates stay attached to the rest mesh.
function bend(material,shape,offset){
 const compile=material.onBeforeCompile,key=material.customProgramCacheKey()
 material.customProgramCacheKey=()=>key+'-swing'
 material.onBeforeCompile=function(shader,renderer){
  compile.call(this,shader,renderer)
  shader.uniforms.fallShape={value:shape}
  shader.uniforms.swing={value:offset}
  const start=material.name==='hair_fibres'?'vec3 transformed=centre;':'#include <begin_vertex>'
  shader.vertexShader=sway+shader.vertexShader.replace(start,start+'\ntransformed+=bendHair(transformed,swing);')
 }
}

export function looseEnds(cut,line,mesh,fringe){
 const params=falls[cut]
 if(!mesh||!params)return
 if(mesh.userData.sway)return mesh.userData.sway
 const [length,start,tied]=params
 const shape=new Vector4(line+start,1/length,tied,tied?.105:.091)
 const offset=new Vector3(),velocity=new Vector3(),goal=new Vector3()
 const pivot=new Vector3(),last=new Vector3(),speed=new Vector3(),prev=new Vector3()
 const basis=new Matrix4()
 const depth=new MeshDepthMaterial({depthPacking:RGBADepthPacking,side:DoubleSide})
 mesh.customDepthMaterial=depth
 mesh.material.addEventListener('dispose',()=>depth.dispose())
 bend(mesh.material,shape,offset)
 if(fringe)bend(fringe.material,shape,offset)
 if(fringe?.userData.filaments)bend(fringe.userData.filaments.material,shape,offset)
 bend(depth,shape,offset)
 const rate=10.8+(.204-length)*84
 const strength=rate*rate
 const drag=rate*(tied?.94:1.21)
 const span=length*(tied?.226:cut==='dreads'?.094:.114)
 let ready=false
 function update(dt){
  if(dt<=0||dt>.18||!mesh.visible){
   ready=false
   offset.set(0,0,0)
   return
  }
  mesh.updateWorldMatrix(true,false)
  pivot.set(0,shape.x,tied?-.127:-.054).applyMatrix4(mesh.matrixWorld)
  // Reset on a teleport, a replay cut, or the first sample of a clip.
  if(!ready||pivot.distanceToSquared(last)>(.068+dt*13)**2){
   ready=true
   last.copy(pivot)
   prev.set(0,0,0)
   velocity.set(0,0,0)
   offset.set(0,0,0)
   return
  }
  speed.subVectors(pivot,last).multiplyScalar(1/dt)
  last.copy(pivot)
  basis.extractRotation(mesh.matrixWorld).transpose()
  // Resolve gravity, the acceleration of the real head joint and air
  // resistance in hair space. Integrate damped motion in short steps.
  goal.subVectors(prev,speed).multiplyScalar(.39/dt)
  goal.addScaledVector(speed,-.58)
  goal.y-=8.85
  goal.applyMatrix4(basis)
  goal.y=(goal.y+8.85)*.134
  goal.multiplyScalar(1/strength).clampLength(0,span)
  prev.copy(speed)
  const steps=max(1,Math.ceil(dt*120)),h=dt/steps
  for(let i=0;i<steps;i++){
   velocity.multiplyScalar(1-drag*h).addScaledVector(goal,h*strength).addScaledVector(offset,-h*strength)
   offset.addScaledVector(velocity,h).clampLength(0,span*1.14)
  }
  offset.y=max(-.02*length,min(.038*length,offset.y))
 }
 mesh.userData.sway=update
 return update
}
