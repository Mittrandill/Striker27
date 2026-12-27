import {T,PI,box,cyl,ell,beam,finish,mesh,mat,quality} from './engine.js'
import {air} from './weather-surfaces.js'

// The end of the pipe and the ripple origin share one coordinate.
export function drinkingTrough(p,x,z){
 const stone=finish('stonework','#ad9a79'),rim=finish('stonework','#d5bc8d')
 const metal=finish('bronze','#748886'),brass=finish('bronze','#bc8d52')
 for(const s of [-1,1]){
  box(p,2.6,.423,.16,x,.211,z+.46*s,stone,.025)
  box(p,.15,.423,.93,x+s*1.22,.211,z,stone,.019)
  box(p,2.656,.056,.184,x,.436,z+.46*s,rim,.013)
  box(p,.184,.056,.754,x+s*1.227,.436,z,rim,.011)
 }
 const u=x-.784
 cyl(p,.048,.048,.861,x-1.24,.43,z,metal)
 cyl(p,.087,.073,.048,x-1.24,.493,z,brass)
 beam(p,[x-1.24,.861,z],[u,.861,z],.039,metal)
 for(const a of [u,x-1.24]){
  ell(p,.061,.061,.061,a,.861,z,brass,9)
  cyl(p,.063,.063,.029,a,.776,z,brass)
 }
 cyl(p,.042,.042,.14,u,.811,z,metal)
 cyl(p,.012,.015,.386,u,.549,z,mat('#88b8bb',.19,.201),6)
 const water=quality?new T.MeshStandardMaterial({roughness:.177,metalness:.086}):new T.MeshLambertMaterial()
 water.onBeforeCompile=s=>{
  s.uniforms.air=air
  s.vertexShader='varying vec2 pool;\n'+s.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   pool=position.xy;
  `)
  s.fragmentShader='varying vec2 pool;uniform vec4 air;\n'+s.fragmentShader
  .replace('#include <color_fragment>',`
   #include <color_fragment>
   vec2 hit=pool+vec2(.784,.0);
   float r=length(hit);
   vec2 border=smoothstep(vec2(1.143,.379),vec2(1.22,.438),abs(pool));
   float t=air.x;
   float wave=sin(r*63.-t*9.32)*exp(-r*2.973);
   vec2 wobble=sin(pool*22.+t*1.486+sin(pool.yx*27.-t*1.42));
   vec2 tilt=.184*wave*(hit/max(.003,r))+.038*wobble;
   float white=1.-smoothstep(.013,.089,r+.023*wobble.x);
   vec2 net=sin(wobble*1.52+pool*9.-t*1.82);
   diffuseColor.rgb=mix(vec3(.027,.163,.145)*(.931+.32*net.x*net.y+.24*wave),vec3(.813,.911,.92),white);
   diffuseColor.rgb*=1.-.7*max(border.x,border.y);
  `)
  .replace('#include <normal_fragment_maps>',`
   #include <normal_fragment_maps>
   normal=normalize(normal+mat3(viewMatrix)*vec3(tilt.x,0.,-tilt.y));
  `)
 }
 mesh(p,new T.PlaneGeometry(2.299,.775),water,x,.369,z,false).rotation.x=-PI/2
}
