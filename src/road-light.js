import {BufferGeometry,Float32BufferAttribute,ShaderMaterial,AdditiveBlending,Mesh} from 'three'

// The four emitters are one draw. Position the core at the lens, even on
// a sloping bonnet. Edge-on viewers see a faint rim instead of the entire
// headlight. The wet-air halo grows in world metres with a small lens bloom.
export function carBulbs(group,head,tail,weather){
 const centres=[],ends=[],corners=[],indices=[]
 for(const mount of [head,tail])for(const side of [-1,1]){
  const [x,y,z]=mount
  const first=centres.length/3
  for(const a of [-1,1])for(const b of [-1,1]){
   centres.push(x,y,side*z)
   corners.push(b,a)
   ends.push(mount===head?1:-1)
  }
  indices.push(first,first+1,first+2,first+2,first+1,first+3)
 }
 const geo=new BufferGeometry()
 geo.setAttribute('position',new Float32BufferAttribute(centres,3))
 geo.setAttribute('corner',new Float32BufferAttribute(corners,2))
 geo.setAttribute('endSign',new Float32BufferAttribute(ends,1))
 geo.setIndex(indices)
 geo.computeBoundingSphere()
 geo.boundingSphere.radius+=1.72
 const m=new ShaderMaterial({
  transparent:true,depthWrite:false,blending:AdditiveBlending,
  uniforms:{weather,compact:{value:+(head[0]<1.6)}},
  vertexShader:`
   uniform vec4 weather;
   uniform float compact;
   attribute vec2 corner;
   attribute float endSign;
   varying vec2 disc;
   varying vec3 lamp;
   varying float scale,side;
   void main(){
    vec4 p=modelViewMatrix*vec4(position,1.);
    vec3 eye=normalize(-p.xyz);
    float facing=dot(eye,modelViewMatrix[0].xyz)*endSign;
    side=endSign;
    float front=step(0.,endSign),moisture=weather.z;
    scale=mix(.552,.816,front)+.23*moisture;
    scale*=1.+.49*smoothstep(9.,33.,-p.z);
    float fall=smoothstep(-.093,.307,facing)*(.184+.816*max(0.,facing));
    lamp=mix(vec3(1.,.021,.007),mix(vec3(.87,.932,1.),vec3(1.,.863,.622),compact),front)*fall;
    p.xyz+=eye*mix(.25,.163,compact);
    p.xy+=corner*scale;
    gl_Position=projectionMatrix*p;
    disc=corner;
   }`,
  fragmentShader:`
   uniform float compact;
   uniform vec4 weather;
   varying vec2 disc;
   varying vec3 lamp;
   varying float scale,side;
   void main(){
    float r=length(disc);
    if(r>=1.)discard;
    float rear=1.-step(0.,side);
    float tall=mix(2.98,1.11,compact*(1.-rear));
    float radius=length(disc*vec2(1.,tall))*scale;
    float core=1.-smoothstep(.027,.114-.027*compact,radius);
    float halo=exp(-10.4*r)+(.206+.197*weather.z)*exp(-4.54*r);
    float bar=exp(-78.*abs(disc.y)-4.5*abs(disc.x));
    vec3 col=lamp*(core*(5.1-rear*2.4)+.49*halo+.15*bar)*(1.-smoothstep(.57,1.,r));
    gl_FragColor=vec4(col,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`
 })
 const bulbs=new Mesh(geo,m)
 // Composite over the tinted, transparent lens covers of the car models.
 bulbs.renderOrder=5
 group.add(bulbs)
}
