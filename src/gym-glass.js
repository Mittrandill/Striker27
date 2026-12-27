import * as T from 'three'
import {reflectedView} from './rain-window.js'

// A single west-wall mirror looks straight across the weights room.
// The reflection camera's near plane clips at the silvered surface.
const west=-20.672,mid=-35.647,half=1.973,base=.917,top=2.881
export function mirrorView(camera,eye){
 const local={x:mid-eye.z,y:eye.y,z:eye.x}
 if(!reflectedView(camera,local,west,half,base,top))return false
 camera.position.set(2*west-eye.x,eye.y,eye.z)
 camera.rotation.set(0,-Math.PI/2,0)
 camera.updateMatrixWorld()
 return true
}
const vertexShader=`
 varying vec2 coord;
 void main(){
  coord=uv;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }
`
const fragmentShader=`
 uniform sampler2D image;
 uniform float silver;
 varying vec2 coord;
 void main(){
  vec3 panel=mix(vec3(.069,.121,.142),vec3(.208,.301,.332),coord.y);
  vec2 box=min(coord,1.-coord)*vec2(1.97,1.);
  vec3 reflected=texture2D(image,vec2(1.-coord.x,coord.y),.187).rgb;
  vec3 glass=mix(panel,reflected*vec3(.811,.864,.908)+.008,silver);
  float border=smoothstep(.0001,.034,min(box.x,box.y));
  gl_FragColor=vec4(glass*mix(.764,1.,border),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }
`
export function gymGlass(scene,world,block){
 const uniforms={silver:{value:0},image:{value:null}}
 const sheet=new T.ShaderMaterial({uniforms,vertexShader,fragmentShader})
 const plane=new T.Mesh(new T.PlaneGeometry(half*2,top-base),sheet)
 plane.position.set(west,(base+top)/2,mid);plane.rotation.y=Math.PI/2
 scene.add(plane)
 const bounds=new T.Box3().setFromObject(plane)
 const frustum=new T.Frustum(),m=new T.Matrix4(),mirror=new T.PerspectiveCamera()
 const prev=new T.Vector3()
 let texture,last=-Infinity
 // A dedicated camera layer lets the normal visibility pass keep every
 // culling decision, even when looking away from a reflected person.
 mirror.layers.set(3)
 const include=node=>node.layers.enable(3)
 function draw(renderer,cam,q,scale,ms){
  const eye=cam.position
  if(eye.x<west+.058||eye.x>-6.894||eye.z< -40.382||eye.z> -32.789){
   uniforms.silver.value=0
   return
  }
  cam.updateMatrixWorld()
  frustum.setFromProjectionMatrix(m.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse))
  if(!frustum.intersectsBox(bounds)||!mirrorView(mirror,eye))return
  if(ms!=null&&ms>=last&&ms-last<(!q?116:scale<.9?83:q===2?31:49)&&
      prev.distanceToSquared(eye)<.00024&&uniforms.silver.value)return
  if(!texture){
   const h=q===2?408:q?279:146
   const hdr=q&&renderer.extensions.has('EXT_color_buffer_float')
   texture=new T.WebGLRenderTarget(Math.round(h*half*2/(top-base)),h,{
    type:hdr?T.HalfFloatType:T.UnsignedByteType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter
   })
   uniforms.image.value=texture.texture
   block.traverse(include)
   scene.traverse(o=>{if(o.isLight)include(o)})
  }
  const {player,grasp}=world,root=player.root,visible=root.visible,cropped=grasp.inside
  const old=renderer.getRenderTarget(),shadows=renderer.shadowMap,{needsUpdate,autoUpdate}=shadows
  try{
   if(cropped)grasp.view(false)
   root.visible=true
   root.traverse(include)
   for(const o of world.walkers){
    if(o.x> -22&&o.x< -6&&o.z> -42&&o.z< -16)o.q.root.traverse(include)
   }
   shadows.needsUpdate=shadows.autoUpdate=false
   renderer.setRenderTarget(texture)
   renderer.render(scene,mirror)
   uniforms.silver.value=1;last=ms??-Infinity;prev.copy(eye)
  }finally{
   root.visible=visible
   if(cropped)grasp.view(true)
   shadows.autoUpdate=autoUpdate;shadows.needsUpdate=needsUpdate
   renderer.setRenderTarget(old)
  }
 }
 return {draw,dispose:()=>texture?.dispose()}
}
