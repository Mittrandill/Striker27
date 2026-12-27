import {T,PI,cos,sin,group,mesh,quality,glow,cyl,finish,batch} from './engine.js'

// A rotating optic made of annular prisms. The moving key, rather than
// the whole tower, supplies the flash as the light crosses the observer.
function optic(lens){
 const source=new T.MeshStandardMaterial({color:0xf7e6a2,emissive:0xffc75a,roughness:.193,metalness:.109})
 const prism=new T.MeshStandardMaterial({color:0x9dc9c0,emissive:0xffc266,roughness:.132,
  metalness:.358,transparent:true,opacity:.61,side:T.FrontSide})
 const profile=[]
 for(let i=-6;i<=6;i++){
  const y=i*.072
  profile.push(new T.Vector2(.309,y-.036),new T.Vector2(.333,y-.031),
   new T.Vector2(.382-.005*Math.abs(i),y),new T.Vector2(.345,y+.027))
 }
 profile.push(new T.Vector2(.309,.469))
 const crown=group(lens)
 const brass=finish('bronze','#b48540'),frame=finish('enamel','#263a37')
 for(const s of [-1,1]){
  cyl(crown,.39,.398,.061,0,s*.484,0,brass,32)
  cyl(crown,.223,.223,.177,0,s*.561,0,frame,18)
 }
 for(let i=0;i<6;i++){
  const a=PI/3*i
  cyl(crown,.012,.012,.931,.361*sin(a),0,.361*cos(a),brass,6)
 }
 batch(crown)
 // Keep the source and the glass out of the fixture batch. They have
 // independent intensities and the prisms render after the wick.
 cyl(lens,.162,.16,.87,0,0,0,source,18)
 const glass=mesh(lens,new T.LatheGeometry(profile,44),prism,0,0,0,false)
 glass.renderOrder=1
 const core=glow(lens,0,0,.419,1.96,1.96,'#ffdb88',.968)
 const halo=glow(lens,0,0,.499,6,6,'#ffb962',.427)
 lens.traverse(o=>{o.layers.enable(2);o.castShadow=false})
 return (night,pulse)=>{
  source.emissiveIntensity=.124+night*(3.96+3.344*pulse)
  prism.emissiveIntensity=.057+night*(.375+1.826*pulse)
  core.scale.setScalar(.811+night*(1.168+1.88*pulse))
  halo.scale.setScalar(1.132+night*(3.767+5.083*pulse))
  core.visible=halo.visible=night>.008
 }
}

function volume(lens){
 // The cone is only a bounding surface. Use the eye ray's closest
 // approach to the optical axis for a smooth cross section in the haze.
 const m=new T.ShaderMaterial({
  uniforms:{power:{value:0},time:{value:0},damp:{value:0}},
  transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.BackSide,
  vertexShader:`
   varying vec3 here,eye;
   void main(){
    here=position;
    eye=(vec4(cameraPosition-modelMatrix[3].xyz,0.)*modelMatrix).xyz;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,
  fragmentShader:`
   varying vec3 here,eye;
   uniform float power,time,damp;
   void main(){
    vec3 path=here-eye;
    float fraction=clamp(-dot(eye.xz,path.xz)/max(1.e-6,dot(path.xz,path.xz)),0.,1.);
    vec3 nearest=eye+fraction*path;
    float y=clamp(31.-nearest.y,0.,62.);
    float radius=.429+.106*y;
    float r=length(nearest.xz)/radius;
    float centre=exp(-5.13*r*r);
    float softness=1.-smoothstep(.036,1.,r);
    float falloff=exp(-.058*y)*(1.-smoothstep(34.,62.,y));
    float mist=.95+.053*sin(.702*y-time*.383)+.016*sin(5.6*y+time);
    float intensity=(.069*softness+.19*centre)*power*falloff*mist;
    intensity*=1.+damp*.74;
    gl_FragColor=vec4(1.,.758,.369,intensity);
    #include <colorspace_fragment>
   }`
 })
 const ray=mesh(lens,new T.CylinderGeometry(.429,7.001,62,30,1,false),m,0,-1.442,31.735,false)
 ray.rotation.x=-PI/2+.0454
 return (age,night,wind)=>{
  m.uniforms.time.value=age
  m.uniforms.power.value=night
  m.uniforms.damp.value=wind
  ray.visible=night>.016
 }
}

export function beacon(q,cam){
 const lens=group(q,0,9.534,0)
 const shine=optic(lens)
 const beam=quality?volume(lens):null
 return (age,day,wind)=>{
  const night=T.MathUtils.smoothstep(.786-day,.0,.59)
  const a=lens.rotation.y=.614*age
  const phase=a-Math.atan2(cam.position.x-q.position.x,cam.position.z-q.position.z)
  const pulse=Math.max(0,cos(phase))**53
  shine(night,pulse)
  beam?.(age,night,wind)
 }
}
