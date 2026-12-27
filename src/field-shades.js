import * as T from 'three'

const banks=[[-39,-33],[39,-33],[39,33],[-39,33]]
const links=[
 ['Pelvis','Spine1',.189],['Spine1','Head',.173],['LUpperArm','RUpperArm',.117],['Head','Head',.129],
 ...['L','R'].flatMap(s=>[
  [s+'Thigh',s+'Calf',.093],[s+'Calf',s+'Foot',.075],[s+'Foot',s+'Toe0',.072,true],
  [s+'UpperArm',s+'Forearm',.065],[s+'Forearm',s+'Hand',.057]
 ])
]

// Rectangular projection of a soft capsule on the short grass. Each
// end keeps its own contact width, including the leading boot of a
// sliding tackle. All limbs in the ground pass use one submission.
function shadows(capacity,height){
 const geo=new T.InstancedBufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3))
 geo.setIndex([0,2,1,0,3,2])
 const buffer=()=>new T.InstancedBufferAttribute(new Float32Array(capacity*4),4).setUsage(T.DynamicDrawUsage)
 const edge=buffer(),spread=buffer()
 geo.setAttribute('endpoints',edge);geo.setAttribute('penumbra',spread)
 const mat=new T.ShaderMaterial({
  transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
  uniforms:{level:{value:height}},
  vertexShader:`
   attribute vec4 endpoints,penumbra;
   varying vec2 along;
   varying vec4 shade;
   varying float span;
   uniform float level;
   void main(){
    shade=penumbra;
    vec2 d=endpoints.zw-endpoints.xy;
    span=length(d);
    vec2 t=span<.0001?vec2(0.,1.):d/span;
    float radius=shade.x+max(shade.z,shade.w);
    along=vec2(.5*span+position.x*(.5*span+radius),position.y*radius);
    vec2 spot=endpoints.xy+t*along.x+vec2(-t.y,t.x)*along.y;
    gl_Position=projectionMatrix*viewMatrix*vec4(spot.x,level,spot.y,1.);
   }`,
  fragmentShader:`
   varying vec2 along;
   varying vec4 shade;
   varying float span;
   void main(){
    float dx=clamp(along.x,0.,span);
    float t=dx/max(.0001,span);
    float edge=mix(shade.z,shade.w,t);
    float dist=length(along-vec2(dx,0.));
    float shadow=1.-smoothstep(max(.0,shade.x-edge),shade.x+edge,dist);
    gl_FragColor=vec4(.008,.015,.029,shadow*shade.y);
   }`
 })
 const mesh=new T.Mesh(geo,mat)
 mesh.frustumCulled=false
 mesh.renderOrder=-2
 mesh.name='Stadium · boot contacts and cross light'
 return {geo,edge,spread,mesh}
}
export function linkJoints(actors){
 const bodies=[]
 for(const actor of actors){
  if(!actor.bones)continue
  const limbs=[]
  for(const [a,b,r,sole] of links){
   const from=actor.bones[a],to=actor.bones[b]
   if(!from||!to)continue
   // Vector and matrix instances survive animation, camera cuts and replays.
   limbs.push({a:from.matrixWorld.elements,b:to.matrixWorld.elements,r,sole})
  }
  bodies.push({root:actor.root,limbs})
 }
 return bodies
}
const {max,min,abs}=Math
function showing(root){
 for(let node=root;node;node=node.parent)if(!node.visible)return false
 return true
}
export function projectedShades(actors,quality,level=.016,sources=banks,elevation=24.86,reserve=0){
 let bodies=linkJoints(actors)
 const capacity=Math.max(bodies.length,reserve)
 const {geo,edge,spread,mesh}=shadows((capacity+1)*(links.length*(sources.length+1)+2),level)
 function update(power,sun){
  let count=0
  const direct=quality||!sun?0:.409*(1-power)
  for(const {root,limbs} of bodies){
   if(!showing(root))continue
   for(const {a,b,r,sole} of limbs){
    const ax=a[12],az=a[14],ay=max(0,a[13]-level)
    const bx=b[12],bz=b[14],by=max(0,b[13]-level)
    if(sole){
     const contact=.427*max(0,1-min(ay,by)*3.41)
     if(contact>.003){
      edge.setXYZW(count,ax,az,bx,bz)
      spread.setXYZW(count++,.069,contact,.056+ay*.272,.044+by*.284)
     }
    }
    if(direct>.001&&sun){
     const dx=-sun.x/max(.318,sun.y),dz=-sun.z/max(.318,sun.y)
     edge.setXYZW(count,ax+dx*ay,az+dz*ay,bx+dx*by,bz+dz*by)
     spread.setXYZW(count++,r,direct,.039+ay*.042,.039+by*.042)
    }
    if(power<.016)continue
    const aFactor=ay/max(1,elevation-ay),bFactor=by/max(1,elevation-by)
    for(let i=0;i<sources.length;i++){
     const [x,z]=sources[i]
     const dx=ax-x,dz=az-z
     const falloff=min(1.25,1.621-(dx*dx+dz*dz)*.000202)
     if(falloff<.034)continue
     const opacity=power*(quality&&i===0&&sources===banks?.063:.131)*falloff
     const softness=.117+.00083*(abs(dx)+abs(dz))
     edge.setXYZW(count,ax+dx*aFactor,az+dz*aFactor,bx+(bx-x)*bFactor,bz+(bz-z)*bFactor)
     spread.setXYZW(count++,r+.017,opacity,.049+ay*softness,.051+by*softness)
    }
   }
  }
  geo.instanceCount=count
  mesh.visible=count>0
  if(count)edge.needsUpdate=spread.needsUpdate=true
 }
 return {mesh,update,bind(actors,fixtures=[]){bodies=linkJoints(actors).concat(fixtures)}}
}
export function fieldShadows(scene,actors,quality,power,wear){
 const cast=projectedShades(actors,quality)
 scene.add(cast.mesh)
 // Three has updated the whole pose by this point but has not uploaded
 // instance buffers. Follow replay poses without simulating another tick.
 scene.onBeforeRender=()=>{
  cast.update(power.value,scene.userData.daylight.key)
  wear()
 }
}
