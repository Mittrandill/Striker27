import * as T from 'three'
import {air,surfaceWeather} from './weather-surfaces.js'
import {studio} from './starter-layout.js'

const vertexShader=`
 varying vec2 coord;
 varying vec3 eye;
 void main(){
  coord=uv;
  vec4 p=modelMatrix*vec4(position,1.);
  eye=cameraPosition-p.xyz;
  gl_Position=projectionMatrix*viewMatrix*p;
 }
`

const fragmentShader=`
 varying vec2 coord;
 varying vec3 eye;
 uniform vec4 weather,air;
 uniform vec2 span;
 uniform sampler2D reflection;
 uniform float lamps,live;
 float hash(vec2 p){
  vec3 q=fract(p.xyx*vec3(.1031,.13787,.1111));
  q+=dot(q,q.yzx+19.19);
  return fract((q.x+q.y)*q.z);
 }
 // Stable beads and longer moving drops. Each lane has its own
 // starting time and speed. UVs stay on the glass as the camera moves.
 vec4 drops(vec2 st,float wet,float moving,float t){
  vec2 p=st*mix(vec2(26.8,21.48),vec2(9.164,1.791),moving);
  float fly=hash(vec2(floor(p.x),.413));
  p.y+=fly*7.741+moving*t*(.104+.387*fly);
  vec2 cell=floor(p);
  float grain=hash(cell);
  float phase=fract(t*(.12+.31*grain)+grain*39.);
  float build=smoothstep(.0,.21,phase)*(1.-smoothstep(.74,1.,phase));
  float mass=mix(.28+.72*build,1.,moving);
  vec2 loc=fract(p)-.5;
  loc.x-=.569*(grain-.5)+.034*moving*sin(cell.y+7.*p.y+grain*10.);
  loc.y-=.498*(fract(grain*17.915)-.5);
  loc.y*=1.+moving*2.044;
  float radius=(.036+.114*fract(grain*527.931))*sqrt(mass);
  float mist=smoothstep(.001,.75,wet);
  float mask=step(fract(grain*59.723),.866*wet)*mist;
  vec2 ball=loc/radius;
  float d=length(ball);
  float blur=max(.089,.54*fwidth(d));
  float shape=(1.-smoothstep(1.-blur,1.+blur,d))*mask;
  float trail=moving*(1.-smoothstep(.003,.029,abs(loc.x)))*
   smoothstep(.0,.066,loc.y)*(1.-smoothstep(.077,.764,loc.y))*mask;
  float highlight=1.-smoothstep(.13,.54+blur,length(ball-vec2(-.335,.476)));
  return vec4(ball*shape,shape+.331*trail,shape*highlight);
 }
 void main(){
  vec2 p=coord*span;
  vec2 edge=min(coord,1.-coord)*span;
  float frame=smoothstep(.007,.06,min(edge.x,edge.y));
  float sun=weather.w;
  float face=clamp(normalize(eye).z,0.,1.);
  float fresnel=.054+.391*pow(1.-face,4.);
  vec4 beads=vec4(0.);
  if(weather.z>.014){
   float rain=weather.z*(.863+.136*frame);
   beads=drops(p,rain,0.,air.x)+drops(p,rain,1.,air.x);
  }
  float ripple=.00083*cos(p.x*37.)+.00062*sin(p.y*64.+p.x*19.);
  vec2 reflected=vec2(1.-coord.x,coord.y)+(beads.xy*.029+ripple)/span;
  vec3 image=texture2D(reflection,clamp(reflected,vec2(.002),vec2(.998)),.341).rgb;
  float wet=min(1.,beads.z);
  vec3 silver=vec3(.568,.753,.949)*(.21+.724*sun);
  vec3 pane=mix(silver*.31,image,live);
  float alpha=fresnel*(.846+.232*live)+.032*(1.-sun)*lamps;
  pane=mix(pane,silver*(.497-.263*beads.y),.511*wet);
  pane+=vec3(.755,.895,1.)*(.152+sun*.631+lamps*.146)*beads.w;
  pane*=.779+.221*frame;
  alpha+=.341*wet+.112*(1.-frame)+.023*weather.z;
  gl_FragColor=vec4(pane,min(.717,alpha));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }
`

// The mirror camera only sees the rectangle cut out of the wall. This
// asymmetric frustum is independent of the player's view direction, so
// turning in place doesn't move the reflection or require a fresh pass.
export function reflectedView(target,eye,z,half,base,top){
 const distance=eye.z-z
 if(distance<=.036)return false
 const near=distance+.082,k=near/distance
 target.position.set(eye.x,eye.y,z-distance)
 target.rotation.set(0,Math.PI,0)
 target.near=near;target.far=near+15
 target.projectionMatrix.makePerspective((eye.x-half)*k,(eye.x+half)*k,(top-eye.y)*k,(base-eye.y)*k,near,target.far)
 target.projectionMatrixInverse.copy(target.projectionMatrix).invert()
 target.updateMatrixWorld()
 return true
}

export function rainWindow(scene,world){
 const small=world.c.starter
 const z=small?-studio.z:-5
 const half=small?1:3.565,base=small?.874:.112,top=small?2.409:3.367
 const span=new T.Vector2(half*2,top-base)
 const uniforms={air,weather:surfaceWeather,span:{value:span},lamps:{value:+world.c.lamps},reflection:{value:null},live:{value:0}}
 const sheet=new T.ShaderMaterial({uniforms,vertexShader,fragmentShader,transparent:true,depthWrite:false})
 const glass=new T.Mesh(new T.PlaneGeometry(span.x,span.y),sheet)
 glass.position.set(0,(base+top)*.5,z)
 glass.renderOrder=146
 scene.add(glass)
 const bounds=new T.Box3().setFromObject(glass)
 const mirror=new T.PerspectiveCamera(),frustum=new T.Frustum(),project=new T.Matrix4()
 const last=new T.Vector3()
 let target,stamp=-Infinity
 function draw(renderer,cam,q,scale,ms){
  cam.updateMatrixWorld()
  frustum.setFromProjectionMatrix(project.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse))
  if(!frustum.intersectsBox(bounds))return
  if(!reflectedView(mirror,cam.position,z,half,base,top)){
   uniforms.live.value=0;return
  }
  if(ms!=null&&target&&ms>=stamp&&ms-stamp<(scale<.91?104:q===2?32:53)&&
   last.distanceToSquared(cam.position)<.0014&&uniforms.live.value)return
  if(!target){
   const hdr=renderer.extensions.has('EXT_color_buffer_float')
   const h=q===2?480:280
   target=new T.WebGLRenderTarget(Math.round(h*span.x/span.y),h,{
    type:hdr?T.HalfFloatType:T.UnsignedByteType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter
   })
   uniforms.reflection.value=target.texture
  }
  last.copy(cam.position);stamp=ms??-Infinity
  const {player,grasp}=world,root=player.root,visible=root.visible,cropped=grasp.inside
  const old=renderer.getRenderTarget(),shadow=renderer.shadowMap,{autoUpdate,needsUpdate}=shadow
  try{
   glass.visible=false
   if(cropped)grasp.view(false)
   root.visible=true
   shadow.needsUpdate=shadow.autoUpdate=false
   renderer.setRenderTarget(target)
   renderer.render(scene,mirror)
   uniforms.live.value=1
  }finally{
   root.visible=visible
   if(cropped)grasp.view(true)
   glass.visible=true
   shadow.autoUpdate=autoUpdate;shadow.needsUpdate=needsUpdate
   renderer.setRenderTarget(old)
  }
 }
 return {draw,dispose:()=>target?.dispose()}
}
