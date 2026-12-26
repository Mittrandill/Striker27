import {T,mesh} from './engine.js'

export function vapour(p,scale=1){
 const m=new T.ShaderMaterial({
  transparent:true,depthWrite:false,side:T.DoubleSide,
  uniforms:{age:{value:0},power:{value:0}},
  vertexShader:`
   varying vec2 vUv;
   void main(){
    vUv=uv;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,
  fragmentShader:`
   varying vec2 vUv;
   uniform float age,power;
   float rand(vec2 p){
    vec3 h=fract(p.xyx*vec3(.1031,.1030,.0973));
    h+=dot(h,h.yzx+33.33);
    return fract((h.x+h.y)*h.z);
   }
   float haze(vec2 p){
    vec2 i=floor(p),f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(rand(i),rand(i+vec2(1,0)),f.x),
      mix(rand(i+vec2(0,1)),rand(i+vec2(1,1)),f.x),f.y);
   }
   void main(){
    float h=vUv.y;
    float side=abs(vUv.x-.5);
    vec2 p=vec2(vUv.x*8.+h*sin(h*5.+age*3.),h*3.-age*1.8);
    float low=haze(p);
    float wisps=haze(vec2(p.x+low,p.y)*2.2+low*2.);
    float steam=smoothstep(.24,.95,low*.56+wisps*.44);
    float falloff=smoothstep(.0,.17,h)*(1.-smoothstep(.25,1.,h))*(1.-smoothstep(.17,.48,side));
    gl_FragColor=vec4(1.,.98,.91,power*steam*falloff*.49);
    #include <colorspace_fragment>
   }`
 })
 const o=mesh(p,new T.PlaneGeometry(.302*scale,.337*scale),m,0,.181*scale,0,false)
 o.rotation.x=-.55
 o.renderOrder=5
 return m.uniforms
}
